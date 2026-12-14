import { describe, it, expect } from "vitest"
import { isValidSidebarCustomPath } from "./whitelabel-rules.js"

describe("isValidSidebarCustomPath (sidebar custom links)", () => {
  it.each([
    "/market",
    "/contractor/ITC/members",
    "/shop/x?tab=1#top",
    "https://sc-orgs.space/org/ITC",
  ])("accepts %j", (path) => {
    expect(isValidSidebarCustomPath(path)).toBe(true)
  })

  it.each([
    // A router Link opens these as external URLs (F-SF7)
    "//evil.example",
    "//evil.example/login",
    "/\\evil.example",
    "/\t/evil.example",
    "/a//b",
    "http://evil.example",
    "javascript:alert(1)",
    "evil.example",
    "https://",
    "",
  ])("rejects %j", (path) => {
    expect(isValidSidebarCustomPath(path)).toBe(false)
  })

  it("rejects non-strings and overlong values", () => {
    expect(isValidSidebarCustomPath(42)).toBe(false)
    expect(isValidSidebarCustomPath({})).toBe(false)
    expect(isValidSidebarCustomPath(`/${"a".repeat(3000)}`)).toBe(false)
  })
})
