import { describe, it, expect, vi } from "vitest"

// The real chat server and site cache pull in the database at import.
vi.mock("../../clients/messaging/websocket.js", () => ({ chatServer: {} }))
vi.mock("../../api/middleware/whitelabel-membership.js", () => ({
  clearWhiteLabelSiteCache: () => undefined,
}))

const { afterStorefrontDomainChange } = await import("./revoke-origin.js")

function deps() {
  const calls: string[] = []
  return {
    calls,
    invalidate: () => calls.push("invalidate"),
    clearSiteCache: () => calls.push("clearSiteCache"),
    disconnectOrigin: vi.fn(async (origin: string) => {
      calls.push(`disconnect ${origin}`)
      return 2
    }),
  }
}

describe("afterStorefrontDomainChange (F-SF6)", () => {
  it("on revoke, drops the caches first, then closes the host's sockets", async () => {
    const d = deps()
    await afterStorefrontDomainChange("ITC.sc-market.space", null, d)
    expect(d.calls).toEqual([
      "invalidate",
      "clearSiteCache",
      "disconnect https://itc.sc-market.space",
    ])
  })

  it("on a domain change, closes the old host's sockets", async () => {
    const d = deps()
    await afterStorefrontDomainChange(
      "old.sc-market.space",
      "new.sc-market.space",
      d,
    )
    expect(d.disconnectOrigin).toHaveBeenCalledWith(
      "https://old.sc-market.space",
    )
  })

  it("closes nothing when the domain is unchanged or there was none", async () => {
    const d = deps()
    await afterStorefrontDomainChange(
      "itc.sc-market.space",
      "itc.sc-market.space",
      d,
    )
    await afterStorefrontDomainChange(null, "itc.sc-market.space", d)
    expect(d.disconnectOrigin).not.toHaveBeenCalled()
    expect(d.calls.filter((c) => c === "invalidate")).toHaveLength(2)
  })

  it("does not throw when closing sockets fails", async () => {
    const d = deps()
    d.disconnectOrigin.mockRejectedValueOnce(new Error("adapter down"))
    await expect(
      afterStorefrontDomainChange("itc.sc-market.space", null, d),
    ).resolves.toBeUndefined()
  })
})
