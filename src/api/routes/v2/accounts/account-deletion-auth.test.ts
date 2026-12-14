/**
 * Account deletion is browser-session only, and an account with two-factor
 * authentication must step up to schedule it (security review 2026-12, L1).
 */

import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Request } from "express"

vi.mock(
  "../../../../services/account-deletion/account-deletion.service.js",
  () => ({
    requestDeletion: vi.fn(async () => ({ scheduledAt: new Date(0) })),
  }),
)
const isEnrolled = vi.fn()
vi.mock("../../../../services/mfa/instance.js", () => ({
  getMfaService: () => ({ isEnrolled }),
}))
const assertStepUp = vi.fn()
vi.mock("../../../util/step-up.js", () => ({
  assertStepUp: (...a: unknown[]) => assertStepUp(...a),
  stepUpError: () => new Error("step-up"),
}))

const { isSessionOnlyPath } = await import("../middleware/tsoa-auth.js")
const { AccountDeletionV2Controller } =
  await import("./AccountDeletionV2Controller.js")
const deletion =
  await import("../../../../services/account-deletion/account-deletion.service.js")

const req = { user: { user_id: "u1" } } as unknown as Request

beforeEach(() => vi.clearAllMocks())

describe("account deletion", () => {
  it("refuses API tokens on every accounts/* route", () => {
    expect(isSessionOnlyPath("accounts/delete")).toBe(true)
    expect(isSessionOnlyPath("/accounts/cancel-deletion")).toBe(true)
    expect(isSessionOnlyPath("accounts/privacy")).toBe(true)
    expect(isSessionOnlyPath("accountsx")).toBe(false)
  })

  it("needs a step-up when the account has two-factor authentication", async () => {
    isEnrolled.mockResolvedValue(true)
    assertStepUp.mockRejectedValue(new Error("MFA_STEP_UP_REQUIRED"))
    await expect(
      new AccountDeletionV2Controller(req).requestDeletion({}, req),
    ).rejects.toThrow("MFA_STEP_UP_REQUIRED")
    expect(deletion.requestDeletion).not.toHaveBeenCalled()
  })

  it("schedules deletion after a step-up", async () => {
    isEnrolled.mockResolvedValue(true)
    assertStepUp.mockResolvedValue(undefined)
    await new AccountDeletionV2Controller(req).requestDeletion({}, req)
    expect(assertStepUp).toHaveBeenCalledWith(req)
    expect(deletion.requestDeletion).toHaveBeenCalledWith("u1", undefined)
  })

  it("does not ask for a step-up an account without two-factor cannot give", async () => {
    isEnrolled.mockResolvedValue(false)
    await new AccountDeletionV2Controller(req).requestDeletion({}, req)
    expect(assertStepUp).not.toHaveBeenCalled()
    expect(deletion.requestDeletion).toHaveBeenCalled()
  })
})
