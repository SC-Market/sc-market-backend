/**
 * Storefront subdomain rules (<name>.sc-market.space), shared by storefront
 * enquiries and by the admin grant (normalizeCustomDomain in
 * api/util/allowed-origins.ts). No imports, so the origin allowlist can use
 * it without pulling in the database.
 */

/** The zone every storefront host lives under. */
export const STOREFRONT_ZONE = "sc-market.space"

/**
 * Subdomains of sc-market.space that are the site's own (or could pass for
 * it), never an org's or a shop's storefront.
 */
export const RESERVED_SUBDOMAINS: ReadonlySet<string> = new Set([
  "www",
  "api",
  "cdn",
  "app",
  "admin",
  "staff",
  "support",
  "help",
  "docs",
  "status",
  "mail",
  "email",
  "smtp",
  "auth",
  "login",
  "account",
  "accounts",
  "id",
  "sso",
  "static",
  "assets",
  "media",
  "img",
  "images",
  "files",
  "uploads",
  "dev",
  "staging",
  "beta",
  "test",
  "preview",
  "demo",
  "sandbox",
  "ws",
  "socket",
  "embed",
  "blog",
  "news",
  "wiki",
  "market",
  "shop",
  "shops",
  "store",
  "storefront",
  "storefronts",
  "org",
  "orgs",
  "yourorg",
  "scmarket",
  "sc-market",
  "discord",
  "bot",
  "billing",
  "pay",
  "payments",
  "security",
])

export type SubdomainCheck =
  | { ok: true; subdomain: string }
  | { ok: false; reason: string }

/**
 * A storefront subdomain: `<name>.sc-market.space`, one DNS label. Lower-case
 * letters, digits and hyphens, 2 to 63 characters, no leading or trailing
 * hyphen, not one of the site's own names. The ".sc-market.space" suffix may
 * be typed; it is dropped.
 */
export function checkSubdomain(input: string): SubdomainCheck {
  const raw = input
    .trim()
    .toLowerCase()
    .replace(/\.sc-market\.space\.?$/, "")
  if (raw.length < 2 || raw.length > 63) {
    return { ok: false, reason: "The subdomain must be 2 to 63 characters" }
  }
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(raw)) {
    return {
      ok: false,
      reason:
        "Use lower-case letters, digits and hyphens only, not starting or ending with a hyphen",
    }
  }
  if (raw.includes("--")) {
    return {
      ok: false,
      reason: "The subdomain can't contain two hyphens in a row",
    }
  }
  if (RESERVED_SUBDOMAINS.has(raw)) {
    return { ok: false, reason: "That subdomain is reserved" }
  }
  return { ok: true, subdomain: raw }
}
