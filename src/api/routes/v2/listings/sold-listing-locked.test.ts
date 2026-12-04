/**
 * Sold is final (and cancelled = archived): no API path edits, restocks or
 * archives such a listing. Covers the paths that used to skip the check:
 * photos, archive, stock lots (create, update, bulk update, delete) and
 * listing an inventory lot onto the listing.
 *
 * Named without "Controller" so it is not swept up by the vitest exclusion for
 * DB-backed v2 controller tests.
 */
import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Request as ExpressRequest } from "express"

const LISTING = "20700000-0000-4000-8000-000000000001"
const LOT = "20700000-0000-4000-8000-000000000002"
const ITEM = "20700000-0000-4000-8000-000000000003"

const h = vi.hoisted(() => ({
  status: "sold",
  writes: [] as string[],
}))

vi.mock("../../../../clients/database/knex-db.js", () => {
  const knex: any = (table: string) => {
    const b: any = {
      join: () => b,
      leftJoin: () => b,
      where: () => b,
      whereIn: () => b,
      whereNotIn: () => b,
      groupBy: () => b,
      select: () => b,
      then(resolve: (v: unknown) => void, reject: (e: unknown) => void) {
        // The bulk update's lot lookup
        const rows = table.startsWith("listing_item_lots")
          ? [{ lot_id: LOT, shop_id: "shop-1", listing_status: h.status }]
          : []
        return Promise.resolve(rows).then(resolve, reject)
      },
      first: async () => {
        if (table.startsWith("listing_item_lots"))
          return {
            lot_id: LOT,
            item_id: ITEM,
            owner_id: "seller",
            shop_id: "shop-1",
            listing_status: h.status,
          }
        if (table.startsWith("listing_items"))
          return {
            item_id: ITEM,
            listing_id: LISTING,
            game_item_id: null,
            shop_id: "shop-1",
            status: h.status,
          }
        if (table.startsWith("listings"))
          return { listing_id: LISTING, shop_id: "shop-1", status: h.status }
        return undefined
      },
      insert: () => {
        h.writes.push(`insert ${table}`)
        return { returning: async () => [{}] }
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
  knex.schema = { hasTable: async () => true }
  knex.raw = (sql: string) => sql
  knex.fn = { now: () => "now()" }
  return { getKnex: () => knex, database: { knex } }
})
vi.mock("../../../../clients/database/transaction.js", async () => {
  const { getKnex } = await import("../../../../clients/database/knex-db.js")
  return { withTransaction: (fn: (trx: unknown) => unknown) => fn(getKnex()) }
})
vi.mock("../util/listing-permissions.js", () => ({
  canModifyListing: async () => true,
  canModifyListingStock: async () => true,
}))
vi.mock("../../../../clients/cdn/cdn.js", () => ({ cdn: {} }))
vi.mock("../../../../services/audit/audit.service.js", () => ({
  auditService: { log: () => {}, logBatch: () => {} },
}))

import { ListingsV2Controller } from "./ListingsV2Controller.js"
import { StockLotsV2Controller } from "../stock-lots/StockLotsV2Controller.js"
import { InventoryV2Controller } from "../inventory/InventoryV2Controller.js"
import { ValidationError } from "../../v1/util/errors.js"
import { isListingLocked } from "../util/listing-locked.js"

const req = {
  user: { user_id: "seller" },
  files: [{ mimetype: "image/png" }],
} as unknown as ExpressRequest

const paths: Array<[string, () => Promise<unknown>]> = [
  [
    "upload photos",
    () => new ListingsV2Controller().uploadPhotos(LISTING, req),
  ],
  [
    "add a stock lot",
    () =>
      new StockLotsV2Controller().createStockLot(
        { item_id: ITEM, quantity: 5 } as never,
        req,
      ),
  ],
  [
    "edit a stock lot",
    () =>
      new StockLotsV2Controller().updateStockLot(
        LOT,
        { quantity: 5 } as never,
        req,
      ),
  ],
  [
    "delete a stock lot",
    () => new StockLotsV2Controller().deleteStockLot(LOT, req),
  ],
  [
    "list an inventory lot onto it",
    () =>
      new InventoryV2Controller().linkToListing(
        LOT,
        { listing_id: LISTING } as never,
        req,
      ),
  ],
]

describe.each(["sold", "cancelled"])("a %s listing", (status) => {
  beforeEach(() => {
    h.status = status
    h.writes = []
  })

  it.each(paths)("can't %s", async (_name, call) => {
    await expect(call()).rejects.toBeInstanceOf(ValidationError)
    expect(h.writes).toEqual([])
  })

  it("bulk stock updates skip its lots", async () => {
    const result = await new StockLotsV2Controller().bulkUpdateStockLots(
      { updates: [{ lot_id: LOT, quantity: 5 }] } as never,
      req,
    )
    expect(result.results).toEqual([
      expect.objectContaining({
        lot_id: LOT,
        success: false,
        error: `Listings with status '${status}' cannot be changed`,
      }),
    ])
    expect(h.writes).toEqual([])
  })
})

describe("archiving", () => {
  beforeEach(() => {
    h.writes = []
  })

  it("a sold listing stays sold", async () => {
    h.status = "sold"
    await expect(
      new ListingsV2Controller().deleteListing(LISTING, req),
    ).rejects.toBeInstanceOf(ValidationError)
    expect(h.writes).toEqual([])
  })

  it("an active listing is archived", async () => {
    h.status = "active"
    await expect(
      new ListingsV2Controller().deleteListing(LISTING, req),
    ).resolves.toEqual({
      message: "Listing archived successfully",
    })
    expect(h.writes).toEqual(["update listings"])
  })
})

describe("isListingLocked", () => {
  it.each([
    ["sold", true],
    ["cancelled", true],
    ["active", false],
    ["inactive", false],
    ["expired", false],
  ])("%s → %s", (status, locked) => {
    expect(isListingLocked(status)).toBe(locked)
  })
})
