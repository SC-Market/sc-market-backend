/**
 * Inventory V2 Controller
 *
 * Personal inventory management — lots that may or may not be linked to listings.
 * Uses the decoupled listing_item_lots table with owner_id, game_item_id, listing_id.
 */

import { Post, Get, Put, Delete, Route, Tags, Body, Request, Path, Query, Security } from "tsoa"
import { Request as ExpressRequest } from "express"
import { BaseController } from "../base/BaseController.js"
import { activeAllocatedByLot } from "../../../../services/allocation/v2-order-allocation.service.js"
import { getKnex } from "../../../../clients/database/knex-db.js"
import { getOrCreateVariant } from "../../../../services/market-v2/variant.service.js"
import logger from "../../../../logger/logger.js"
import { auditService } from "../../../../services/audit/audit.service.js"
import { clampPagination } from "../util/pagination.js"
import { isListingLocked, lockedListingMessage } from "../util/listing-locked.js"

interface CreateInventoryLotRequest {
  game_item_id?: string | null
  variant_id?: string | null
  quantity: number
  location_id?: string | null
  notes?: string | null
}

interface InventoryLotDetail {
  lot_id: string
  owner_id: string
  game_item_id: string | null
  game_item_name: string | null
  game_item_image: string | null
  variant_id: string | null
  variant_display_name: string | null
  listing_id: string | null
  listing_title: string | null
  listing_photo: string | null
  quantity_total: number
  location_id: string | null
  location_name: string | null
  listed: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

interface InventoryResponse {
  lots: InventoryLotDetail[]
  total: number
  page: number
  page_size: number
}

interface LinkToListingRequest {
  listing_id: string
}

@Route("inventory")
@Tags("Inventory V2")
@Security("loggedin")
export class InventoryV2Controller extends BaseController {
  constructor(@Request() request?: ExpressRequest) {
    super(request)
  }

  /**
   * List all inventory lots for the current user
   * @summary List my inventory lots
   */
  @Get()
  public async getInventory(
    @Request() request: ExpressRequest,
    @Query() game_item_id?: string,
    @Query() listing_id?: string,
    @Query() listed?: boolean,
    @Query() page?: number,
    @Query() page_size?: number,
  ): Promise<InventoryResponse> {
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const knex = getKnex()
    const { page: p, page_size: ps } = clampPagination(page, page_size, { defaultPageSize: 50, maxPageSize: 100 })

    let query = knex("listing_item_lots as lil")
      .where("lil.owner_id", userId)

    // The user's lots in an org's listing are that org's stock: an API token
    // sees them only for orgs it was granted (PUT /stock-lots/{id} refuses
    // the others too). Unlisted lots and lots in personal listings stay.
    const orgScope = this.tokenOrgScope()
    if (orgScope !== null) {
      query = query.where((qb) => {
        qb.whereNull("lil.listing_id").orWhereNotExists(
          knex("listings as own_l")
            .join("shops as own_s", "own_s.shop_id", "own_l.shop_id")
            .whereRaw("own_l.listing_id = lil.listing_id")
            .whereNotNull("own_s.owner_contractor_id")
            .whereNotIn("own_s.owner_contractor_id", [...orgScope])
            .select(knex.raw("1")),
        )
      })
    }

    if (game_item_id) query = query.where("lil.game_item_id", game_item_id)
    if (listing_id) query = query.where("lil.listing_id", listing_id)
    if (listed !== undefined) query = query.where("lil.listed", listed)

    const [{ count }] = await query.clone().clearSelect().clearOrder().count("* as count")
    const total = parseInt(String(count), 10)

    const lots = await query
      .leftJoin("game_items as gi", "lil.game_item_id", "gi.id")
      .leftJoin("item_variants as iv", "lil.variant_id", "iv.variant_id")
      .leftJoin("listings as l", "lil.listing_id", "l.listing_id")
      .leftJoin("locations as loc", "lil.location_id", "loc.location_id")
      .leftJoin("listing_photos_v2 as lp", function () {
        this.on("lp.listing_id", "l.listing_id").andOn("lp.display_order", knex.raw("0"))
      })
      .leftJoin("image_resources as ir", "lp.resource_id", "ir.resource_id")
      // NOTE: not typed with InventoryLotRow because the mapper below uses a
      // defensive `created_at?.toISOString?.() || created_at` fallback whose
      // `string | Date` result is incompatible with InventoryLotDetail.
      .select(
        "lil.*",
        "gi.name as game_item_name",
        "gi.image_url as game_item_image",
        "iv.display_name as variant_display_name",
        "l.title as listing_title",
        "loc.name as location_name",
        knex.raw("COALESCE(ir.external_url, CASE WHEN ir.filename IS NOT NULL THEN 'https://cdn.sc-market.space/' || ir.filename END) as listing_photo"),
      )
      .orderBy("lil.created_at", "desc")
      .limit(ps)
      .offset((p - 1) * ps)

    return {
      lots: lots.map((lot: any) => ({
        lot_id: lot.lot_id,
        owner_id: lot.owner_id,
        game_item_id: lot.game_item_id,
        game_item_name: lot.game_item_name,
        game_item_image: lot.game_item_image || null,
        variant_id: lot.variant_id,
        variant_display_name: lot.variant_display_name,
        listing_id: lot.listing_id,
        listing_title: lot.listing_title,
        listing_photo: lot.listing_photo || null,
        quantity_total: lot.quantity_total,
        location_id: lot.location_id,
        location_name: lot.location_name,
        listed: lot.listed,
        notes: lot.notes,
        created_at: lot.created_at?.toISOString?.() || lot.created_at,
        updated_at: lot.updated_at?.toISOString?.() || lot.updated_at,
      })),
      total,
      page: p,
      page_size: ps,
    }
  }

