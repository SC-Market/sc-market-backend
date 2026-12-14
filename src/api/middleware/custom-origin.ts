/**
 * Containment for requests made from a white-label shop custom domain.
 *
 * Custom domains are in the credentialed CORS allowlist so a shop's storefront
 * can use the visitor's SC Market session. The org controls that domain's DNS
 * and therefore what JavaScript runs on it, so a request from a custom origin
 * must not be able to do account-level or admin things with the visitor's
 * session (custom-domain-isolation-design.md, H1-H3):
 *
 * - QW3: a denylist of sensitive routes answers 403 when the request comes
 *   from any origin other than the main site, whatever the method.
 * - QW4: the site-admin role never takes effect on such a request
 *   (see applySiteRolePolicy in site-admin-policy.ts).
 *
 * "Custom origin" means: the request names an origin (Origin, or Referer when
 * Origin is absent) and it is not the main site. Requests that name no origin
 * (server-to-server, same-origin navigations without Referer) are not custom.
 * The storefront (browse, cart/checkout, offers, orders, chats, notifications,
 * the visitor's own profile and settings) is not on the list.
 *
 * Why a denylist and not an allowlist (2026-12): the white-label frontend
 * serves almost every page on the org's host (features/storefront/
 * whiteLabelRoutes.ts in the frontend hands off only the SC Market-wide
 * pages, messages and notifications), including the visitor's settings and
 * the org's management pages, so an allowlist would break pages that host
 * serves today. Org-level destructive actions (archive, shop delete,
 * members, invites, leave, Discord settings) are denied here instead; the
 * real fix is host-scoped sessions (docs/scoped-whitelabel-sessions.md, not
 * implemented). Socket.IO from a custom origin has its own rule
 * (clients/messaging/socket-scope.ts).
 */

import type { NextFunction, Request, Response } from "express"
import { isMainSiteOrigin } from "../util/allowed-origins.js"
import { requestOrigin } from "./csrf.js"
import { createErrorResponse } from "../routes/v1/util/response.js"
import { ErrorCode } from "../routes/v1/util/error-codes.js"
import logger from "../../logger/logger.js"

/** True when the request comes from an origin other than the main site. */
export function isCustomOriginRequest(req: Request): boolean {
  const origin = requestOrigin(req)
  return origin !== null && !isMainSiteOrigin(origin)
}

interface SensitiveRoute {
  pattern: RegExp
  /** Upper-case methods; all methods when omitted. */
  methods?: readonly string[]
  why: string
}

// v1 routers are mounted at both /api and /api/v1 (api-router.ts,
// api-v1-router.ts), hence the optional /v1.
const V1 = "^/api(?:/v1)?"

// Case-insensitive like Express routing (/api/v2/ADMIN reaches the admin
// routes too).
export const CUSTOM_ORIGIN_DENYLIST: readonly SensitiveRoute[] = [
  // POST returns a raw scm_ token; listing/reading exposes token metadata.
  { pattern: new RegExp(`${V1}/tokens(?:/|$)`, "i"), why: "api tokens" },
  // POST returns a raw scmp_ public API token.
  {
    pattern: /^\/api\/v2\/public-api-tokens(?:\/|$)/i,
    why: "public api tokens",
  },
  { pattern: /^\/auth\/sessions(?:\/|$)/i, why: "session management" },
  { pattern: /^\/api\/auth\/test-login$/i, why: "test-account login" },
  { pattern: new RegExp(`${V1}/admin(?:/|$)`, "i"), why: "admin" },
  { pattern: /^\/api\/v2\/admin(?:\/|$)/i, why: "admin" },
  {
    pattern: /^\/api\/v2\/debug(?:\/|$)/i,
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    why: "debug overrides",
  },
  { pattern: /^\/api\/v2\/auth\/mfa(?:\/|$)/i, why: "two-factor auth" },
  { pattern: /^\/api\/v2\/accounts(?:\/|$)/i, why: "account deletion" },
  {
    pattern: /^\/api\/v2\/email(?:\/|$)/i,
    why: "email address deliverability",
  },
  {
    pattern: new RegExp(
      `${V1}/profile/(?:email|links|auth|webhook|webhooks|my_data)(?:/|$)`,
      "i",
    ),
    why: "email, linked accounts, webhooks, data export",
  },
  {
    // Reads stay open: the notification poller lists subscriptions on load.
    pattern: new RegExp(`${V1}/push(?:/|$)`, "i"),
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    why: "push subscriptions",
  },
  {
    pattern: /^\/api\/v2\/shops\/[^/]+\/(?:transfer|webhooks)(?:\/|$)/i,
    why: "shop transfer and webhooks",
  },
  {
    pattern: new RegExp(
      `${V1}/contractors/[^/]+/(?:roles|transfer-ownership|webhooks)(?:/|$)`,
      "i",
    ),
    why: "org roles, ownership transfer and webhooks",
  },
  {
    pattern:
      /^\/api\/v2\/integrations\/scmdb\/(?:status|connect|regenerate|disconnect)$/i,
    why: "integration credentials",
  },
  // Org-level actions that a storefront visitor's session must not be used
  // for (security review 2026-12, F-SF2). The org's own management pages
  // still work on sc-market.space.
  {
    // DELETE /contractors/:sid archives the org.
    pattern: new RegExp(`${V1}/contractors/[^/]+/?$`, "i"),
    methods: ["DELETE"],
    why: "org archive",
  },
  {
    // DELETE /api/v2/shops/{id} deletes the shop.
    pattern: /^\/api\/v2\/shops\/[^/]+\/?$/i,
    methods: ["DELETE"],
    why: "shop delete",
  },
  {
    // Invite (POST) and kick (DELETE); reading the member list stays open.
    pattern: new RegExp(`${V1}/contractors/[^/]+/members(?:/|$)`, "i"),
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    why: "org member invite and kick",
  },
  {
    // Invite links: create, list, delete. (An invitee accepting one is
    // /contractors/invites/:id, not matched.)
    pattern: new RegExp(`${V1}/contractors/[^/]+/invites(?:/|$)`, "i"),
    why: "org invite links",
  },
  {
    pattern: new RegExp(`${V1}/contractors/[^/]+/leave/?$`, "i"),
    why: "leaving an org",
  },
  {
    // Reads stay open so the settings pages render.
    pattern: new RegExp(
      `${V1}/(?:profile|contractors/[^/]+)/settings/discord(?:/|$)`,
      "i",
    ),
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    why: "profile and org Discord settings",
  },
  {
    pattern: /^\/api\/v2\/discord\/linked-servers(?:\/|$)/i,
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    why: "Discord linked servers",
  },
]

export function matchCustomOriginDenylist(
  method: string,
  path: string,
): SensitiveRoute | undefined {
  const m = method.toUpperCase()
  return CUSTOM_ORIGIN_DENYLIST.find(
    (route) =>
      route.pattern.test(path) && (!route.methods || route.methods.includes(m)),
  )
}

export function customOriginGuard(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (req.method === "OPTIONS" || !isCustomOriginRequest(req)) return next()
  const hit = matchCustomOriginDenylist(req.method, req.path)
  if (!hit) return next()

  logger.warn("[custom-origin] blocked sensitive route", {
    method: req.method,
    path: req.path,
    origin: requestOrigin(req),
    why: hit.why,
  })
  res
    .status(403)
    .json(
      createErrorResponse(
        ErrorCode.FORBIDDEN,
        "This action is only available on sc-market.space",
        { reason: "custom_domain_restricted" },
      ),
    )
}
