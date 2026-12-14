/**
 * discord_app requires the bot's shared secret once DISCORD_APP_SECRET is set
 * (security review 2026-12, L10).
 */
import { describe, it, expect } from "vitest"
import express from "express"
import request from "supertest"
import { discordAppAuth, secretMatches } from "./discord-app-auth.js"

function app(secret: string | undefined) {
  const a = express()
  a.use(discordAppAuth(() => secret))
  a.post("/threads/message", (_req, res) => res.json({ ok: true }))
  return a
}

describe("discordAppAuth", () => {
  it("refuses a request without the header", async () => {
    const res = await request(app("s3cret")).post("/threads/message")
    expect(res.status).toBe(401)
  })

  it("refuses a wrong secret, including a prefix of the right one", async () => {
    for (const wrong of ["nope", "s3cre", "s3cret!", ""]) {
      const res = await request(app("s3cret"))
        .post("/threads/message")
        .set("X-Discord-App-Secret", wrong)
      expect(res.status).toBe(401)
    }
  })

  it("lets the bot through with the right secret", async () => {
    const res = await request(app("s3cret"))
      .post("/threads/message")
      .set("X-Discord-App-Secret", "s3cret")
    expect(res.status).toBe(200)
  })

  it("keeps the old behaviour while DISCORD_APP_SECRET is unset", async () => {
    const res = await request(app(undefined)).post("/threads/message")
    expect(res.status).toBe(200)
  })

  it("compares in constant time over equal-length digests", () => {
    expect(secretMatches("a", "a")).toBe(true)
    expect(secretMatches("a", "ab")).toBe(false)
    expect(secretMatches(undefined, "a")).toBe(false)
  })
})
