/**
 * Setting an offer's requisition items needs manage_orders for org members
 * (not just membership) and an offer still under negotiation (security
 * review 2026-12, L4).
 */
import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Mock } from "vitest"
import type { Request as ExpressRequest } from "express"

const h = vi.hoisted(() => ({
  offer: {} as Record<string, unknown>,
  session: {} as Record<string, unknown>,
  writes: [] as string[],
}))

vi.mock("../../../../clients/database/knex-db.js", () => {
  const knex: any = (table: string) => {
    const b: any = {
      where: () => b,
      whereIn: () => b,
      select: async () => [{ id: "gi1", name: "Item" }],
      first: async () => (table === "order_offers" ? h.offer : h.session),
      delete: async () => {
        h.writes.push(`delete ${table}`)
        return 1
      },
      insert: async () => {
        h.writes.push(`insert ${table}`)
        return []
      },
    }
    return b
  }
  return { getKnex: () => knex, database: { knex } }
})
vi.mock("../../../../clients/cdn/cdn.js", () => ({
  cdn: { getFileLinkResource: vi.fn() },
}))
vi.mock("../../v1/util/permissions.js", () => ({
  has_permission: vi.fn(async () => false),
}))

const { RequisitionsV2Controller } =
  await import("./RequisitionsV2Controller.js")
const { has_permission } = await import("../../v1/util/permissions.js")

const req = {
  user: { user_id: "member", role: "user" },
} as unknown as ExpressRequest
const body = {
  offer_id: "offer1",
  items: [{ game_item_id: "gi1", quantity: 1, price_per_unit: 10 }],
}

beforeEach(() => {
  vi.clearAllMocks()
  h.writes.length = 0
  h.offer = { id: "offer1", session_id: "s1", status: "pending" }
  h.session = {
    id: "s1",
    customer_id: "buyer",
    assigned_id: null,
    contractor_id: "org",
    status: "active",
  }
})

describe("setOfferRequisitionItems", () => {
  it("refuses an org member without manage_orders", async () => {
    await expect(
      new RequisitionsV2Controller().setOfferRequisitionItems(body, req),
    ).rejects.toMatchObject({ code: "FORBIDDEN" })
    expect(has_permission).toHaveBeenCalledWith(
      "org",
      "member",
      "manage_orders",
    )
    expect(h.writes).toEqual([])
  })

  it("refuses changes to an offer that is no longer open", async () => {
    ;(has_permission as Mock).mockResolvedValue(true)
    for (const status of ["accepted", "rejected", "counteroffered"]) {
      h.offer.status = status
      await expect(
        new RequisitionsV2Controller().setOfferRequisitionItems(body, req),
      ).rejects.toMatchObject({ code: "CONFLICT" })
    }
    h.offer.status = "pending"
    h.session.status = "closed"
    await expect(
      new RequisitionsV2Controller().setOfferRequisitionItems(body, req),
    ).rejects.toMatchObject({ code: "CONFLICT" })
    expect(h.writes).toEqual([])
  })

  it("lets a manage_orders member edit an open offer", async () => {
    ;(has_permission as Mock).mockResolvedValue(true)
    await new RequisitionsV2Controller()
      .setOfferRequisitionItems(body, req)
      .catch(() => undefined)
    expect(h.writes).toEqual([
      "delete offer_requisition_items",
      "insert offer_requisition_items",
    ])
  })
})
