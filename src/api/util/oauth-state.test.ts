import { describe, it, expect } from "vitest"
import { createHmac } from "node:crypto"
import {
  createSignedState,
  createSignedStateToken,
  isStateRedirectPath,
  resolveSameOriginRedirect,
  STATE_TTL_SECONDS,
  validateRedirectPath,
  verifySignedStateToken,
} from "./oauth-state.js"

const BASE = new URL("https://sc-market.space")

describe("validateRedirectPath", () => {
  it.each(["", "/", "/market", "/market/abc?tab=2#x", "/shops/foo-bar"])("accepts %j", (p) => {
    expect(validateRedirectPath(p)).toBe(true)
  })

  it.each([
    "//evil.com",
    "/\\evil.com",
    "/\\/evil.com",
    "\\\\evil.com",
    "/\tevil.com",
    "/\n/evil.com",
    "/x\0y",
    "https://evil.com",
    "javascript:alert(1)",
    "evil.com",
  ])("rejects %j", (p) => {
    expect(validateRedirectPath(p)).toBe(false)
  })
})

describe("resolveSameOriginRedirect", () => {
  it("resolves same-origin paths", () => {
    expect(resolveSameOriginRedirect("/market?x=1", BASE)).toBe("https://sc-market.space/market?x=1")
    expect(resolveSameOriginRedirect("", BASE)).toBe("https://sc-market.space/")
  })

  it.each(["//evil.com", "/\\evil.com", "https://evil.com/x"])(
    "falls back to the base root for off-origin %j",
    (p) => {
      expect(resolveSameOriginRedirect(p, BASE)).toBe("https://sc-market.space/")
    },
  )
})

describe("signed OAuth state (v2)", () => {
  const secret = "test-secret"

  function legacyToken(payload: string): string {
    const sig = createHmac("sha256", secret).update(payload).digest("hex")
    return `${Buffer.from(payload).toString("base64url")}:${sig}`
  }

  it("round-trips path, action, origin and nonce", () => {
    const { token, nonce } = createSignedState(
      "/market?q=1",
      secret,
      "link",
      "https://sc-market.space",
    )
    expect(verifySignedStateToken(token, secret)).toEqual({
      csrfToken: nonce,
      path: "/market?q=1",
      action: "link",
      origin: "https://sc-market.space",
    })
  })

  it("refuses a redirect path with a colon", () => {
    expect(isStateRedirectPath("/x:link:https://evil.example")).toBe(false)
    expect(() =>
      createSignedStateToken("/x:link:https://evil.example", secret),
    ).toThrow()
  })

  it("keeps fields apart: a crafted path cannot change the action or origin", () => {
    // Under the old ":"-joined format this path became action "link" and
    // origin "https://evil.example".
    const { token } = createSignedState("/a", secret, "signin", "o:link:x")
    expect(verifySignedStateToken(token, secret)).toMatchObject({
      path: "/a",
      action: "signin",
      origin: "o:link:x",
    })
  })

  it("expires after STATE_TTL_SECONDS", () => {
    const token = createSignedStateToken("/market", secret)
    const later = Date.now() + (STATE_TTL_SECONDS + 5) * 1000
    expect(verifySignedStateToken(token, secret, later)).toBeNull()
    expect(verifySignedStateToken(token, secret)).not.toBeNull()
  })

  it("refuses a tampered payload or signature, and the wrong secret", () => {
    const token = createSignedStateToken("/market", secret)
    const [payload, sig] = token.split(":")
    const forged = Buffer.from(
      Buffer.from(payload, "base64url")
        .toString()
        .replace('"a":"signin"', '"a":"link"'),
    ).toString("base64url")
    expect(verifySignedStateToken(`${forged}:${sig}`, secret)).toBeNull()
    const zeros = "0".repeat(64)
    expect(verifySignedStateToken(`${payload}:${zeros}`, secret)).toBeNull()
    expect(verifySignedStateToken(token, "other-secret")).toBeNull()
  })

  it("accepts the legacy format only in the first minutes after start-up", () => {
    const nonce = "ab".repeat(32)
    const token = legacyToken(`${nonce}:/market:signin:https://sc-market.space`)
    expect(verifySignedStateToken(token, secret)).toMatchObject({
      path: "/market",
      action: "signin",
      origin: "https://sc-market.space",
    })
    const later = Date.now() + (STATE_TTL_SECONDS + 60) * 1000
    expect(verifySignedStateToken(token, secret, later)).toBeNull()
  })

  it("never verifies a legacy payload with a v2 signature or the reverse", () => {
    const v2 = createSignedStateToken("/market", secret)
    const json = Buffer.from(v2.split(":")[0], "base64url").toString()
    // Signed the legacy way (HMAC of the bare payload): refused as v2.
    expect(verifySignedStateToken(legacyToken(json), secret)).toBeNull()
  })
})
