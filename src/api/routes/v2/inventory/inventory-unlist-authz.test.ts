/**
 * A lot listed on a shop's listing is that shop's stock: unlisting or
 * deleting it needs stock rights on the shop, not just lot ownership, and a
 * lot held for open orders can't be unlisted (security review 2026-12, L3).
 *
 * Named without "Controller" so the vitest exclusion for DB-backed v2
 * controller tests does not skip it.
 */
import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Mock } from "vitest"
import type { Request as ExpressRequest } from "express"

const LOT = "20800000-0000-4000-8000-000000000001"
const LISTING = "20800000-0000-4000-8000-000000000002"

const h = vi.hoisted(() => ({
  lot: null as Record<string, unknown> | null,
  writes: [] as string[],
}))

vi.mock("../../../../clients/database/knex-db.js", () => {
  const knex: any = (table: string) => {
    const b: any = {
      where: () => b,
      leftJoin: () => b,
      select: () => b,
      first: async () => {
        if (table === "listing_item_lots") return h.lot
        if (table === "listings") return { shop_id: "org-shop" }
        return undefined
      },
      update: async () => {
        h.writes.push(`update ${table}`)
        return 1
      },
      delete: async () => {
        h.writes.push(`delete ${table}`)
        return 1
      },
    }
    return b
  }
  knex.raw = (sql: string) => sql
  return { getKnex: () => knex, database: { knex } }
})
vi.mock(
  "../../../../services/allocation/v2-order-allocation.service.js",
  () => ({
    activeAllocatedByLot: vi.fn(async () => new Map()),
  }),
)
vi.mock("../util/listing-permissions.js", () => ({
  canModifyListingStock: vi.fn(async () => false),
}))
vi.mock("../../../../services/audit/audit.service.js", () => ({
  auditService: { log: vi.fn() },
}))

const { InventoryV2Controller } = await import("./InventoryV2Controller.js")
const { canModifyListingStock } = await import("../util/listing-permissions.js")
const { activeAllocatedByLot } =
  await import("../../../../services/allocation/v2-order-allocation.service.js")

const req = {
  user: { user_id: "former-member", role: "user" },
} as unknown as ExpressRequest

beforeEach(() => {
  vi.clearAllMocks()
  h.writes.length = 0
  h.lot = { lot_id: LOT, owner_id: "former-member", listing_id: LISTING }
})

describe("pulling a lot off a listing", () => {
  it("refuses unlist without stock rights on the listing's shop", async () => {
    await expect(
      new InventoryV2Controller().unlinkFromListing(LOT, req),
    ).rejects.toMatchObject({
      code: "FORBIDDEN",
    })
    expect(canModifyListingStock).toHaveBeenCalledWith(
      { shop_id: "org-shop" },
      "former-member",
    )
    expect(h.writes).toEqual([])
  })

  it("refuses delete without stock rights on the listing's shop", async () => {
    await expect(
      new InventoryV2Controller().deleteInventoryLot(LOT, req),
    ).rejects.toMatchObject({
      code: "FORBIDDEN",
    })
    expect(h.writes).toEqual([])
  })

  it("refuses unlist while units are allocated to open orders", async () => {
    ;(canModifyListingStock as Mock).mockResolvedValueOnce(true)
    ;(activeAllocatedByLot as Mock).mockResolvedValueOnce(new Map([[LOT, 2]]))
    await expect(
      new InventoryV2Controller().unlinkFromListing(LOT, req),
    ).rejects.toThrow("allocated to pending orders")
    expect(h.writes).toEqual([])
  })

  it("deletes an unlisted lot on lot ownership alone", async () => {
    h.lot = { lot_id: LOT, owner_id: "former-member", listing_id: null }
    await new InventoryV2Controller().deleteInventoryLot(LOT, req)
    expect(canModifyListingStock).not.toHaveBeenCalled()
    expect(h.writes).toEqual(["delete listing_item_lots"])
  })
})