  /**
   * Create an unlisted inventory lot (personal inventory)
   * @summary Create inventory lot
   */
  @Post()
  public async createInventoryLot(
    @Body() requestBody: CreateInventoryLotRequest,
    @Request() request: ExpressRequest,
  ): Promise<{ lot: InventoryLotDetail }> {
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const knex = getKnex()

    if (!requestBody.quantity || requestBody.quantity < 0) {
      throw this.throwValidationError("Invalid quantity", [
        { field: "quantity", message: "Quantity must be >= 0" },
      ])
    }

    // Resolve variant_id — required by DB constraint. Auto-create default if not provided.
    let variantId = requestBody.variant_id
    if (!variantId && requestBody.game_item_id) {
      // Get or create a default variant (empty attributes = generic/unspecified)
      variantId = await getOrCreateVariant(requestBody.game_item_id, {})
    }
    if (!variantId) {
      throw this.throwValidationError("variant_id is required when game_item_id is not provided", [
        { field: "variant_id", message: "Provide a variant_id or a game_item_id to auto-create one" },
      ])
    }

    const [lot] = await knex("listing_item_lots").insert({
      owner_id: userId,
      game_item_id: requestBody.game_item_id || null,
      variant_id: variantId,
      listing_id: null,
      item_id: null,
      quantity_total: requestBody.quantity,
      location_id: requestBody.location_id || null,
      listed: false,
      notes: requestBody.notes || null,
    }).returning("*")

    auditService.log({ entity_type: "inventory_lot", entity_id: lot.lot_id, action: "created", actor_id: userId })

    // Fetch enriched detail
    const detail = await this.fetchLotDetail(knex, lot.lot_id)
    return { lot: detail }
  }

  /**
   * Link a lot to a listing (makes it available for sale)
   * @summary List an inventory lot on a listing
   */
  @Post("{lotId}/list")
  public async linkToListing(
    @Path() lotId: string,
    @Body() requestBody: LinkToListingRequest,
    @Request() request: ExpressRequest,
  ): Promise<{ lot: InventoryLotDetail }> {
    this.requireUuid(lotId, "Inventory lot")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const knex = getKnex()

    const lot = await knex("listing_item_lots").where({ lot_id: lotId, owner_id: userId }).first()
    if (!lot) throw this.throwNotFound("Inventory lot", lotId)

    const listing = await knex("listings").where({ listing_id: requestBody.listing_id }).first()
    if (!listing) throw this.throwNotFound("Listing", requestBody.listing_id)
    const { canModifyListingStock } = await import("../util/listing-permissions.js")
    if (!(await canModifyListingStock({ shop_id: listing.shop_id }, userId))) {
      throw this.throwForbidden("You don't own this listing")
    }
    if (isListingLocked(listing.status)) {
      throw this.throwValidationError(`Cannot list stock on a ${listing.status} listing`, [
        { field: "listing_id", message: lockedListingMessage(listing.status) },
      ])
    }

    // Get the listing_item to set item_id
    const listingItem = await knex("listing_items").where({ listing_id: requestBody.listing_id }).first()

    await knex("listing_item_lots").where({ lot_id: lotId }).update({
      listing_id: requestBody.listing_id,
      item_id: listingItem?.item_id || null,
      game_item_id: listingItem?.game_item_id || lot.game_item_id,
      listed: true,
      updated_at: new Date(),
    })

    auditService.log({ entity_type: "inventory_lot", entity_id: lotId, action: "linked", actor_id: userId, details: { listing_id: requestBody.listing_id } })

    const detail = await this.fetchLotDetail(knex, lotId)
    return { lot: detail }
  }

