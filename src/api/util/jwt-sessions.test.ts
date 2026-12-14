/**
 * Refresh-token sessions (security review 2026-12):
 * - L8: a rotated refresh token that comes back after the 10 s grace window
 *   ends every session of the user; within the window it continues.
 * - L7: an access token stops working once its session (sid) has ended.
 * - Info: JWTs are HS256 only.
 */
import { describe, it, expect, beforeEach, vi } from "vitest"
import crypto from "node:crypto"
import jwt from "jsonwebtoken"
import type { Request } from "express"

type Row = Record<string, any>
const h = vi.hoisted(() => ({ rows: [] as Row[], queries: 0, fail: false }))

vi.mock("../../clients/database/knex-db.js", () => {
  type Raw = { __raw: string; bindings: unknown[] }
  const knex: any = (table: string) => {
    if (table !== "refresh_tokens") throw new Error(`unexpected table ${table}`)
    h.queries++
    if (h.fail) throw new Error("db down")
    const preds: Array<(r: Row) => boolean> = []
    const cmp = (a: unknown, op: string, b: unknown) => {
      const x = a instanceof Date ? a.getTime() : (a as number)
      const y = b instanceof Date ? b.getTime() : (b as number)
      return op === ">" ? x > y : op === "<" ? x < y : a === b
    }
    const evalRaw = (r: Row, v: Raw) => {
      const [b] = v.bindings as Date[]
      if (v.__raw.startsWith("LEAST"))
        return r.expires_at < b ? r.expires_at : b
      if (v.__raw.startsWith("COALESCE")) return r.revoked_at ?? b
      throw new Error(v.__raw)
    }
    const matching = () => h.rows.filter((r) => preds.every((p) => p(r)))
    const q: any = {
      where(a: any, op?: any, b?: any) {
        if (typeof a === "object") {
          preds.push((r) => Object.entries(a).every(([k, v]) => r[k] === v))
        } else if (b === undefined) {
          preds.push((r) => r[a] === op)
        } else {
          preds.push((r) => r[a] != null && cmp(r[a], op, b))
        }
        return q
      },
      whereNull(c: string) {
        preds.push((r) => r[c] == null)
        return q
      },
      whereNotNull(c: string) {
        preds.push((r) => r[c] != null)
        return q
      },
      async first() {
        return matching()[0]
      },
      update(values: Row) {
        const hit = matching()
        for (const r of hit) {
          const next: Row = {}
          for (const [k, v] of Object.entries(values)) {
            next[k] =
              v && typeof v === "object" && "__raw" in v
                ? evalRaw(r, v as Raw)
                : v
          }
          Object.assign(r, next)
        }
        const p: any = Promise.resolve(hit.length)
        p.returning = async () => hit.map((r) => ({ ...r }))
        return p
      },
      insert(row: Row) {
        const full = { token_id: crypto.randomUUID(), revoked_at: null, ...row }
        h.rows.push(full)
        return { returning: async () => [{ token_id: full.token_id }] }
      },
    }
    return q
  }
  knex.raw = (sql: string, bindings: unknown[]) => ({ __raw: sql, bindings })
  return { getKnex: () => knex, database: { knex } }
})

process.env.JWT_SECRET ||= "test-jwt-secret"
const jwtMod = await import("./jwt.js")
const {
  rotateRefreshToken,
  revokeSessionById,
  revokeRefreshToken,
  isSessionLive,
  clearSessionLivenessCache,
  generateAccessToken,
  verifyAccessToken,
  SESSION_LIVENESS_TTL_MS,
} = jwtMod

const hash = (raw: string) =>
  crypto.createHash("sha256").update(raw).digest("hex")
const req = { headers: {}, ip: "1.2.3.4" } as Request
const DAY = 24 * 3600 * 1000

function row(raw: string, extra: Row = {}): Row {
  const r = {
    token_id: crypto.randomUUID(),
    user_id: "u1",
    token_hash: hash(raw),
    expires_at: new Date(Date.now() + 30 * DAY),
    revoked_at: null,
    mfa_at: null,
    amr: null,
    ...extra,
  }
  h.rows.push(r)
  return r
}

beforeEach(() => {
  h.rows.length = 0
  h.queries = 0
  h.fail = false
  clearSessionLivenessCache()
})

