/**
 * Cookie tossing (security review 2026-12, F-SF4): a request carrying an
 * auth cookie name twice is refused, and the planted parent-domain copies
 * are cleared.
 */
import { describe, it, expect } from "vitest"
import express from "express"
import request from "supertest"
import {
  duplicateAuthCookies,
  parentDomains,
  pathPrefixes,
  rejectDuplicateAuthCookies,
} from "./duplicate-auth-cookies.js"

function app() {
  const a = express()
  a.set("trust proxy", true)
  a.use(rejectDuplicateAuthCookies)
  a.use((_req, res) => res.json({ ok: true }))
  return a
}

describe("duplicateAuthCookies", () => {
  it("finds auth cookie names sent more than once", () => {
    expect(
      duplicateAuthCookies(
        "scmarket.access=attacker; theme=dark; scmarket.access=victim",
      ),
    ).toEqual(["scmarket.access"])
    expect(
      duplicateAuthCookies(
        "scmarket.refresh=a;scmarket.refresh=b; scmarket.sid=x",
      ),
    ).toEqual(["scmarket.refresh"])
  })

  it("ignores single values and other cookies", () => {
    expect(duplicateAuthCookies(undefined)).toEqual([])
    expect(
      duplicateAuthCookies(
        "scmarket.access=a; scmarket.refresh=b; scmarket.sid=c",
      ),
    ).toEqual([])
    expect(
      duplicateAuthCookies("other=1; other=2; scmarket.accessx=1"),
    ).toEqual([])
  })
})

describe("rejectDuplicateAuthCookies", () => {
  it("refuses a tossed cookie with 400 and clears the parent-domain copies", async () => {
    const res = await request(app())
      .get("/api/v2/orders")
      .set("Host", "api.sc-market.space")
      .set("X-Forwarded-Proto", "https")
      .set("Cookie", "scmarket.access=attacker; scmarket.access=victim")
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe("DUPLICATE_AUTH_COOKIES")
    const cleared = res.headers["set-cookie"] as unknown as string[]
    expect(cleared).toContain(
      "scmarket.access=; Domain=sc-market.space; Path=/api; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; Secure; SameSite=None",
    )
    // The user's own host-only cookie is not cleared.
    expect(cleared.every((c) => c.includes("Domain="))).toBe(true)
  })

  it("also clears the legacy Path=/ refresh cookie", async () => {
    const res = await request(app())
      .post("/api/auth/refresh")
      .set("Host", "api.sc-market.space")
      .set("Cookie", "scmarket.refresh=new; scmarket.refresh=old")
    expect(res.status).toBe(400)
    const cleared = res.headers["set-cookie"] as unknown as string[]
    expect(
      cleared.some((c) => c.startsWith("scmarket.refresh=; Path=/;")),
    ).toBe(true)
    expect(
      cleared.some((c) =>
        c.includes("Domain=sc-market.space; Path=/api/auth;"),
      ),
    ).toBe(true)
  })

  it("lets normal requests through", async () => {
    const res = await request(app())
      .get("/api/v2/orders")
      .set("Cookie", "scmarket.access=a; scmarket.refresh=b; scmarket.sid=c")
    expect(res.status).toBe(200)
  })
})

describe("helpers", () => {
  it("lists parent domains, not the host itself or a bare TLD", () => {
    expect(parentDomains("api.sc-market.space")).toEqual(["sc-market.space"])
    expect(parentDomains("a.b.example.com")).toEqual([
      "b.example.com",
      "example.com",
    ])
    expect(parentDomains("localhost")).toEqual([])
    expect(parentDomains("127.0.0.1")).toEqual([])
  })

  it("lists every path prefix", () => {
    expect(pathPrefixes("/api/auth/refresh")).toEqual([
      "/",
      "/api",
      "/api/auth",
      "/api/auth/refresh",
    ])
    expect(pathPrefixes("/")).toEqual(["/"])
  })
})
