/**
 * Shared origin allowlist for CORS, OAuth redirects, and WebSocket auth.
 *
 * Single source of truth — used by server.ts CORS, error-handler CORS,
 * auth-routes redirect validation, and WebSocket CORS.
 *
 * SECURITY MODEL:
 * Any origin in this list can make credentialed cross-origin requests to the API.
 * This means a malicious frontend served from an allowed origin could make API calls
 * on behalf of any logged-in user who visits it. Therefore:
 *
 * - Custom domains are ONLY added by site admins via org_premium_tiers (not self-service)
 * - Before adding a domain, verify the org is trustworthy
 * - If self-service domain registration is added in the future, it MUST include
 *   DNS ownership verification AND terms of service prohibiting frontend modification
 * - Revoking a domain in org_premium_tiers removes CORS access within 60 seconds (cache TTL)
 */

import { env } from "../../config/env.js"
import type { DBOrgPremiumTier } from "../../clients/database/db-models.js"
import {
  STOREFRONT_ZONE,
  checkSubdomain,
} from "../../services/storefront/subdomain.js"

const LOOPBACK_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"])

/**
 * Origins a credentialed request may come from.
 *
 * https only. Plain http is accepted solely for loopback hosts outside
 * production (local dev on http://localhost:5173), because a credentialed
 * http origin can be spoofed by anyone on the network path.
 */
export function buildStaticAllowlist(config: {
  backendUrl: URL
  frontendUrl: URL
  premiumHosts?: string
  production: boolean
}): string[] {
  const origins = new Set<string>()
  for (const url of [config.backendUrl, config.frontendUrl]) {
    origins.add(`https://${url.host}`)
    if (!config.production && LOOPBACK_HOSTNAMES.has(url.hostname)) {
      origins.add(`http://${url.host}`)
    }
  }
  for (const host of (config.premiumHosts || "").split(",")) {
    if (host.trim()) origins.add(`https://${host.trim().toLowerCase()}`)
  }
  return [...origins]
}

/** Static origins that are always allowed. */
export const staticAllowlist: string[] = buildStaticAllowlist({
  backendUrl: new URL(env.BACKEND_URL || "http://localhost:7000"),
  frontendUrl: new URL(env.FRONTEND_URL || "http://localhost:5173"),
  premiumHosts: env.PREMIUM_HOSTS,
  production: env.NODE_ENV === "production",
})

/** `https://<domain>` for a registered shop custom domain (https only). */
export function customDomainOrigins(domains: string[]): string[] {
  return domains
    .map((d) => d.trim().toLowerCase())
    .filter((d) => d !== "")
    .map((d) => `https://${d}`)
}

/**
 * Origins of the main site itself (frontend and API hosts), as opposed to
 * shop custom domains and PREMIUM_HOSTS. Requests from any other origin are
 * "custom origin" requests (see middleware/custom-origin.ts).
 */
export const mainSiteOrigins: string[] = buildStaticAllowlist({
  backendUrl: new URL(env.BACKEND_URL || "http://localhost:7000"),
  frontendUrl: new URL(env.FRONTEND_URL || "http://localhost:5173"),
  production: env.NODE_ENV === "production",
})

export function isMainSiteOrigin(origin: string): boolean {
  return mainSiteOrigins.includes(origin)
}

// Cache of custom domains from DB.
//
// Fails closed: if a refresh fails, the custom domains are dropped (only the
// static origins stay allowed) until a refresh succeeds, and a cache older
// than MAX_STALENESS is never used. A revoked domain therefore stops working
// within CACHE_TTL, and immediately in this process when an admin handler
// calls invalidateCustomDomainCache().
let customDomainCache: string[] = []
let cacheTimestamp = 0
let inflight: Promise<void> | null = null
const CACHE_TTL = 60_000
const RETRY_AFTER_FAILURE = 10_000
const MAX_STALENESS = 5 * 60_000

