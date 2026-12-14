import { Application, Request, Response, NextFunction } from "express"
import passport from "passport"
import { User } from "./v1/api-models.js"
import { userAuthorized } from "../middleware/auth.js"
import { env } from "../../config/env.js"
import {
  validateRedirectPath,
  createSignedStateToken,
  createSignedState,
  stateNonceMatches,
  verifySignedStateToken,
  isStateRedirectPath,
  resolveSameOriginRedirect,
} from "../util/oauth-state.js"
import { isOriginAllowedAsync } from "../util/allowed-origins.js"
import {
  mapErrorCodeToFrontend,
  CitizenIDErrorCodes,
  AuthErrorCodes,
} from "../util/auth-helpers.js"
import logger from "../../logger/logger.js"
import {
  isJWTAuthEnabled,
  generateAccessToken,
  setAuthCookies,
  clearAuthCookies,
  getRefreshTokenFromRequest,
  validateRefreshToken,
  revokeRefreshToken,
  rotateRefreshToken,
  revokeAllUserRefreshTokens,
  getUserSessions,
  revokeSessionById,
} from "../util/jwt.js"
import * as profileDb from "./v1/profiles/database.js"
import {
  authRefreshLimit,
  authInitLimit,
  authCallbackLimit,
  authLogoutLimit,
  authSessionsLimit,
} from "../middleware/enhanced-ratelimiting.js"
import { isKnownSiteRole } from "../util/site-role.js"
import { issueLoginCookies } from "../util/login-session.js"
import { testLoginHandler } from "../../services/test-accounts/test-login.js"
import { isUuid } from "./v2/util/short-slug.js"

/**
 * Errors surfaced through the passport `authenticate` callbacks. The verify
 * callbacks in src/api/util/passport-strategies.ts decorate a plain Error with
 * an auth error code and, for linking conflicts, the conflicting identifiers.
 */
interface AuthCallbackError extends Error {
  code?: string
  accountSpectrumId?: string
  citizenIDSpectrumId?: string
  accountUsername?: string
  citizenIDUsername?: string
}

/** Extra info passed by passport strategies alongside a failed authentication. */
type AuthCallbackInfo = object | string | Array<string | undefined> | undefined

/**
 * Setup authentication routes
 */
