/**
 * POST /orders/:order_id/reviews/:review_id/request-revision: the review must
 * belong to the order, and only the party the review is about may ask for a
 * revision (security review 2026-12, M2).
 */

import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Mock } from "vitest"
import type { Request, Response } from "express"

vi.mock("../../../../clients/cdn/cdn.js", () => ({
  cdn: { getFileLinkResource: vi.fn() },
}))
vi.mock("../../../../clients/database/knex-db.js", () => ({
  database: { knex: vi.fn() },
  getKnex: vi.fn(),
}))
vi.mock("./database.js", () => ({
  getOrder: vi.fn(),
  getOrderReview: vi.fn(),
  requestReviewRevision: vi.fn(),
}))
vi.mock("../util/permissions.js", () => ({
  has_permission: vi.fn(async () => false),
  isOrgMemberIgnoringToken: vi.fn(async () => false),
}))
vi.mock("../../../../services/notifications/notification.service.js", () => ({
  notificationService: { createOrderReviewRevisionNotification: vi.fn() },
}))

const orderDb = await import("./database.js")
const { has_permission } = await import("../util/permissions.js")
const { requestReviewRevision } = await import("./reviews.js")

const order = {
  order_id: "o1",
  customer_id: "cust",
  assigned_id: "seller",
  contractor_id: null as string | null,
}

function res() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response & { status: Mock }
}

async function call(userId: string, orderId = "o1") {
  const r = res()
  await requestReviewRevision(
    {
      params: { order_id: orderId, review_id: "r1" },
      body: { message: "please fix" },
      user: { user_id: userId },
    } as unknown as Request,
    r,
  )
  return r
}

beforeEach(() => {
  vi.clearAllMocks()
  ;(orderDb.getOrder as Mock).mockResolvedValue({ ...order })
  ;(orderDb.requestReviewRevision as Mock).mockImplementation(
    async (review_id: string) => ({ review_id, revision_requested: true }),
  )
})

function review(role: "customer" | "contractor", order_id = "o1") {
  ;(orderDb.getOrderReview as Mock).mockResolvedValue({
    review_id: "r1",
    order_id,
    role,
    revision_requested: false,
  })
}

describe("requestReviewRevision", () => {
  it("refuses a review that belongs to another order (404, no update)", async () => {
    review("customer", "other-order")
    const r = await call("seller")
    expect(r.status).toHaveBeenCalledWith(404)
    expect(orderDb.requestReviewRevision).not.toHaveBeenCalled()
  })

  it("refuses the customer revising their own customer review", async () => {
    review("customer")
    const r = await call("cust")
    expect(r.status).toHaveBeenCalledWith(403)
    expect(orderDb.requestReviewRevision).not.toHaveBeenCalled()
  })

  it("lets the assigned seller ask for a revision of the customer's review", async () => {
    review("customer")
    const r = await call("seller")
    expect(r.status).not.toHaveBeenCalled()
    expect(orderDb.requestReviewRevision).toHaveBeenCalledWith(
      "r1",
      "o1",
      "please fix",
    )
  })

  it("lets an org member with manage_orders ask, not one without", async () => {
    review("customer")
    ;(orderDb.getOrder as Mock).mockResolvedValue({
      ...order,
      assigned_id: null,
      contractor_id: "org",
    })
    expect((await call("officer")).status).toHaveBeenCalledWith(403)
    expect(has_permission).toHaveBeenCalledWith(
      "org",
      "officer",
      "manage_orders",
    )
    ;(has_permission as Mock).mockResolvedValueOnce(true)
    expect((await call("officer")).status).not.toHaveBeenCalled()
  })

  it("lets only the customer ask for a revision of the seller's review", async () => {
    review("contractor")
    expect((await call("seller")).status).toHaveBeenCalledWith(403)
    expect((await call("cust")).status).not.toHaveBeenCalled()
    expect(orderDb.requestReviewRevision).toHaveBeenCalledTimes(1)
  })
})