async function loadCustomDomains(): Promise<void> {
  try {
    const { getKnex } = await import("../../clients/database/knex-db.js")
    const rows = await getKnex()<DBOrgPremiumTier>("org_premium_tiers")
      .whereNotNull("custom_domain")
      .whereNull("revoked_at")
      .select("custom_domain")
    customDomainCache = customDomainOrigins(
      rows.map((r) => r.custom_domain as string),
    )
    cacheTimestamp = Date.now()
  } catch {
    customDomainCache = []
    // Retry soon rather than on every request.
    cacheTimestamp = Date.now() - CACHE_TTL + RETRY_AFTER_FAILURE
  }
}

/** Reload the custom domains from the DB (single-flight). */
export function refreshCustomDomainCache(): Promise<void> {
  if (!inflight) {
    inflight = loadCustomDomains().finally(() => {
      inflight = null
    })
  }
  return inflight
}

/** Make the next check reload from the DB (call after changing a domain). */
export function invalidateCustomDomainCache(): void {
  cacheTimestamp = 0
}

export function getCustomDomainCache(): string[] {
  return Date.now() - cacheTimestamp > MAX_STALENESS ? [] : customDomainCache
}

export function isCacheStale(): boolean {
  return Date.now() - cacheTimestamp > CACHE_TTL
}

/**
 * Check if an origin is in the static allowlist or the custom domain cache,
 * without refreshing it: the cache can be up to MAX_STALENESS old in a
 * process that did not handle a revoke. Request paths use
 * isOriginAllowedAsync.
 */
export function isOriginAllowed(origin: string): boolean {
  if (staticAllowlist.includes(origin)) return true
  return getCustomDomainCache().includes(origin)
}

/** Async version that refreshes cache if stale before checking. */
export async function isOriginAllowedAsync(origin: string): Promise<boolean> {
  if (staticAllowlist.includes(origin)) return true
  if (isCacheStale()) {
    await refreshCustomDomainCache()
  }
  return getCustomDomainCache().includes(origin)
}

/**
 * Validate and normalize a storefront custom domain before it is stored (and
 * so becomes a credentialed CORS origin). Until sessions are scoped per host
 * (docs/scoped-whitelabel-sessions.md, not implemented), a credentialed
 * origin must be one whose frontend we serve, so only
 * `<label>.sc-market.space` is accepted, with the storefront subdomain rules
 * (one DNS label, not reserved: services/storefront/subdomain.ts). External
 * domains an org controls are refused (security review 2026-12, F-SF3).
 */
export function normalizeCustomDomain(
  input: string,
): { ok: true; domain: string } | { ok: false; reason: string } {
  const domain = input.trim().toLowerCase().replace(/\.$/, "")
  const suffix = `.${STOREFRONT_ZONE}`
  if (!domain.endsWith(suffix) || domain.length === suffix.length) {
    return {
      ok: false,
      reason: `Only storefront subdomains (<name>.${STOREFRONT_ZONE}) can be granted`,
    }
  }
  const label = domain.slice(0, -suffix.length)
  if (label.includes(".")) {
    return {
      ok: false,
      reason: `A storefront host is one label under ${STOREFRONT_ZONE} (<name>.${STOREFRONT_ZONE})`,
    }
  }
  const checked = checkSubdomain(label)
  if (!checked.ok) return checked
  return { ok: true, domain: `${checked.subdomain}${suffix}` }
}

/**
 * PREMIUM_HOSTS entries outside the storefront zone: credentialed origins
 * whose frontend we may not serve. Staff-controlled (env), so only warned
 * about at startup (logPremiumHostsConfig).
 */
export function premiumHostsOutsideZone(
  premiumHosts: string | undefined,
): string[] {
  return (premiumHosts || "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(
      (h) =>
        h !== "" && h !== STOREFRONT_ZONE && !h.endsWith(`.${STOREFRONT_ZONE}`),
    )
}

/** Warn once at startup when PREMIUM_HOSTS lists a host not under sc-market.space. */
export function logPremiumHostsConfig(
  warn: (message: string, meta: Record<string, unknown>) => void,
): void {
  const outside = premiumHostsOutsideZone(env.PREMIUM_HOSTS)
  if (outside.length > 0) {
    warn(
      `PREMIUM_HOSTS lists ${outside.length} host(s) outside ${STOREFRONT_ZONE}; they get credentialed CORS to the API. Only list hosts we serve.`,
      { hosts: outside },
    )
  }
}