describe("refresh token reuse (L8)", () => {
  it("rotates a live token", async () => {
    row("t1")
    const rotated = await rotateRefreshToken("t1", req)
    expect(rotated?.userId).toBe("u1")
    expect(h.rows.filter((r) => r.revoked_at == null)).toHaveLength(1)
  })

  it("continues the session when a rotated token comes back within 10 s", async () => {
    row("t1", { revoked_at: new Date(Date.now() - 3_000) })
    row("t2") // its successor
    const rotated = await rotateRefreshToken("t1", req)
    expect(rotated?.userId).toBe("u1")
  })

  it("ends every session of the user when a rotated token comes back later", async () => {
    row("old", { revoked_at: new Date(Date.now() - 60_000) })
    const current = row("current")
    const otherDevice = row("laptop")
    const otherUser = row("bob", { user_id: "u2" })

    expect(await rotateRefreshToken("old", req)).toBeNull()

    const now = Date.now()
    for (const r of [current, otherDevice]) {
      expect(r.revoked_at).not.toBeNull()
      expect(r.expires_at.getTime()).toBeLessThanOrEqual(now)
    }
    expect(otherUser.revoked_at).toBeNull()
    // The thief's (or owner's) current token no longer rotates.
    expect(await rotateRefreshToken("current", req)).toBeNull()
  })

  it("does not raise the alarm for a token that was logged out", async () => {
    row("gone")
    row("phone")
    await revokeRefreshToken("gone")
    expect(await rotateRefreshToken("gone", req)).toBeNull()
    // The other session is untouched.
    expect(await rotateRefreshToken("phone", req)).not.toBeNull()
  })

  it("does not raise the alarm again after the chain was ended", async () => {
    row("old", { revoked_at: new Date(Date.now() - 60_000) })
    row("current")
    expect(await rotateRefreshToken("old", req)).toBeNull()
    // The owner logs in again; replaying the stolen token must not end it.
    const fresh = row("fresh-login")
    expect(await rotateRefreshToken("old", req)).toBeNull()
    expect(fresh.revoked_at).toBeNull()
  })
})

describe("session liveness (L7)", () => {
  it("is live for a current or rotated row, dead once the session is ended", async () => {
    const r = row("t1")
    expect(await isSessionLive(r.token_id)).toBe(true)
    const rotated = row("t0", { revoked_at: new Date(Date.now() - 60_000) })
    expect(await isSessionLive(rotated.token_id)).toBe(true)

    expect(await revokeSessionById("u1", r.token_id)).toBe(true)
    // Revoked in this process: the cache entry is dropped at once.
    expect(await isSessionLive(r.token_id)).toBe(false)
  })

  it("is dead for an unknown or malformed sid", async () => {
    expect(await isSessionLive(crypto.randomUUID())).toBe(false)
    expect(await isSessionLive("not-a-uuid")).toBe(false)
  })

  it("caches answers for SESSION_LIVENESS_TTL_MS", async () => {
    const r = row("t1")
    const t0 = Date.now()
    await isSessionLive(r.token_id, t0)
    const queries = h.queries
    // Ended by another process: still live from cache, then refreshed.
    r.expires_at = new Date(t0 - 1)
    expect(await isSessionLive(r.token_id, t0 + 1_000)).toBe(true)
    expect(h.queries).toBe(queries)
    expect(
      await isSessionLive(r.token_id, t0 + SESSION_LIVENESS_TTL_MS + 1),
    ).toBe(false)
  })

  it("treats a DB failure as live", async () => {
    h.fail = true
    expect(await isSessionLive(crypto.randomUUID())).toBe(true)
  })
})

describe("JWT algorithm (Info)", () => {
  const user = { user_id: "u1", role: "user" as const, username: "a" }

  it("signs HS256 and refuses other algorithms", () => {
    const token = generateAccessToken(user, { sid: crypto.randomUUID() })
    expect(
      JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString()).alg,
    ).toBe("HS256")
    expect(verifyAccessToken(token)?.sub).toBe("u1")
    const hs512 = jwt.sign({ sub: "u1" }, process.env.JWT_SECRET!, {
      algorithm: "HS512",
    })
    expect(verifyAccessToken(hs512)).toBeNull()
  })
})
