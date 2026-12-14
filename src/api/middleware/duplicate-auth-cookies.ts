/**
 * Cookie tossing defence (security review 2026-12, F-SF4).
 *
 * The auth cookies (scmarket.access, scmarket.refresh, scmarket.sid) are
 * host-only on the API host, but a script on any sibling subdomain of the
 * site can plant cookies with the same names for the parent domain
 * (Domain=sc-market.space). Browsers then send both values, the planted one
 * often first, and cookie-parser keeps the first: the victim would act as
 * the attacker (login CSRF) or lose their session.
 *
 * The site itself only ever sets one cookie per name for the API host (the
 * pre-2026 refresh cookie at Path=/ is cleared on every rotation), so a
 * request carrying a name twice is refused with 400, and the response
 * clears the copies set for parent domains (every path prefix of the
 * request) plus the legacy refresh cookie. The user's own host-only cookies
 * are left alone, so a retry works.
 */

import type { NextFunction, Request, Response } from "express"
import logger from "../../logger/logger.js"

export const AUTH_COOKIE_NAMES = [
  "scmarket.access",
  "scmarket.refresh",
  "scmarket.sid",
] as const

/** Auth cookie names that appear more than once in a raw Cookie header. */
export function duplicateAuthCookies(
  cookieHeader: string | undefined,
): string[] {
  if (!cookieHeader) return []
  const counts = new Map<string, number>()
  for (const part of cookieHeader.split(";")) {
    const eq = part.indexOf("=")
    const name = (eq === -1 ? part : part.slice(0, eq)).trim()
    if ((AUTH_COOKIE_NAMES as readonly string[]).includes(name)) {
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }
  return [...counts].filter(([, n]) => n > 1).map(([name]) => name)
}

/** Parent domains a sibling host could set cookies for: a.b.c → ["b.c"]. */
export function parentDomains(hostname: string): string[] {
  if (!hostname || /^[\d.]+$/.test(hostname) || hostname.includes(":"))
    return []
  const labels = hostname.toLowerCase().split(".")
  const out: string[] = []
  // Stop before the last label (a bare TLD cannot carry cookies).
  for (let i = 1; i < labels.length - 1; i++)
    out.push(labels.slice(i).join("."))
  return out
}

/** "/api/auth/refresh" → ["/", "/api", "/api/auth", "/api/auth/refresh"]. */
export function pathPrefixes(path: string): string[] {
  const segments = path.split("?")[0].split("/").filter(Boolean).slice(0, 8)
  const out = ["/"]
  for (let i = 1; i <= segments.length; i++) {
    out.push("/" + segments.slice(0, i).join("/"))
  }
  return out
}

/** Set-Cookie values that expire the planted copies of `names`. */
export function shadowCookieClears(
  names: string[],
  hostname: string,
  path: string,
  secure: boolean,
): string[] {
  const attrs = (extra: string) =>
    `=; ${extra}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0${secure ? "; Secure; SameSite=None" : ""}`
  const out: string[] = []
  for (const name of names) {
    for (const domain of parentDomains(hostname)) {
      for (const p of pathPrefixes(path)) {
        out.push(`${name}${attrs(`Domain=${domain}; Path=${p}`)}`)
      }
    }
    // The pre-2026 refresh cookie lived at Path=/ on the API host.
    if (name === "scmarket.refresh") out.push(`${name}${attrs("Path=/")}`)
  }
  return out
}

export function rejectDuplicateAuthCookies(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const duplicated = duplicateAuthCookies(req.headers.cookie)
  if (duplicated.length === 0) return next()

  logger.warn("[auth] request with duplicate auth cookies refused", {
    names: duplicated,
    path: req.path,
    origin: req.get("origin"),
  })
  const secure = req.secure || req.get("x-forwarded-proto") === "https"
  res.setHeader(
    "Set-Cookie",
    shadowCookieClears(duplicated, req.hostname, req.path, secure),
  )
  res.status(400).json({
    error: {
      code: "DUPLICATE_AUTH_COOKIES",
      message:
        "Your browser sent conflicting sign-in cookies, possibly set by another site. They have been cleared: reload the page and sign in again if asked.",
    },
  })
}
