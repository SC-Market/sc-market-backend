/**
 * Caller authentication for discord_app (the bot-only listener on port 8081,
 * server.ts). It trusts discord_id / author_id in request bodies, so only
 * the bot may call it.
 *
 * The bot sends the shared secret DISCORD_APP_SECRET in the
 * X-Discord-App-Secret header; it is compared in constant time. While
 * DISCORD_APP_SECRET is unset every request is let through (the old
 * behaviour, relying on the loopback bind) and a warning is logged once, so
 * the backend can deploy before the bot sends the header.
 */

import crypto from "node:crypto"
import type { NextFunction, Request, Response } from "express"
import logger from "../../logger/logger.js"

export const DISCORD_APP_SECRET_HEADER = "x-discord-app-secret"

function digest(value: string): Buffer {
  return crypto.createHash("sha256").update(value).digest()
}

/** Constant-time comparison (hashing first makes the lengths equal). */
export function secretMatches(
  given: string | undefined,
  expected: string,
): boolean {
  if (typeof given !== "string" || given === "") return false
  return crypto.timingSafeEqual(digest(given), digest(expected))
}

export function discordAppAuth(
  getSecret: () => string | undefined = () => process.env.DISCORD_APP_SECRET,
) {
  let warned = false
  return (req: Request, res: Response, next: NextFunction): void => {
    const secret = getSecret()
    if (!secret) {
      if (!warned) {
        warned = true
        logger.warn(
          "[discord_app] DISCORD_APP_SECRET is not set: requests are not authenticated. Set it here and in the bot.",
        )
      }
      return next()
    }
    if (!secretMatches(req.get(DISCORD_APP_SECRET_HEADER), secret)) {
      res.status(401).json({ error: "Unauthorized" })
      return
    }
    next()
  }
}