export function setupAuthRoutes(app: Application, frontendUrl: URL): void {
  const DISCORD_STATE_COOKIE = "scmarket.dstate"
  function discordStateCookieOptions(withMaxAge = true) {
    const prod = app.get("env") === "production"
    return {
      httpOnly: true,
      secure: prod,
      sameSite: prod ? ("none" as const) : ("lax" as const),
      path: "/auth/discord",
      ...(withMaxAge ? { maxAge: 10 * 60 * 1000 } : {}),
    }
  }

  /**
   * Complete login: issue JWT cookies (if enabled) or save session, then redirect.
   */
  async function completeLogin(
    req: Request,
    res: Response,
    user: User,
    redirectUrl: string,
    provider: string,
  ): Promise<void> {
    if (isJWTAuthEnabled()) {
      await issueLoginCookies(req, res, user)
      logger.info(`[Auth] ${provider} JWT login successful`, { userId: user.user_id })
      res.redirect(redirectUrl)
    } else {
      req.logIn(user, (loginErr) => {
        if (loginErr) {
          logger.error(`[Auth] ${provider} login error`, { error: loginErr })
          res.redirect(redirectUrl)
          return
        }
        // Regenerate session after login to prevent fixation
        req.session.regenerate((regenErr) => {
          if (regenErr) {
            logger.error(`[Auth] ${provider} session regenerate error`, { error: regenErr })
          }
          // Re-login after regenerate (regenerate clears passport data)
          req.logIn(user, (reLoginErr) => {
            if (reLoginErr) {
              logger.error(`[Auth] ${provider} re-login error`, { error: reLoginErr })
            }
            logger.info(`[Auth] ${provider} session login successful`, {
              userId: user.user_id,
              sessionID: req.sessionID,
            })
            req.session.save((saveErr) => {
              if (saveErr) {
                logger.error(`[Auth] ${provider} session save error`, { error: saveErr })
              }
              res.redirect(redirectUrl)
            })
          })
        })
      })
    }
  }
  // Resolve the base URL for post-auth redirects.
  // SECURITY: Only allow origins that are in the CORS allowlist (static + registered custom domains).
  // This prevents open redirect attacks where an attacker crafts a login URL with origin=https://evil.com.
  // Async: refreshes a stale custom-domain cache, so a revoked storefront host
  // is not judged against the old list.
  async function getRedirectBase(origin: string): Promise<URL> {
    if (!origin) return frontendUrl
    try {
      const url = new URL(origin)
      if (await isOriginAllowedAsync(url.origin)) {
        return url
      }
    } catch { /* invalid origin */ }
    return frontendUrl
  }

  // Discord authentication routes
  app.get(
    "/auth/discord",
    authInitLimit,
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query as { path?: string; action?: string; origin?: string }
      const action =
        query.action === "signup" ? "signup" : query.action === "link" ? "link" : "signin"
      const origin = query.origin || ""

      // Validate the redirect path
      if (!validateRedirectPath(query.path || "")) {
        return res.status(400).json({ error: "Invalid redirect path" })
      }
      // A path with ":" can't go into the state; land on the home page.
      const path = isStateRedirectPath(query.path || "") ? query.path || "" : ""

      // Linking attaches the Discord account to whoever is logged in, so it
      // must start from a logged-in browser.
      if (action === "link" && !req.user) {
        return res.status(401).json({ error: "You must be logged in to link Discord" })
      }

      if (!req.session) {
        return res.status(500).json({ error: "Session not available" })
      }

      // Create a signed state token that includes both CSRF protection and the redirect path
      if (!env.SESSION_SECRET) {
        throw Error("Session secret must be set")
      }

      const sessionSecret = env.SESSION_SECRET
      let signedState: { token: string; nonce: string }
      try {
        signedState = createSignedState(path, sessionSecret, action, origin)
      } catch (error) {
        return res.status(400).json({ error: "Failed to create state token" })
      }

      // Bind the state to this browser: the callback only accepts a state whose
      // nonce matches this cookie. Without it, a callback URL (code + state)
      // minted by an attacker could be replayed in a victim's browser.
      res.cookie(DISCORD_STATE_COOKIE, signedState.nonce, discordStateCookieOptions())

      // Save session before redirecting to Discord OAuth
      req.session.save((saveErr) => {
        if (saveErr) {
          logger.error("Failed to save session before Discord OAuth", { error: saveErr })
        }
        return passport.authenticate("discord", {
          session: true,
          state: signedState.token,
        })(req, res, next)
      })
    },
  )

  app.get(
    "/auth/discord/callback",
    authCallbackLimit,
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query as { state?: string }
      const receivedState = query.state

      // Verify the signed state token and extract the redirect path and action
      if (!env.SESSION_SECRET) {
        throw Error("Session secret must be set")
      }
      const sessionSecret = env.SESSION_SECRET
      const verified = verifySignedStateToken(
        receivedState || "",
        sessionSecret,
      )

      const browserNonce = req.cookies?.[DISCORD_STATE_COOKIE] as string | undefined
      res.clearCookie(DISCORD_STATE_COOKIE, discordStateCookieOptions(false))

      if (!verified || !stateNonceMatches(browserNonce, verified.csrfToken)) {
        // Invalid or missing state, or a state minted in another browser -
        // potential CSRF / account-linking attack or tampering
        logger.error("[Auth] State verification failed", {
          hasState: !!receivedState,
          signatureValid: !!verified,
          hasBrowserNonce: !!browserNonce,
        })
        // Redirect to frontend home page on failure
        return res.redirect(frontendUrl.toString())
      }

      const { path: redirectPath, action } = verified
      logger.info("[Auth] State verified", {
        redirectPath,
        action,
        origin: verified.origin,
      })

      // Resolve redirect base from origin in state
      const redirectBase = await getRedirectBase(verified.origin)

      // Hand the (now browser-bound) intent to the verify callback. Only
      // "link" may attach Discord to the logged-in account.
      if (req.session) {
        req.session.discord_auth_action = action
      }

      // State is valid, proceed with authentication
      return passport.authenticate(
        "discord",
        {
        session: true,
          failWithError: true,
        },
        async (
          err: AuthCallbackError | null,
          user: User | false,
          info: AuthCallbackInfo,
        ) => {
          if (err) {
            logger.error("[Auth] Error", {
              error: err,
              errorMessage: err?.message,
              errorCode: err?.code,
              hasUser: !!user,
              info,
            })
            const errorCode = mapErrorCodeToFrontend(err.code)

            // Build redirect URL with error
            const redirectTo = new URL("/", redirectBase)
            redirectTo.searchParams.set("error", errorCode)
            if (err.message && err.message !== errorCode) {
              redirectTo.searchParams.set("error_description", err.message)
            }
            return res.redirect(redirectTo.toString())
          }

          if (!user) {
            logger.error("[Auth] No user returned", {
              hasErr: !!err,
              err,
              user,
              info,
            })
            const redirectTo = new URL("/", redirectBase)
            redirectTo.searchParams.set(
              "error",
              AuthErrorCodes.ACCOUNT_NOT_FOUND,
            )
            return res.redirect(redirectTo.toString())
          }

          const successRedirect = resolveSameOriginRedirect(redirectPath, redirectBase)
          await completeLogin(req, res, user as User, successRedirect, "Discord")
        },
      )(req, res, next)
    },
  )

  // Citizen ID authentication routes
  app.get(
    "/auth/citizenid",
    authInitLimit,
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query as { path?: string; action?: string; origin?: string }
      const action = query.action === "signup" ? "signup" : "signin"

      // Validate the redirect path
      if (!validateRedirectPath(query.path || "/market")) {
        return res.status(400).json({ error: "Invalid redirect path" })
      }
      // A path with ":" can't go into the state; land on the market instead.
      const requested = query.path || "/market"
      const path = isStateRedirectPath(requested) ? requested : "/market"

      // Store redirect info in a signed cookie (works without sessions)
      if (!env.SESSION_SECRET) {
        throw Error("Session secret must be set")
      }
      const sessionSecret = env.SESSION_SECRET
      const stateToken = createSignedStateToken(path, sessionSecret, action, query.origin || "")
      const prod = app.get("env") === "production"
      res.cookie("scmarket.cidstate", stateToken, {
        httpOnly: true,
        secure: prod,
        sameSite: prod ? ("none" as const) : ("lax" as const),
        path: "/auth/citizenid",
        maxAge: 10 * 60 * 1000, // 10 min — enough for OAuth round-trip
      })

      // Also store action in session for the verify callback (reads citizenid_auth_action)
      if (req.session) {
        req.session.citizenid_auth_action = action
      }

      return passport.authenticate("citizenid", {
        session: true,
      })(req, res, next)
    },
  )

  // Linking route (for existing users)
  app.get(
    "/auth/citizenid/link",
    authInitLimit,
    userAuthorized,
    async (req: Request, res: Response, next: NextFunction) => {
      if (!env.SESSION_SECRET) {
        throw Error("Session secret must be set")
      }
      const sessionSecret = env.SESSION_SECRET
      const stateToken = createSignedStateToken("/settings", sessionSecret, "signin", "")
      const prod = app.get("env") === "production"
      res.cookie("scmarket.cidstate", stateToken, {
        httpOnly: true,
        secure: prod,
        sameSite: prod ? ("none" as const) : ("lax" as const),
        path: "/auth/citizenid",
        maxAge: 10 * 60 * 1000,
      })

      return passport.authenticate("citizenid-link", {
        session: true,
      })(req, res, next)
    },
  )

  // Login callback
  app.get(
    "/auth/citizenid/callback",
    authCallbackLimit,
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query as {
        state?: string
        error?: string
        error_description?: string
        error_uri?: string
        [key: string]: string | undefined
      }

      // Recover redirect info from signed cookie (session-free)
      if (!env.SESSION_SECRET) {
        throw Error("Session secret must be set")
      }
      const sessionSecret = env.SESSION_SECRET
      const cidState = req.cookies?.["scmarket.cidstate"]
      const verified = cidState ? verifySignedStateToken(cidState, sessionSecret) : null
      const redirectPath = verified?.path || req.session?.citizenid_redirect_path || "/market"
      const citizenidOrigin = verified?.origin || req.session?.citizenid_origin || ""

      // Clear cookie and session data
      const prod = app.get("env") === "production"
      res.clearCookie("scmarket.cidstate", { path: "/auth/citizenid", httpOnly: true, secure: prod, sameSite: prod ? ("none" as const) : ("lax" as const) })
      if (req.session) {
        delete req.session.citizenid_redirect_path
        delete req.session.citizenid_origin
      }

      const redirectBase = await getRedirectBase(citizenidOrigin)

      // Check for OAuth errors
      if (query.error) {
        const errorCode = mapErrorCodeToFrontend(query.error)
        const redirectTo = new URL("/", redirectBase)
        redirectTo.searchParams.set("error", errorCode)
        if (query.error_description) {
          redirectTo.searchParams.set("error_description", query.error_description)
        }
        return res.redirect(redirectTo.toString())
      }

      return passport.authenticate(
        "citizenid",
        {
          session: true,
          failWithError: true,
        },
        async (
          err: AuthCallbackError | null,
          user: User | false,
          info: AuthCallbackInfo,
        ) => {
          if (err) {
            logger.error("[CitizenID login callback] Error", {
              error: err,
              errorMessage: err?.message,
              errorCode: err?.code,
              hasUser: !!user,
              info,
            })
            logger.error("[Auth] Citizen ID login error", { error: err })
            const errorCode = mapErrorCodeToFrontend(err.code)

            // If username is taken or account exists with different provider,
            // redirect to login with existing method, then to /settings to link
            if (
              errorCode === CitizenIDErrorCodes.USERNAME_TAKEN ||
              errorCode === CitizenIDErrorCodes.ALREADY_LINKED
            ) {
              const backendUrl = new URL(
                env.BACKEND_URL || "http://localhost:7000",
              )
              const discordLoginUrl = new URL("/auth/discord", backendUrl)
              discordLoginUrl.searchParams.set("path", "/settings")
              if (citizenidOrigin) {
                discordLoginUrl.searchParams.set("origin", citizenidOrigin)
              }
              return res.redirect(discordLoginUrl.toString())
            }

            // Account not found — redirect to login page with helpful message
            if (errorCode === AuthErrorCodes.ACCOUNT_NOT_FOUND) {
              const redirectTo = new URL("/login", redirectBase)
              redirectTo.searchParams.set("error", "account_not_found")
              return res.redirect(redirectTo.toString())
            }

            const redirectTo = new URL("/login", redirectBase)
            redirectTo.searchParams.set("error", errorCode)
            if (err.message && err.message !== errorCode) {
              redirectTo.searchParams.set("error_description", err.message)
            }
            const errorWithSpectrumIds = err
            if (errorWithSpectrumIds.accountSpectrumId) {
              redirectTo.searchParams.set(
                "account_spectrum_id",
                errorWithSpectrumIds.accountSpectrumId,
              )
            }
            if (errorWithSpectrumIds.citizenIDSpectrumId) {
              redirectTo.searchParams.set(
                "citizenid_spectrum_id",
                errorWithSpectrumIds.citizenIDSpectrumId,
              )
            }
            return res.redirect(redirectTo.toString())
          }

          if (!user) {
            logger.error("[CitizenID login callback] No user returned", {
              hasErr: !!err,
              err,
              user,
              info,
            })
            logger.error("Citizen ID login: No user returned", {
              err,
              user,
              info,
            })
            const redirectTo = new URL("/", redirectBase)
            redirectTo.searchParams.set(
              "error",
              CitizenIDErrorCodes.AUTH_FAILED,
            )
            return res.redirect(redirectTo.toString())
          }

          const successRedirect = resolveSameOriginRedirect(redirectPath, redirectBase)
          await completeLogin(req, res, user as User, successRedirect, "CitizenID")
        },
      )(req, res, next)
    },
  )

  // Linking callback
  app.get(
    "/auth/citizenid/link/callback",
    authCallbackLimit,
    userAuthorized,
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query as {
        state?: string
        error?: string
        error_description?: string
        error_uri?: string
        [key: string]: string | undefined
      }

      // Clear signed cookie
      const prod = app.get("env") === "production"
      res.clearCookie("scmarket.cidstate", { path: "/auth/citizenid", httpOnly: true, secure: prod, sameSite: prod ? ("none" as const) : ("lax" as const) })

      // Clear redirect path from session (legacy cleanup)
      if (req.session) {
        delete req.session.citizenid_redirect_path
      }

      // Check for OAuth errors
      if (query.error) {
        const errorCode = mapErrorCodeToFrontend(query.error)
        const redirectTo = new URL("/settings", frontendUrl)
        redirectTo.searchParams.set("error", errorCode)
        if (query.error_description) {
          redirectTo.searchParams.set("error_description", query.error_description)
        }
        return res.redirect(redirectTo.toString())
      }

      return passport.authenticate(
        "citizenid-link",
        {
          session: true,
          failWithError: true,
        },
        async (
          err: AuthCallbackError | null,
          user: User | false,
          info: AuthCallbackInfo,
        ) => {
          if (err) {
            logger.error("[CitizenID link callback] Error", {
              error: err,
              errorMessage: err?.message,
              errorCode: err?.code,
              hasUser: !!user,
              info,
            })
            logger.error("Citizen ID linking error", { error: err })
            const errorCode = mapErrorCodeToFrontend(err.code)
            const redirectTo = new URL("/settings", frontendUrl)
            redirectTo.searchParams.set("error", errorCode)
            if (err.message && err.message !== errorCode) {
              redirectTo.searchParams.set("error_description", err.message)
            }
            const errorWithUsernames = err
            if (errorWithUsernames.accountUsername) {
              redirectTo.searchParams.set(
                "account_username",
                errorWithUsernames.accountUsername,
              )
            }
            if (errorWithUsernames.citizenIDUsername) {
              redirectTo.searchParams.set(
                "citizenid_username",
                errorWithUsernames.citizenIDUsername,
              )
            }
            return res.redirect(redirectTo.toString())
          }

          if (!user) {
            logger.error("[CitizenID link callback] No user returned", {
              hasErr: !!err,
              err,
              user,
              info,
            })
            logger.error("Citizen ID linking: No user returned", {
              err,
              user,
              info,
            })
            const redirectTo = new URL("/settings", frontendUrl)
            redirectTo.searchParams.set(
              "error",
              CitizenIDErrorCodes.AUTH_FAILED,
            )
            return res.redirect(redirectTo.toString())
          }

          const successRedirect = new URL("/settings", frontendUrl).toString()
          await completeLogin(req, res, user as User, successRedirect, "CitizenID-link")
        },
      )(req, res, next)
    },
  )

  // Logout route - POST only
  // Note: This route works for all authenticated users regardless of verification status
  // No authentication or verification middleware is applied - logout should always be accessible
  app.post("/logout", authLogoutLimit, async (req: Request, res: Response, next: NextFunction) => {
    // Revoke JWT refresh token if present
    const rawRefresh = getRefreshTokenFromRequest(req)
    if (rawRefresh) {
      await revokeRefreshToken(rawRefresh).catch(() => {})
    }
    clearAuthCookies(res)

    // Also clear session auth (for backwards compat / dual-mode)
    req.logout((err) => {
      if (err) {
        logger.error("Error during Passport logout", { error: err })
      }

      if (req.session) {
        req.session.destroy((destroyErr) => {
          if (destroyErr) {
            logger.error("Error destroying session on logout", { error: destroyErr })
          }
          const isProduction = app.get("env") === "production"
          res.clearCookie("scmarket.sid", {
            path: "/",
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? ("none" as const) : ("lax" as const),
          })
          res.json({ success: true, message: "Logged out successfully" })
        })
      } else {
        res.json({ success: true, message: "Logged out successfully" })
      }
    })
  })

  // ── JWT Auth Endpoints ─────────────────────────────────────────────────

  /**
   * Rotate the refresh-token cookie into a fresh access + refresh pair.
   * Shared by POST /api/auth/refresh and GET /api/auth/session so both have
   * identical rotation, ban and cookie-clearing semantics. Caller must have
   * checked isJWTAuthEnabled() and the presence of a refresh cookie.
   */
  async function rotateFromRefreshCookie(
    req: Request,
    res: Response,
    rawRefresh: string,
  ): Promise<
    | { ok: true; user: User }
    | { ok: false; status: 401 | 403; error: string }
  > {
    // Rotate: revoke old token and issue new one atomically
    const rotation = await rotateRefreshToken(rawRefresh, req)
    if (!rotation) {
      clearAuthCookies(res)
      return { ok: false, status: 401, error: "Invalid or expired refresh token" }
    }

    try {
      const user = await profileDb.getUser({ user_id: rotation.userId })
      if (user.banned) {
        clearAuthCookies(res)
        return { ok: false, status: 403, error: "Account suspended" }
      }

      const accessToken = generateAccessToken(user, {
        sid: rotation.tokenId,
        mfaAt: rotation.mfaAt,
        amr: rotation.amr,
      })
      setAuthCookies(res, accessToken, rotation.newRawToken)
      return { ok: true, user }
    } catch {
      clearAuthCookies(res)
      return { ok: false, status: 401, error: "User not found" }
    }
  }

  // Refresh access token using refresh token cookie
  // Mounted at both paths for backwards compat (old cookies have path=/api/auth)
  const refreshHandler = async (req: Request, res: Response) => {
    if (!isJWTAuthEnabled()) {
      return res.status(404).json({ error: "JWT auth not enabled" })
    }

    const rawRefresh = getRefreshTokenFromRequest(req)
    if (!rawRefresh) {
      logger.warn("[Auth] Refresh attempt with no refresh cookie", {
        cookies: Object.keys(req.cookies || {}),
        hasAccessCookie: !!req.cookies?.["scmarket.access"],
      })
      return res.status(401).json({ error: "No refresh token" })
    }

    const outcome = await rotateFromRefreshCookie(req, res, rawRefresh)
    if (!outcome.ok) {
      return res.status(outcome.status).json({ error: outcome.error })
    }
    return res.json({ success: true })
  }
  app.post("/api/auth/refresh", authRefreshLimit, refreshHandler)
  app.post("/auth/refresh", authRefreshLimit, refreshHandler) // legacy — remove after transition

  /**
   * GET /api/auth/session may rotate the refresh token only when the site
   * itself asks: a cross-origin fetch from an allowed origin (browsers always
   * send Origin on those), or a same-origin request (dev setups). A plain
   * cross-site GET (<img>, link prefetch) sends neither.
   */
  async function sessionCheckMayRotate(req: Request): Promise<boolean> {
    const origin = req.get("origin")
    if (origin) return isOriginAllowedAsync(origin).catch(() => false)
    return req.get("sec-fetch-site") === "same-origin"
  }

  /**
   * Same rule the protected routes apply: populateUser drops banned and
   * tombstoned (deleted) users, userAuthorized rejects banned users and any
   * role other than user/admin.
   */
  function isUsableUser(user: User | undefined): boolean {
    return (
      !!user &&
      !user.banned &&
      !user.is_tombstone &&
      isKnownSiteRole(user.role)
    )
  }

  /**
   * Silent session check for app start. The auth cookies are httpOnly and
   * host-only on the API origin, so the frontend cannot tell whether it is
   * logged in without asking; probing a protected endpoint logs a 401 (plus a
   * failed refresh) in every anonymous visitor's console. This always answers
   * 200 for anonymous / expired cases:
   *
   *   - req.user already populated (passport session, JWT access cookie or
   *     Bearer token, via populateUser) → authenticated
   *   - JWT mode with a refresh cookie (path=/api/auth, so it is sent here),
   *     called by the site (sessionCheckMayRotate) → the exact rotation POST
   *     /api/auth/refresh performs (new cookies are set; an invalid/banned
   *     refresh clears them, as refresh does)
   *   - otherwise → not authenticated, nothing rotated or cleared. A GET can
   *     be fired by any page (<img src>); rotating there let third-party
   *     sites log users out where the new cookie gets dropped.
   *
   * Rate limited with the refresh bucket: it replaces the page-load refresh.
   */
  app.get(
    "/api/auth/session",
    authRefreshLimit,
    async (req: Request, res: Response) => {
      res.set("Cache-Control", "no-store")

      if (req.user) {
        return res.json({ authenticated: isUsableUser(req.user) })
      }

      if (!isJWTAuthEnabled()) {
        return res.json({ authenticated: false })
      }

      const rawRefresh = getRefreshTokenFromRequest(req)
      if (!rawRefresh || !(await sessionCheckMayRotate(req))) {
        return res.json({ authenticated: false })
      }

      try {
        const outcome = await rotateFromRefreshCookie(req, res, rawRefresh)
        return res.json({
          authenticated: outcome.ok && isUsableUser(outcome.user),
        })
      } catch (error) {
        // DB failure during rotation: don't guess either way. A non-200 makes
        // the frontend fall back to probing (its pre-session-check behaviour).
        logger.error("[Auth] Session check rotation failed", { error })
        return res.status(503).json({ error: "Session check unavailable" })
      }
    },
  )

  // Test accounts only, off unless TEST_LOGIN_ENABLED=true
  // (src/services/test-accounts/test-login.ts).
  app.post("/api/auth/test-login", (req: Request, res: Response, next: NextFunction) => {
    testLoginHandler(req, res).catch(next)
  })

  // JWT logout — revoke refresh token + clear cookies
  app.post("/auth/jwt-logout", authLogoutLimit, async (req: Request, res: Response) => {
    const rawRefresh = getRefreshTokenFromRequest(req)
    if (rawRefresh) {
      await revokeRefreshToken(rawRefresh)
    }
    clearAuthCookies(res)
    res.json({ success: true, message: "Logged out successfully" })
  })

  // Session management is for the browser: an API token can't list the
  // account's sessions (IPs, user agents) or end them.
  function refuseApiTokens(req: Request, res: Response): boolean {
    if (!req.__tokenInfo && req.auth?.method !== "token") return false
    res.status(403).json({ error: "API tokens cannot manage sessions" })
    return true
  }

  // List active sessions (refresh tokens) for current user
  app.get("/auth/sessions", authSessionsLimit, async (req: Request, res: Response) => {
    // req.user comes from the session or the JWT cookie (populateUser).
    const userId = req.user?.user_id
    if (!userId) return res.status(401).json({ error: "Unauthenticated" })
    if (refuseApiTokens(req, res)) return
    const sessions = await getUserSessions(userId)
    return res.json({ data: sessions.map(s => ({
      token_id: s.token_id,
      created_at: s.created_at,
      expires_at: s.expires_at,
      user_agent: s.user_agent,
      ip_address: s.ip_address,
    }))})
  })

  // Revoke a specific session
  app.delete("/auth/sessions/:tokenId", authSessionsLimit, async (req: Request, res: Response) => {
    const userId = req.user?.user_id
    if (!userId) return res.status(401).json({ error: "Unauthenticated" })
    if (refuseApiTokens(req, res)) return
    // refresh_tokens.token_id is a uuid: a malformed id names no session.
    if (!isUuid(req.params.tokenId)) {
      return res.status(404).json({ error: "Session not found" })
    }
    const revoked = await revokeSessionById(userId, req.params.tokenId)
    if (!revoked) return res.status(404).json({ error: "Session not found" })
    return res.json({ success: true })
  })
}
