import { randomBytes, createHmac, timingSafeEqual } from "node:crypto"

/**
 * Validates that a redirect path is safe (relative, no protocol handlers, etc.)
 */
/**
 * Resolve a post-auth redirect path against an allowed base URL. Returns the
 * base's root if the result would land on a different origin, so a path that
 * slips past validateRedirectPath still can't redirect off-site.
 */
export function resolveSameOriginRedirect(path: string, base: URL): string {
  try {
    const url = new URL(path || "/", base)
    if (url.origin === base.origin) return url.toString()
  } catch {
    /* unparseable path */
  }
  return new URL("/", base).toString()
}

export function validateRedirectPath(path: string): boolean {
  if (!path) return true // Empty path is valid (redirects to home)

  // Must be a relative path starting with /
  if (!path.startsWith("/")) {
    return false
  }

  // Prevent protocol handlers (javascript:, data:, etc.)
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) {
    return false
  }

  // Prevent double slashes that could be used for protocol confusion
  if (path.includes("//")) {
    return false
  }

  // Prevent backslashes: URL parsers treat "\" like "/", so "/\evil.com"
  // resolves to https://evil.com/.
  if (path.includes("\\")) {
    return false
  }

  // Prevent control characters (incl. NUL, tab, CR/LF): parsers strip tabs and
  // newlines, which can turn an innocent-looking path into "//host".
  if (/[\u0000-\u001f\u007f]/.test(path)) {
    return false
  }

  return true
}

/**
 * What the user asked for when starting an OAuth flow. "link" attaches the
 * provider to the account that started the flow; it is only honoured when the
 * state is bound to the browser (see stateNonceMatches) and a user is logged in.
 */
export type OAuthAction = "signup" | "signin" | "link"

function isOAuthAction(action: string): action is OAuthAction {
  return action === "signup" || action === "signin" || action === "link"
}

/**
 * Creates a signed state token plus the nonce embedded in it. The caller must
 * store the nonce in the browser (an httpOnly cookie) and compare it on the
 * callback with stateNonceMatches, so a callback URL minted in someone else's
 * browser is rejected.
 */
export function createSignedState(
  path: string,
  secret: string,
  action: OAuthAction = "signin",
  origin: string = "",
): { token: string; nonce: string } {
  return mintState(path, secret, action, origin)
}

/** Constant-time comparison of the browser-held nonce with the state's nonce. */
export function stateNonceMatches(
  browserNonce: string | undefined | null,
  stateNonce: string | undefined | null,
): boolean {
  if (!browserNonce || !stateNonce) return false
  const a = Buffer.from(browserNonce)
  const b = Buffer.from(stateNonce)
  return a.length === b.length && timingSafeEqual(a, b)
}

/**
 * Whether a redirect path may go into an OAuth state. Besides
 * validateRedirectPath, a ":" is refused: no site path needs one, and the
 * pre-v2 state format used ":" as its field separator.
 */
export function isStateRedirectPath(path: string): boolean {
  return validateRedirectPath(path) && !path.includes(":")
}

/** How long a state stays valid: the OAuth round-trip, with room to spare. */
export const STATE_TTL_SECONDS = 15 * 60

/**
 * State tokens of the pre-v2 format (fields joined with ":", no expiry) are
 * still accepted for this long after the process starts, so a login that was
 * in flight during a deploy completes. After that they are refused.
 */
const LEGACY_STATE_ACCEPTED_UNTIL = Date.now() + STATE_TTL_SECONDS * 1000

/** Domain separation: a v2 signature can never verify a legacy payload. */
const V2_SIGNING_PREFIX = "scm-oauth-state.v2\n"

interface StatePayloadV2 {
  v: 2
  /** CSRF nonce, also stored in the browser. */
  n: string
  /** Redirect path. */
  p: string
  a: OAuthAction
  /** Frontend origin to return to (checked against the allowlist on use). */
  o: string
  /** Expiry, unix seconds. */
  e: number
}

function sign(secret: string, data: string): string {
  return createHmac("sha256", secret).update(data).digest("hex")
}

function signatureMatches(signature: string, expected: string): boolean {
  return (
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  )
}