  /**
   * Unlink a lot from its listing (returns to personal inventory)
   * @summary Unlist an inventory lot
   */
  @Post("{lotId}/unlist")
  public async unlinkFromListing(
    @Path() lotId: string,
    @Request() request: ExpressRequest,
  ): Promise<{ lot: InventoryLotDetail }> {
    this.requireUuid(lotId, "Inventory lot")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const knex = getKnex()

    const lot = await knex("listing_item_lots").where({ lot_id: lotId, owner_id: userId }).first()
    if (!lot) throw this.throwNotFound("Inventory lot", lotId)
    await this.assertMayPullFromListing(knex, lot, userId)
    // Units held for open orders must stay on the listing they were sold from.
    if ((await activeAllocatedByLot(knex, [lotId])).get(lotId)) {
      throw this.throwValidationError("Cannot unlist a lot allocated to pending orders", [
        { field: "lot_id", message: "Lot has pending order allocations" },
      ])
    }

    await knex("listing_item_lots").where({ lot_id: lotId }).update({
      listing_id: null,
      item_id: null,
      listed: false,
      updated_at: new Date(),
    })

    auditService.log({ entity_type: "inventory_lot", entity_id: lotId, action: "unlinked", actor_id: userId })

    const detail = await this.fetchLotDetail(knex, lotId)
    return { lot: detail }
  }

  /**
   * Delete an inventory lot
   * @summary Delete inventory lot
   */
  @Delete("{lotId}")
  public async deleteInventoryLot(
    @Path() lotId: string,
    @Request() request: ExpressRequest,
  ): Promise<void> {
    this.requireUuid(lotId, "Inventory lot")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const knex = getKnex()

    const lot = await knex("listing_item_lots").where({ lot_id: lotId, owner_id: userId }).first()
    if (!lot) throw this.throwNotFound("Inventory lot", lotId)
    await this.assertMayPullFromListing(knex, lot, userId)
    // Units held for open orders would have nowhere to go back to.
    if ((await activeAllocatedByLot(knex, [lotId])).get(lotId)) {
      throw this.throwValidationError("Cannot delete lot allocated to pending orders", [
        { field: "lot_id", message: "Lot has pending order allocations" },
      ])
    }

    await knex("listing_item_lots").where({ lot_id: lotId }).delete()
    auditService.log({ entity_type: "inventory_lot", entity_id: lotId, action: "deleted", actor_id: userId })
  }

  /**
   * A lot listed on a listing is part of that shop's stock: taking it off
   * (unlist, delete) also needs stock rights on the listing's shop, so a
   * member who left or was removed from the org can't pull their lots out of
   * the org's live listing.
   */
  private async assertMayPullFromListing(
    knex: ReturnType<typeof getKnex>,
    lot: { listing_id: string | null },
    userId: string,
  ): Promise<void> {
    if (!lot.listing_id) return
    const listing = await knex("listings").where({ listing_id: lot.listing_id }).first("shop_id")
    if (!listing) return
    const { canModifyListingStock } = await import("../util/listing-permissions.js")
    if (!(await canModifyListingStock({ shop_id: listing.shop_id }, userId))) {
      throw this.throwForbidden(
        "This stock is listed on a shop you can no longer manage. Ask the shop's managers to unlist it.",
      )
    }
  }

  private async fetchLotDetail(knex: ReturnType<typeof getKnex>, lotId: string): Promise<InventoryLotDetail> {
    const lot = await knex("listing_item_lots as lil")
      .leftJoin("game_items as gi", "lil.game_item_id", "gi.id")
      .leftJoin("item_variants as iv", "lil.variant_id", "iv.variant_id")
      .leftJoin("listings as l", "lil.listing_id", "l.listing_id")
      .leftJoin("locations as loc", "lil.location_id", "loc.location_id")
      .leftJoin("listing_photos_v2 as lp", function () {
        this.on("lp.listing_id", "l.listing_id").andOn("lp.display_order", knex.raw("0"))
      })
      .leftJoin("image_resources as ir", "lp.resource_id", "ir.resource_id")
      .where("lil.lot_id", lotId)
      .select(
        "lil.*",
        "gi.name as game_item_name",
        "gi.image_url as game_item_image",
        "iv.display_name as variant_display_name",
        "l.title as listing_title",
        "loc.name as location_name",
        knex.raw("COALESCE(ir.external_url, CASE WHEN ir.filename IS NOT NULL THEN 'https://cdn.sc-market.space/' || ir.filename END) as listing_photo"),
      )
      .first()

    return {
      lot_id: lot.lot_id,
      owner_id: lot.owner_id,
      game_item_id: lot.game_item_id,
      game_item_name: lot.game_item_name,
      game_item_image: lot.game_item_image || null,
      variant_id: lot.variant_id,
      variant_display_name: lot.variant_display_name,
      listing_id: lot.listing_id,
      listing_title: lot.listing_title,
      listing_photo: lot.listing_photo || null,
      quantity_total: lot.quantity_total,
      location_id: lot.location_id,
      location_name: lot.location_name,
      listed: lot.listed,
      notes: lot.notes,
      created_at: lot.created_at?.toISOString?.() || lot.created_at,
      updated_at: lot.updated_at?.toISOString?.() || lot.updated_at,
    }
  }
}