function mintState(
  path: string,
  secret: string,
  action: OAuthAction,
  origin: string,
  nowMs = Date.now(),
): { token: string; nonce: string } {
  if (!isStateRedirectPath(path)) {
    throw new Error("Invalid redirect path")
  }
  if (!isOAuthAction(action)) {
    throw new Error("Invalid action, must be 'signup', 'signin' or 'link'")
  }
  if (typeof origin !== "string") throw new Error("Invalid origin")

  const nonce = randomBytes(32).toString("hex")
  const payload: StatePayloadV2 = {
    v: 2,
    n: nonce,
    p: path,
    a: action,
    o: origin,
    e: Math.floor(nowMs / 1000) + STATE_TTL_SECONDS,
  }
  const json = JSON.stringify(payload)
  const signature = sign(secret, V2_SIGNING_PREFIX + json)
  return {
    token: `${Buffer.from(json).toString("base64url")}:${signature}`,
    nonce,
  }
}

/**
 * Creates a signed state token carrying the CSRF nonce, redirect path, action,
 * origin and an expiry (STATE_TTL_SECONDS).
 * Format: base64url(JSON {v:2, n, p, a, o, e}) ":" hex HMAC-SHA256.
 */
export function createSignedStateToken(
  path: string,
  secret: string,
  action: OAuthAction = "signin",
  origin: string = "",
): string {
  return mintState(path, secret, action, origin).token
}

type VerifiedState = {
  csrfToken: string
  path: string
  action: OAuthAction
  origin: string
}

function parseV2(
  json: string,
  signature: string,
  secret: string,
  nowMs: number,
): VerifiedState | null {
  if (!signatureMatches(signature, sign(secret, V2_SIGNING_PREFIX + json)))
    return null
  let payload: Partial<StatePayloadV2>
  try {
    payload = JSON.parse(json)
  } catch {
    return null
  }
  if (
    !payload ||
    payload.v !== 2 ||
    typeof payload.n !== "string" ||
    typeof payload.p !== "string" ||
    typeof payload.o !== "string" ||
    typeof payload.e !== "number" ||
    !isOAuthAction(String(payload.a))
  ) {
    return null
  }
  if (nowMs / 1000 > payload.e) return null
  if (!isStateRedirectPath(payload.p)) return null
  return {
    csrfToken: payload.n,
    path: payload.p,
    action: payload.a as OAuthAction,
    origin: payload.o,
  }
}

/** Pre-v2 tokens: base64url("csrf:path:action:origin") ":" HMAC(payload). */
function parseLegacy(
  payload: string,
  signature: string,
  secret: string,
  nowMs: number,
): VerifiedState | null {
  if (nowMs > LEGACY_STATE_ACCEPTED_UNTIL) return null
  if (!signatureMatches(signature, sign(secret, payload))) return null

  const payloadParts = payload.split(":")
  if (payloadParts.length < 2) return null
  const csrfToken = payloadParts[0]
  const path = payloadParts[1]
  const action = payloadParts[2] || ""
  // Origin may contain colons (https://example.com): rejoin the rest.
  const origin = payloadParts.slice(3).join(":")
  if (!validateRedirectPath(path)) return null
  return {
    csrfToken,
    path,
    action: isOAuthAction(action) ? action : "signin",
    origin: origin || "",
  }
}

/**
 * Verifies and extracts the redirect path, action, and origin from a signed
 * state token. Null if the signature is wrong, the state expired, or it is in
 * the pre-v2 format and the post-deploy grace period is over.
 */
export function verifySignedStateToken(
  signedToken: string,
  secret: string,
  nowMs: number = Date.now(),
): VerifiedState | null {
  if (!signedToken) return null

  const parts = signedToken.split(":")
  if (parts.length !== 2) return null
  const [encodedPayload, signature] = parts

  let payload: string
  try {
    payload = Buffer.from(encodedPayload, "base64url").toString("utf-8")
  } catch {
    return null
  }

  return payload.startsWith("{")
    ? parseV2(payload, signature, secret, nowMs)
    : parseLegacy(payload, signature, secret, nowMs)
}
