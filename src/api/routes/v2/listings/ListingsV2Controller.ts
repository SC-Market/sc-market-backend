/**
 * Listings V2 Controller
 *
 * TSOA controller for listing management in the V2 market system.
 * Handles listing creation, search, detail retrieval, updates, and seller dashboard.
 *
 * Requirements: 14.1-14.12, 15.1-15.12, 16.1-16.12, 17.1-17.12, 18.1-18.12
 */

import { Controller, Delete, Post, Get, Put, Route, Tags, Body, Request, Query, Path, Security } from "tsoa"
import { Request as ExpressRequest } from "express"
import { BaseController } from "../base/BaseController.js"
import { shopSeller } from "../../../../services/shops/shop-seller.js"
import { withTransaction } from "../../../../clients/database/transaction.js"
import { getOrCreateVariant } from "../../../../services/market-v2/variant.service.js"
import { matchGameItemsByName } from "../../../../services/market-v2/game-item-match.service.js"
import { getKnex } from "../../../../clients/database/knex-db.js"
import { canModifyListing } from "../util/listing-permissions.js"
import { is_member } from "../../v1/util/permissions.js"
import {
  canViewShopPrivate,
  getShopById,
} from "../../../../services/shops/shop-permissions.service.js"
import { isUuid } from "../util/short-slug.js"
import { cdn } from "../../../../clients/cdn/cdn.js"
import {
  CreateListingRequest,
  SearchListingsRequest,
  SearchListingsResponse,
  ListingSearchResult,
  UpdateListingRequest,
  GetListingDetailResponse,
  GetMyListingsResponse,
  InventorySummaryResponse,
  UexImportItemResult,
  UexImportResponse,
} from "../types/listings.types.js"
import { uexImportSkipReason } from "../../../../services/uex/uex-import-validation.js"
import { getShopActivity, getOneShopActivity } from "../../../../services/seller-activity/seller-activity.service.js"
import {
  defaultListingRankSql,
  sellerActivityTieBreakSql,
} from "../../../../services/seller-activity/seller-ranking.js"
import { markRenewed, renewalColumns } from "../../../../services/listing-expiry/listing-expiry.service.js"
import { REFRESHABLE_STATUSES, applyListingRefresh, isRenewal } from "../../../../services/market-v2/listing-refresh.service.js"
import { markWipeRelisted } from "../../../../services/listing-wipe/wipe-items.js"
import logger from "../../../../logger/logger.js"
import { auditService } from "../../../../services/audit/audit.service.js"
import { checkWatchlistMatches } from "../../../../services/watchlist/watchlist.service.js"
import { checkBuyOrderMatches } from "../../../../services/buy-order-matching/buy-order-matching.service.js"
import { listingVisibleTo } from "../util/listing-visibility.js"
import {
  hiddenFromRealViewers,
  notTestShop,
} from "../../../../services/test-accounts/isolation.js"
import { resolveItemTypes } from "../util/item-type-filter.js"
import { clampPagination } from "../util/pagination.js"
import { searchQualityValueSql, summarizeSearchItems } from "./search-item-summaries.js"
import { ImageUploadUserError } from "../../../../clients/image-lambda/image-upload-error.js"
import { imageUploadValidationError } from "../images/image-upload-errors.js"
import { isListingLocked, lockedListingMessage } from "../util/listing-locked.js"

/**
 * Response for creating a listing
 */
export interface CreateListingResponse {
  listing_id: string
  shop_id: string
  title: string
  description: string
  status: "active" | "inactive" | "sold" | "expired" | "cancelled"
  created_at: string
  updated_at: string
}

/** Max listings one UEX import confirm may create. */
const UEX_IMPORT_MAX_LISTINGS = 100

@Route("listings")
@Tags("Listings V2")
export class ListingsV2Controller extends BaseController {
  constructor(@Request() request?: ExpressRequest) {
    super(request)
  }

  /**
   * Create a new listing with variants
   *
   * Creates a listing with stock lots that have variant attributes (quality tier, crafted source, etc).
   * Uses database transaction for atomicity. Supports unified pricing (one price for all variants)
   * or per-variant pricing (different prices per quality tier).
   *
   * The variant deduplication logic ensures that variants with identical attributes are reused
   * across listings, preventing duplicate variant records.
   *
   * Requirements:
   * - 14.1: POST /api/v2/listings endpoint
   * - 14.2: Accept title, description, game_item_id
   * - 14.3: Accept pricing_mode and base_price
   * - 14.4: Accept array of lots with variant_attributes
   * - 14.5: Create or reuse variants based on variant_attributes
   * - 14.6: Create stock_lots for each lot
   * - 14.7: Use database transaction for atomicity
   * - 14.8: Validate all inputs before creating listing
   * - 14.9: Return created listing with listing_id
   * - 14.11: Validate seller ownership before creation
   *
   * @summary Create listing
   * @param requestBody Listing creation request with title, description, pricing, and lots
   * @param request Express request for authentication
   * @returns Created listing with listing_id
   */
  @Security("verified")
  @Post()
  public async createListing(
    @Body() requestBody: CreateListingRequest,
    @Request() request: ExpressRequest,
  ): Promise<CreateListingResponse> {
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()

    logger.info("Creating listing", {
      userId,
      title: requestBody.title,
      gameItemId: requestBody.game_item_id,
      pricingMode: requestBody.pricing_mode,
      lotCount: requestBody.lots.length,
    })

    // Validate request (Requirement 14.8)
    this.validateCreateListingRequest(requestBody)

    try {
      // Resolve shop and seller identity — shop_id is required
      if (!requestBody.shop_id) {
        this.throwValidationError("shop_id is required", [
          { field: "shop_id", message: "You must select a shop to list under. Use GET /shops/mine or POST /shops/quick to get one." },
        ])
      }

      const shop = await getKnex()("shops").where("shop_id", requestBody.shop_id).first()
      if (!shop) this.throwNotFound("Shop", requestBody.shop_id)

      const { canManageShop } = await import("../../../../services/shops/shop-permissions.service.js")
      if (!(await canManageShop(shop, userId))) {
        this.throwForbidden("You do not have permission to create listings in this shop")
      }

      const shopId = shop.shop_id
      const { id: sellerId, type: sellerType } = shopSeller(shop)

      // Use database transaction for atomicity (Requirement 14.7)
      const result = await withTransaction(async (trx) => {
        // 1. Create listing record (dual-write: seller_id/seller_type AND shop_id)
        const [listing] = await trx("listings")
          .insert({
            seller_id: sellerId,
            seller_type: sellerType,
            shop_id: shopId,
            title: requestBody.title,
            description: requestBody.description ?? "",
            status: requestBody.status || "active",
            visibility: (sellerType === "contractor" && requestBody.visibility) || "public",
            sale_type: requestBody.sale_type || "fixed",
            listing_type: "single",
            pickup_method: requestBody.pickup_method || null,
            quantity_unit: requestBody.quantity_unit || "unit",
            min_order_quantity: requestBody.min_order_quantity ?? null,
            max_order_quantity: requestBody.max_order_quantity ?? null,
            min_order_value: requestBody.min_order_value ?? null,
            max_order_value: requestBody.max_order_value ?? null,
            created_at: new Date(),
            updated_at: new Date(),
          })
          .returning("*")

        logger.info("Created listing record", {
          listingId: listing.listing_id,
          userId,
        })

        // 2. Create listing_items record
        const [listingItem] = await trx("listing_items")
          .insert({
            listing_id: listing.listing_id,
            // Null for a custom listing (no catalogued game item)
            game_item_id: requestBody.game_item_id ?? null,
            pricing_mode: requestBody.pricing_mode,
            base_price: requestBody.base_price || null,
            bulk_discount_tiers: requestBody.bulk_discount_tiers?.length
              ? JSON.stringify(requestBody.bulk_discount_tiers)
              : null,
            display_order: 0,
            quantity_available: 0, // Will be updated by trigger
            variant_count: 0, // Will be updated by trigger
          })
          .returning("*")

        logger.info("Created listing_items record", {
          itemId: listingItem.item_id,
          listingId: listing.listing_id,
        })

        // 3. Process each lot: get or create variants, create stock lots, create pricing
        for (const lot of requestBody.lots) {
          // Get or create variant using deduplication logic (Requirement 14.5)
          const variantId = await getOrCreateVariant(
            requestBody.game_item_id ?? null,
            lot.variant_attributes,
          )

          logger.info("Got or created variant", {
            variantId,
            attributes: lot.variant_attributes,
          })

          // Create listing_item_lots record (Requirement 14.6)
          await trx("listing_item_lots").insert({
            item_id: listingItem.item_id,
            variant_id: variantId,
            quantity_total: lot.quantity,
            location_id: lot.location_id || null,
            owner_id: userId,
            listed: true,
            game_item_id: listingItem.game_item_id || null,
            listing_id: listing.listing_id,
            created_at: new Date(),
            updated_at: new Date(),
          })

          logger.info("Created listing_item_lots record", {
            itemId: listingItem.item_id,
            variantId,
            quantity: lot.quantity,
          })

          // Create variant_pricing record if per_variant mode
          if (requestBody.pricing_mode === "per_variant") {
            if (!lot.price) {
              throw this.throwValidationError(
                "Price is required for each lot when pricing_mode is per_variant",
                [
                  {
                    field: "lots[].price",
                    message: "Price is required for per_variant pricing mode",
                  },
                ],
              )
            }

            await trx("variant_pricing").insert({
              item_id: listingItem.item_id,
              variant_id: variantId,
              price: lot.price,
              created_at: new Date(),
              updated_at: new Date(),
            })

            logger.info("Created variant_pricing record", {
              itemId: listingItem.item_id,
              variantId,
              price: lot.price,
            })
          }
        }

        // Link photos if provided (resource IDs from two-phase upload)
        let photoDisplayOrder = 0
        if (requestBody.photo_resource_ids && requestBody.photo_resource_ids.length > 0) {
          const photoRows = requestBody.photo_resource_ids.map((resource_id, index) => ({
            listing_id: listing.listing_id,
            resource_id,
            display_order: index,
          }));
          await trx('listing_photos_v2').insert(photoRows);
          photoDisplayOrder = requestBody.photo_resource_ids.length
        }

        // Link external photo URLs (validated against domain allowlist)
        if (requestBody.external_photo_urls && requestBody.external_photo_urls.length > 0) {
          for (const url of requestBody.external_photo_urls) {
            if (!cdn.verifyExternalResource(url)) {
              throw this.throwValidationError("Invalid photo URL", [
                { field: "external_photo_urls", message: `URL not allowed: ${url}` },
              ])
            }
          }
          const resources = await Promise.all(
            requestBody.external_photo_urls.map((url, i) =>
              cdn.createExternalResource(url, `${listing.listing_id}_photo_ext_${i}`)
            )
          )
          const extPhotoRows = resources.map((r, i) => ({
            listing_id: listing.listing_id,
            resource_id: r.resource_id,
            display_order: photoDisplayOrder + i,
          }))
          await trx('listing_photos_v2').insert(extPhotoRows)
        }

        // Create auction details if sale_type is 'auction'
        if (requestBody.sale_type === "auction" && requestBody.auction_details) {
          await trx("auction_details_v2").insert({
            listing_id: listing.listing_id,
            end_time: new Date(requestBody.auction_details.end_time),
            min_bid_increment: requestBody.auction_details.min_bid_increment,
            buyout_price: requestBody.auction_details.buyout_price || null,
            reserve_price: requestBody.auction_details.reserve_price || null,
            status: "active",
          })
        }

        // Return listing data (Requirement 14.9)
        return {
          listing_id: listing.listing_id,
          shop_id: listing.shop_id,
          title: listing.title,
          description: listing.description,
          status: listing.status,
          created_at: listing.created_at.toISOString(),
          updated_at: listing.updated_at.toISOString(),
        }
      })

      logger.info("Listing created successfully", {
        listingId: result.listing_id,
        userId,
      })

      // TODO: Log listing creation to audit trail (Requirement 14.12)
      auditService.log({ entity_type: "listing", entity_id: result.listing_id, action: "created", actor_id: userId, details: { title: requestBody.title } })

      // Check watchlist matches for the new listing (fire-and-forget)
      void checkWatchlistMatches(result.listing_id)

      // Check buy order matches (fire-and-forget). Buy orders are for a game
      // item, so a custom listing has none to match.
      if (requestBody.game_item_id) checkBuyOrderMatches({
        listing_id: result.listing_id,
        game_item_id: requestBody.game_item_id,
        shop_id: shopId,
        price: requestBody.base_price || requestBody.lots?.[0]?.price || 0,
        quality_tier: requestBody.lots?.[0]?.variant_attributes?.quality_tier,
        quality_value: requestBody.lots?.[0]?.variant_attributes?.quality_value,
        title: requestBody.title,
      }).catch(() => {})

      return result
    } catch (error) {
      logger.error("Failed to create listing", {
        userId,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Validates the create listing request
   * Requirement 14.8: Validate all inputs before creating listing
   */
  private validateCreateListingRequest(request: CreateListingRequest): void {
    const errors: Array<{ field: string; message: string }> = []

    // Validate title
    if (!request.title || request.title.trim().length === 0) {
      errors.push({ field: "title", message: "Title is required" })
    } else if (request.title.length > 500) {
      errors.push({
        field: "title",
        message: "Title must be 500 characters or less",
      })
    }

    // Validate pricing_mode
    if (!request.pricing_mode) {
      errors.push({ field: "pricing_mode", message: "Pricing mode is required" })
    } else if (
      request.pricing_mode !== "unified" &&
      request.pricing_mode !== "per_variant"
    ) {
      errors.push({
        field: "pricing_mode",
        message: "Pricing mode must be 'unified' or 'per_variant'",
      })
    }

    // Validate base_price for unified pricing
    if (request.pricing_mode === "unified") {
      if (request.base_price === undefined || request.base_price === null) {
        errors.push({
          field: "base_price",
          message: "Base price is required when pricing_mode is 'unified'",
        })
      } else if (request.base_price <= 0) {
        errors.push({
          field: "base_price",
          message: "Base price must be greater than 0",
        })
      }
    }

    // Validate lots
    if (!request.lots || request.lots.length === 0) {
      errors.push({
        field: "lots",
        message: "At least one lot is required",
      })
    } else {
      request.lots.forEach((lot, index) => {
        // Validate quantity
        if (!lot.quantity || lot.quantity <= 0) {
          errors.push({
            field: `lots[${index}].quantity`,
            message: "Quantity must be greater than 0",
          })
        }

        // Validate variant_attributes
        if (!lot.variant_attributes) {
          errors.push({
            field: `lots[${index}].variant_attributes`,
            message: "Variant attributes are required",
          })
        } else {
          // Validate quality_tier if present
          if (lot.variant_attributes.quality_tier !== undefined) {
            if (
              lot.variant_attributes.quality_tier < 1 ||
              lot.variant_attributes.quality_tier > 5
            ) {
              errors.push({
                field: `lots[${index}].variant_attributes.quality_tier`,
                message: "Quality tier must be between 1 and 5",
              })
            }
          }

          // Validate quality_value if present
          if (lot.variant_attributes.quality_value !== undefined) {
            if (
              lot.variant_attributes.quality_value < 0 ||
              lot.variant_attributes.quality_value > 1000
            ) {
              errors.push({
                field: `lots[${index}].variant_attributes.quality_value`,
                message: "Quality value must be between 0 and 1000",
              })
            }
          }

          // Validate crafted_source if present
          if (lot.variant_attributes.crafted_source !== undefined) {
            const validSources = ["crafted", "store", "looted", "unknown", "duped"]
            if (!validSources.includes(lot.variant_attributes.crafted_source)) {
              errors.push({
                field: `lots[${index}].variant_attributes.crafted_source`,
                message: `Crafted source must be one of: ${validSources.join(", ")}`,
              })
            }
          }

          // Validate blueprint_tier if present
          if (lot.variant_attributes.blueprint_tier !== undefined) {
            if (
              lot.variant_attributes.blueprint_tier < 1 ||
              lot.variant_attributes.blueprint_tier > 5
            ) {
              errors.push({
                field: `lots[${index}].variant_attributes.blueprint_tier`,
                message: "Blueprint tier must be between 1 and 5",
              })
            }
          }
        }

        // Validate price for per_variant pricing
        if (request.pricing_mode === "per_variant") {
          if (lot.price === undefined || lot.price === null) {
            errors.push({
              field: `lots[${index}].price`,
              message: "Price is required for each lot when pricing_mode is 'per_variant'",
            })
          } else if (lot.price <= 0) {
            errors.push({
              field: `lots[${index}].price`,
              message: "Price must be greater than 0",
            })
          }
        }
      })
    }

    // Validate auction details
    if (request.sale_type === "auction") {
      if (!request.auction_details) {
        errors.push({ field: "auction_details", message: "Auction details required when sale_type is 'auction'" })
      } else {
        if (!request.auction_details.end_time) {
          errors.push({ field: "auction_details.end_time", message: "End time is required" })
        } else if (new Date(request.auction_details.end_time) <= new Date()) {
          errors.push({ field: "auction_details.end_time", message: "End time must be in the future" })
        }
        if (!request.auction_details.min_bid_increment || request.auction_details.min_bid_increment < 1) {
          errors.push({ field: "auction_details.min_bid_increment", message: "Minimum bid increment must be >= 1" })
        }
      }
    }

    if (errors.length > 0) {
      this.throwValidationError("Validation failed", errors)
    }
  }

  /**
   * Search listings with filters
   *
   * Searches active listings using full-text search, quality tier filters, price filters,
   * and game item filters. Uses the listing_search view for optimized query performance.
   *
   * Requirements:
   * - 15.1: GET /api/v2/listings/search endpoint
   * - 15.2: Accept text query parameter for full-text search
   * - 15.3: Accept game_item_id parameter for item filtering
   * - 15.4: Accept quality_tier_min and quality_tier_max parameters
   * - 15.5: Accept price_min and price_max parameters
   * - 15.6: Accept page and page_size parameters for pagination
   * - 15.7: Return listings with price_min, price_max, quality_tier_min, quality_tier_max
   * - 15.8: Return total count for pagination
   * - 15.9: Support sorting by created_at, price, quality, seller_rating
   * - 15.10: Include seller information in results
   * - 15.11: Include variant_count in results
   * - 15.12: Execute queries within 50ms performance target
   *
   * @summary Search listings
   * @param text Full-text search query
   * @param game_item_id Filter by specific game item UUID
   * @param quality_tier_min Minimum quality tier (1-5)
   * @param quality_tier_max Maximum quality tier (1-5)
   * @param price_min Minimum price filter
   * @param price_max Maximum price filter
   * @param page Page number for pagination (default: 1)
   * @param page_size Number of results per page (default: 20, max: 100)
   * @param sort_by Sort field. Without sort_by and sort_order: newest first, with listings of sellers inactive for 30+ days ranked lower (never hidden). Explicit sorts are kept as chosen; seller activity only breaks ties.
   * @param status Only 'active' is served (the default); other statuses return no results, except to site admins
   * @param sort_order Sort order (default: desc)
   * @param org Only listings of the shops this org (spectrum ID) owns: an org's storefront, its embeds and its white-label market
   * @param include_unlisted Site admins only: also list unlisted (link-only) listings (the admin Market page, the admin "Show unlisted" toggle on shop pages). Ignored for everyone else.
   * @returns Search results with pagination metadata
   */
  @Get("search")
  public async searchListings(
    @Query() text?: string,
    @Query() game_item_id?: string,
    @Query() quality_tier_min?: number,
    @Query() quality_tier_max?: number,
    @Query() quality_value_min?: number,
    @Query() quality_value_max?: number,
    @Query() price_min?: number,
    @Query() price_max?: number,
    @Query() page?: number,
    @Query() page_size?: number,
    @Query() item_type?: string,
    @Query() quantity_min?: number,
    @Query() status?: 'active' | 'inactive' | 'sold' | 'expired' | 'cancelled',
    @Query() sort_by?: "created_at" | "updated_at" | "price" | "quality" | "shop_rating" | "quantity",
    @Query() sort_order?: "asc" | "desc",
    @Query() language_codes?: string,
    @Query() listing_type?: 'single' | 'bundle' | 'bulk',
    @Query() shop_slug?: string,
    @Query() pickup_method?: 'delivery' | 'pickup' | 'any',
    @Query() in_stock?: boolean,
    @Query() has_photos?: boolean,
    @Query() bulk_discount?: boolean,
    @Query() include_unlisted?: boolean,
    @Request() request?: ExpressRequest,
    // After `request`: callers (and tests) pass the arguments positionally.
    @Query() org?: string,
  ): Promise<SearchListingsResponse> {
    if (request) this.request = request
    const db = getKnex()
    // Unlisted listings are link-only: never in a search result, except for a
    // site admin who asks (isSiteAdmin is never true for a test account).
    const includeUnlisted = include_unlisted === true && this.isAdmin()
    if (includeUnlisted) this.setHeader("Cache-Control", "private, no-store")

    // Validate and set defaults
    const { page: validatedPage, page_size: validatedPageSize } = clampPagination(page, page_size, { defaultPageSize: 20, maxPageSize: 100 })
    const validatedSortBy = sort_by || "created_at"
    const validatedSortOrder = sort_order || "desc"

    // Validate quality tier range
    if (quality_tier_min !== undefined && (quality_tier_min < 1 || quality_tier_min > 5)) {
      this.throwValidationError("Invalid quality_tier_min", [
        { field: "quality_tier_min", message: "Quality tier must be between 1 and 5" },
      ])
    }

    if (quality_tier_max !== undefined && (quality_tier_max < 1 || quality_tier_max > 5)) {
      this.throwValidationError("Invalid quality_tier_max", [
        { field: "quality_tier_max", message: "Quality tier must be between 1 and 5" },
      ])
    }

    if (
      quality_tier_min !== undefined &&
      quality_tier_max !== undefined &&
      quality_tier_min > quality_tier_max
    ) {
      this.throwValidationError("Invalid quality tier range", [
        {
          field: "quality_tier_min",
          message: "quality_tier_min must be less than or equal to quality_tier_max",
        },
      ])
    }

    // Validate price range
    if (price_min !== undefined && price_min < 0) {
      this.throwValidationError("Invalid price_min", [
        { field: "price_min", message: "Price must be non-negative" },
      ])
    }

    if (price_max !== undefined && price_max < 0) {
      this.throwValidationError("Invalid price_max", [
        { field: "price_max", message: "Price must be non-negative" },
      ])
    }

    if (
      price_min !== undefined &&
      price_max !== undefined &&
      price_min > price_max
    ) {
      this.throwValidationError("Invalid price range", [
        {
          field: "price_min",
          message: "price_min must be less than or equal to price_max",
        },
      ])
    }

    logger.info("Searching listings", {
      text,
      game_item_id,
      quality_tier_min,
      quality_tier_max,
      price_min,
      price_max,
      page: validatedPage,
      page_size: validatedPageSize,
      sort_by: validatedSortBy,
      sort_order: validatedSortOrder,
    })

    try {
      // Build query using listing_search view — shop data comes from the view's INNER JOIN on shops
      let query = db("listing_search as ls")
        .select(
          "ls.listing_id",
          "ls.title",
          "ls.created_at",
          "ls.quantity_available",
          "ls.variant_count",
          "ls.price_min",
          "ls.price_max",
          "ls.quality_tier_min",
          "ls.quality_tier_max",
          db.raw(searchQualityValueSql("MIN", "quality_value_min")),
          db.raw(searchQualityValueSql("MAX", "quality_value_max")),
          "ls.shop_id",
          "ls.shop_name",
          "ls.shop_slug",
          "ls.shop_logo",
          "ls.shop_languages",
          db.raw(`(SELECT COALESCE(AVG(sr.rating)::numeric(3,2), 0) FROM shop_ratings sr WHERE sr.shop_id = ls.shop_id) AS shop_rating`),
          db.raw(`(SELECT COUNT(*)::integer FROM shop_ratings sr WHERE sr.shop_id = ls.shop_id) AS shop_rating_count`),
          db.raw(`(SELECT COALESCE(sh.badge_ids, '{}') FROM shops sh WHERE sh.shop_id = ls.shop_id) AS shop_badge_ids`),
          "ls.updated_at",
          "ls.game_item_id",
          "ls.game_item_name",
          "ls.game_item_type",
          "ls.photo",
          "ls.pickup_method",
          "ls.quantity_unit",
          "ls.visibility",
          "ls.has_bulk_discount",
        )

      // Apply full-text search filter (Requirement 15.2)
      if (text && text.trim().length > 0) {
        query = query.whereRaw(
          "ls.search_vector @@ plainto_tsquery('english', ?)",
          [text.trim()],
        )
      }

      // Apply game item filter (Requirement 15.3)
      if (game_item_id) {
        query = query.where("ls.game_item_id", game_item_id)
      }

      // Apply quality tier filters (Requirement 15.4)
      if (quality_tier_min !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.quality_tier_max").orWhere(
            "ls.quality_tier_max",
            ">=",
            quality_tier_min,
          )
        })
      }

      if (quality_tier_max !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.quality_tier_min").orWhere(
            "ls.quality_tier_min",
            "<=",
            quality_tier_max,
          )
        })
      }

      // Apply quality value filters (mirrors the tier logic against the
      // quality_value_min/max columns exposed by the listing_search view)
      if (quality_value_min !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.quality_value_max").orWhere(
            "ls.quality_value_max",
            ">=",
            quality_value_min,
          )
        })
      }

      if (quality_value_max !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.quality_value_min").orWhere(
            "ls.quality_value_min",
            "<=",
            quality_value_max,
          )
        })
      }

      // Apply price filters (Requirement 15.5)
      if (price_min !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.price_max").orWhere("ls.price_max", ">=", price_min)
        })
      }

      if (price_max !== undefined) {
        query = query.where(function () {
          this.whereNull("ls.price_min").orWhere("ls.price_min", "<=", price_max)
        })
      }

      // The public search only ever serves active listings. Inactive, sold,
      // expired and archived listings are not public: their owners manage them
      // through GET /listings/mine, and site admins read them here (the admin
      // Market page's status tabs). For anyone else a non-active status
      // matches nothing.
      if (status && status !== 'active' && this.isAdmin()) {
        query = query.where('ls.status', status);
      } else {
        if (status && status !== 'active') {
          query = query.whereRaw('false')
        }
        query = query.where('ls.status', 'active');
      }

      // Filter by item type.
      //
      // ls.game_item_type is the game item's SUBCATEGORY (e.g. "Shield",
      // "Helmet", "Ranged Weapon") — it never holds a broad category name. The
      // market sidebar shortcuts (Weapons / Armor / Components) pass a broad
      // CATEGORY value ("weapon" / "armor" / "component"), so an exact match on
      // game_item_type always returned zero rows for those tabs. Resolve a broad
      // category to its member subcategories (via game_item_categories) and
      // match any of them; if the value isn't a category, fall back to an exact
      // subcategory match so the item-type dropdown / unified search (which send
      // subcategory values directly) keep working unchanged.
      if (item_type) {
        const subcategories: string[] = await db("game_item_categories")
          .whereRaw("LOWER(category) = LOWER(?) OR LOWER(category) LIKE LOWER(?)", [
            item_type,
            `%${item_type}%`,
          ])
          .pluck("subcategory");

        if (subcategories.length > 0) {
          query = query.whereIn("ls.game_item_type", subcategories);
        } else {
          // Case-insensitive subcategory match ("helmet" == "Helmet"), resolved
          // to the stored spellings so this stays a plain IN on game_items.type.
          query = query.whereIn("ls.game_item_type", await resolveItemTypes(db, item_type));
        }
      }

      // Filter by minimum quantity
      if (quantity_min !== undefined && quantity_min > 0) {
        query = query.where('ls.quantity_available', '>=', quantity_min);
      }

      // Filter by language codes (shop supports ANY of the requested languages)
      if (language_codes) {
        const langs = language_codes.split(',').map(l => l.trim()).filter(Boolean);
        if (langs.length > 0) {
          query = query.whereRaw(
            `ls.shop_languages && ARRAY[${langs.map(() => '?').join(',')}]::text[]`,
            langs
          );
        }
      }

      // Filter by listing type
      if (listing_type) {
        query = query.where('ls.listing_type', listing_type);
      }

      // Filter by shop
      if (shop_slug) {
        query = query.where('ls.shop_slug', shop_slug)
      }

      // Filter by owning org (every shop of the org)
      if (org) {
        query = query.whereIn(
          'ls.shop_owner_contractor_id',
          db('contractors').select('contractor_id').where('spectrum_id', org),
        )
      }

      // Filter by pickup method (only when set and not 'any')
      if (pickup_method && pickup_method !== 'any') {
        query = query.where('ls.pickup_method', pickup_method)
      }

      // Tag filters (UnifiedSearchBar chips): In Stock / Has Photos / Bulk Discount
      if (in_stock) {
        query = query.where('ls.quantity_available', '>', 0)
      }

      if (has_photos) {
        query = query.whereNotNull('ls.photo')
      }

      if (bulk_discount) {
        query = query.where('ls.has_bulk_discount', true)
      }

      // Filter by visibility: public listings, plus private ones of orgs the
      // viewer belongs to; never unlisted (link-only) listings, except for a
      // site admin with include_unlisted. Shared with the shop listing counts
      // so they always match this grid.
      query = query.where(
        listingVisibleTo(
          db,
          this.tryGetUserId(),
          this.tokenOrgScope(),
          {
            visibility: "ls.visibility",
            ownerContractorId: "ls.shop_owner_contractor_id",
            shopId: "ls.shop_id",
          },
          { includeUnlisted },
        ),
      )

      // Every filter is applied: the item summaries below read the same set,
      // without the ordering and paging.
      const filtered = query.clone()

      // Get total count for pagination (Requirement 15.8)
      const countQuery = query.clone().clearSelect().clearOrder().count("* as count")
      const [{ count: totalCount }] = await countQuery
      const total = parseInt(String(totalCount), 10)

      // Apply sorting (Requirement 15.9). Without sort_by (and sort_order):
      // the default order, newest first with inactive sellers' listings
      // ranked lower (services/seller-activity/seller-ranking.ts). An
      // explicit sort is kept as chosen; seller activity only breaks its
      // ties, then listing_id makes the order stable.
      if (!sort_by && !sort_order) {
        query = query.orderByRaw(defaultListingRankSql("ls.created_at", "ls.shop_id"))
      } else {
        switch (validatedSortBy) {
          case "price":
            query = query.orderBy("ls.price_min", validatedSortOrder)
            break
          case "quality":
            query = query.orderBy("ls.quality_tier_max", validatedSortOrder)
            break
          case "shop_rating": {
            const ratingDir = validatedSortOrder === "asc" ? "ASC" : "DESC"
            query = query.orderByRaw(
              `(SELECT COALESCE(AVG(sr.rating)::numeric(3,2), 0) FROM shop_ratings sr WHERE sr.shop_id = ls.shop_id) ${ratingDir}`,
            )
            break
          }
          case "updated_at":
            query = query.orderBy("ls.updated_at", validatedSortOrder)
            break
          case "quantity":
            query = query.orderBy("ls.quantity_available", validatedSortOrder)
            break
          case "created_at":
          default:
            query = query.orderBy("ls.created_at", validatedSortOrder)
            break
        }
        query = query.orderByRaw(sellerActivityTieBreakSql("ls.shop_id"))
      }
      query = query.orderBy("ls.listing_id", "asc")

      // Apply pagination (Requirement 15.6)
      const offset = (validatedPage - 1) * validatedPageSize
      query = query.limit(validatedPageSize).offset(offset)

      // Execute query
      const results = await query

      // Transform results to response type
      const listings: ListingSearchResult[] = results.map((row: any) => ({
        listing_id: row.listing_id,
        title: row.title,
        shop_id: row.shop_id,
        shop_name: row.shop_name,
        shop_slug: row.shop_slug,
        shop_logo: row.shop_logo || undefined,
        shop_rating: parseFloat(row.shop_rating) || 0,
        shop_rating_count: row.shop_rating_count || 0,
        shop_badge_ids: row.shop_badge_ids || [],
        shop_languages: row.shop_languages || ['en'],
        price_min: parseInt(row.price_min, 10) || 0,
        price_max: parseInt(row.price_max, 10) || 0,
        quantity_available: row.quantity_available || 0,
        quality_tier_min: row.quality_tier_min || undefined,
        quality_tier_max: row.quality_tier_max || undefined,
        quality_value_min: row.quality_value_min != null ? parseInt(row.quality_value_min) : undefined,
        quality_value_max: row.quality_value_max != null ? parseInt(row.quality_value_max) : undefined,
        variant_count: row.variant_count || 0,
        created_at: row.created_at.toISOString(),
        updated_at: row.updated_at?.toISOString() || row.created_at.toISOString(),
        game_item_id: row.game_item_id,
        game_item_name: row.game_item_name || '',
        game_item_type: row.game_item_type || '',
        photo: row.photo || undefined,
        pickup_method: row.pickup_method || null,
        quantity_unit: row.quantity_unit || "unit",
        visibility: row.visibility || "public",
        has_bulk_discount: row.has_bulk_discount === true,
      }))

      // Grouped market cards count sellers, prices and stock over every
      // matching listing of an item, not only the ones on this page.
      const pageItemIds = [
        ...new Set(listings.map((l) => l.game_item_id).filter(Boolean)),
      ]
      const item_summaries = pageItemIds.length
        ? summarizeSearchItems(
            await filtered
              .clearSelect()
              .whereIn("ls.game_item_id", pageItemIds)
              .select(
                "ls.game_item_id",
                "ls.listing_id",
                "ls.shop_id",
                "ls.price_min",
                "ls.price_max",
                "ls.quantity_available",
                "ls.quality_tier_min",
                "ls.quality_tier_max",
                db.raw(searchQualityValueSql("MIN", "quality_value_min")),
                db.raw(searchQualityValueSql("MAX", "quality_value_max")),
                "ls.has_bulk_discount",
              ),
          )
        : []

      // Seller activity for the shops on this page (one lookup).
      const activity = await getShopActivity(listings.map((l) => l.shop_id), db)
      for (const l of listings) l.shop_activity = activity.get(l.shop_id)

      logger.info("Search completed", {
        total,
        returned: listings.length,
        page: validatedPage,
        page_size: validatedPageSize,
      })

      return {
        listings,
        total,
        page: validatedPage,
        page_size: validatedPageSize,
        item_summaries,
      }
    } catch (error) {
      logger.error("Failed to search listings", {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Get my listings with variant information
   *
   * Retrieves all listings owned by the authenticated user with variant breakdown,
   * quantity information, and price ranges. Supports filtering by status, pagination,
   * and sorting. Uses the listing_search view for optimized query performance.
   *
   * Requirements:
   * - 18.1: GET /api/v2/listings/mine endpoint
   * - 18.2: Return listings owned by current user
   * - 18.3: Include variant breakdown for each listing
   * - 18.4: Include quantity_available per variant
   * - 18.5: Support filtering by status (active, sold, expired, cancelled)
   * - 18.6: Support pagination with page and page_size parameters
   * - 18.7: Support sorting by created_at, updated_at, price, quantity
   * - 18.8: Include total count for pagination UI
   * - 18.9: Include price range (min to max) for each listing
   * - 18.10: Include quality tier range for each listing
   * - 18.11: Include variant count for each listing
   * - 18.12: Execute queries within 50ms performance target
   *
   * @summary Get my listings
   * @param status Filter by listing status
   * @param page Page number for pagination (default: 1)
   * @param page_size Number of results per page (default: 20, max: 100)
   * @param sort_by Sort field (default: created_at)
   * @param sort_order Sort order (default: desc)
   * @param request Express request for authentication
   * @param updated_since Only listings updated at or after this time
   * @returns User's listings with pagination metadata
   */
  @Security("loggedin")
  @Get("mine")
  public async getMyListings(
    @Query() status?: "active" | "inactive" | "sold" | "expired" | "cancelled",
    @Query() page?: number,
    @Query() page_size?: number,
    @Query() sort_by?: "created_at" | "updated_at" | "price" | "quantity",
    @Query() sort_order?: "asc" | "desc",
    @Query() spectrum_id?: string,
    @Query() shop_id?: string,
    @Request() request?: ExpressRequest,
    @Query() updated_since?: Date,
  ): Promise<GetMyListingsResponse> {
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()

    const db = getKnex()

    // Validate and set defaults (Requirement 18.6)
    const { page: validatedPage, page_size: validatedPageSize } = clampPagination(page, page_size, { defaultPageSize: 20, maxPageSize: 100 })
    const validatedSortBy = sort_by || "created_at"
    const validatedSortOrder = sort_order || "desc"

    // Validate status if provided (Requirement 18.5)
    if (status && !["active", "inactive", "sold", "expired", "cancelled"].includes(status)) {
      this.throwValidationError("Invalid status", [
        {
          field: "status",
          message: "Status must be one of: active, sold, expired, cancelled",
        },
      ])
    }

    // shop_id / spectrum_id scope the list to someone else's shops, which
    // includes private and unlisted listings: only the shop's managers or
    // the org's members may read them.
    if (!this.isAdmin()) {
      if (shop_id) {
        const shop = await getShopById(shop_id)
        if (!shop || !(await canViewShopPrivate(shop, userId))) {
          this.throwForbidden("You cannot view this shop's listings")
        }
      } else if (spectrum_id) {
        const org = await db("contractors").where({ spectrum_id }).first("contractor_id")
        if (org && !(await is_member(org.contractor_id, userId))) {
          this.throwForbidden("You are not a member of this organization")
        }
      }
    }

    logger.info("Fetching my listings", {
      userId,
      status,
      page: validatedPage,
      page_size: validatedPageSize,
      sort_by: validatedSortBy,
      sort_order: validatedSortOrder,
    })

    try {
      // Build query using listing_search view for performance (Requirement 18.12)
      let query = db("listing_search as ls")
        .select(
          "ls.listing_id",
          "ls.title",
          "ls.status",
          "ls.created_at",
          "ls.updated_at",
          "ls.quantity_available",
          "ls.variant_count",
          "ls.price_min",
          "ls.price_max",
          "ls.quality_tier_min",
          "ls.quality_tier_max",
          "ls.photo",
          "ls.visibility",
          "l_full.expires_at",
        )
        .leftJoin("listings as l_full", "ls.listing_id", "l_full.listing_id")

      // Filter by specific shop, org's shops, or user's shops
      if (shop_id) {
        query = query.where("ls.shop_id", shop_id)
      } else if (spectrum_id) {
        const contractor = await db("contractors").where({ spectrum_id }).first()
        if (contractor) {
          query = query.whereIn("ls.shop_id", db("shops").where("owner_contractor_id", contractor.contractor_id).select("shop_id"))
        } else {
          query = query.whereRaw("1 = 0")
        }
      } else {
        query = query.whereIn("ls.shop_id", db("shops").where("owner_user_id", userId).select("shop_id"))
      }

      // Apply status filter if provided; exclude cancelled/archived by default
      if (status) {
        query = query.where("ls.status", status)
      } else {
        query = query.where("ls.status", "!=", "cancelled")
      }
      if (updated_since) {
        query = query.where("ls.updated_at", ">=", updated_since)
      }

      // Get total count for pagination (Requirement 18.8)
      const countQuery = query.clone().clearSelect().clearOrder().count("* as count")
      const [{ count: totalCount }] = await countQuery
      const total = parseInt(String(totalCount), 10)

      // Apply sorting (Requirement 18.7)
      switch (validatedSortBy) {
        case "price":
          query = query.orderBy("ls.price_min", validatedSortOrder)
          break
        case "quantity":
          query = query.orderBy("ls.quantity_available", validatedSortOrder)
          break
        case "updated_at":
          query = query.orderBy("ls.updated_at", validatedSortOrder)
          break
        case "created_at":
        default:
          query = query.orderBy("ls.created_at", validatedSortOrder)
          break
      }

      // Apply pagination (Requirement 18.6)
      const offset = (validatedPage - 1) * validatedPageSize
      query = query.limit(validatedPageSize).offset(offset)

      // Execute query
      const results = await query

      // Transform results to match response type (Requirements 18.3, 18.4, 18.9, 18.10, 18.11)
      const listings = results.map((row: any) => ({
        listing_id: row.listing_id,
        title: row.title,
        status: row.status,
        created_at: row.created_at.toISOString(),
        updated_at: row.updated_at.toISOString(),
        variant_count: row.variant_count || 0,
        quantity_available: row.quantity_available || 0,
        price_min: parseInt(row.price_min, 10) || 0,
        price_max: parseInt(row.price_max, 10) || 0,
        quality_tier_min: row.quality_tier_min || undefined,
        quality_tier_max: row.quality_tier_max || undefined,
        photo: row.photo || undefined,
        expires_at: row.expires_at?.toISOString?.() || undefined,
      }))

      logger.info("My listings fetched successfully", {
        userId,
        total,
        returned: listings.length,
        page: validatedPage,
        page_size: validatedPageSize,
      })

      return {
        listings,
        total,
        page: validatedPage,
        page_size: validatedPageSize,
      }
    } catch (error) {
      logger.error("Failed to fetch my listings", {
        userId,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Listed stock of the caller's personal shop, or of an org's shops with
   * `spectrum_id`, summed per game item (the crafting calculator's materials).
   *
   * @summary Get inventory summary
   */
  @Get("inventory-summary")
  @Security("loggedin")
  public async getInventorySummary(
    @Query() spectrum_id?: string,
    @Request() request?: ExpressRequest,
  ): Promise<InventorySummaryResponse> {
    // TSOA builds controllers without the request: set it, or getUserId()
    // finds no user and every call is a 401.
    if (request) this.request = request
    const db = getKnex(); const user_id = this.getUserId()
    let query = db("listing_item_lots as lil").join("listing_items as li", "lil.item_id", "li.item_id")
      .join("listings as l", "li.listing_id", "l.listing_id").join("game_items as gi", "li.game_item_id", "gi.id")
      .leftJoin("item_variants as iv", "lil.variant_id", "iv.variant_id")
      .where("l.status", "active").where("lil.listed", true).where("lil.quantity_total", ">", 0)
    if (spectrum_id) {
      // An org's stock is for its members only (with an API token: only if
      // the token was granted the org; is_member applies that grant).
      const org = await db("contractors").where("spectrum_id", spectrum_id).first("contractor_id")
      if (!org) this.throwNotFound("Contractor", spectrum_id)
      if (!this.isAdmin() && !(await is_member(org.contractor_id, user_id))) {
        this.throwForbidden("You are not a member of this organization")
      }
      query = query.whereIn("l.shop_id", db("shops").where("owner_contractor_id", org.contractor_id).select("shop_id"))
    } else { query = query.whereIn("l.shop_id", db("shops").where("owner_user_id", user_id).select("shop_id")) }
    const rows = await query.groupBy("li.game_item_id", "gi.name", "gi.type", "gi.image_url")
      .select("li.game_item_id", "gi.name as game_item_name", "gi.type as game_item_type", "gi.image_url as game_item_icon",
        db.raw("SUM(lil.quantity_total)::numeric as total_quantity"),
        db.raw("AVG((iv.attributes->>'quality_value')::int) FILTER (WHERE iv.attributes->>'quality_value' IS NOT NULL) as avg_quality_value"),
        db.raw("MAX((iv.attributes->>'quality_value')::int) FILTER (WHERE iv.attributes->>'quality_value' IS NOT NULL) as max_quality_value"))
      .orderBy("gi.name")
    return { materials: rows.map((r: any) => ({ game_item_id: r.game_item_id, game_item_name: r.game_item_name, game_item_type: r.game_item_type || undefined, game_item_icon: r.game_item_icon || undefined, total_quantity: parseFloat(r.total_quantity) || 0, avg_quality_value: r.avg_quality_value ? Math.round(parseFloat(r.avg_quality_value)) : undefined, max_quality_value: r.max_quality_value ? parseInt(r.max_quality_value) : undefined })) }
  }

  /**
   * Get listing detail with variant breakdown
   *
   * Retrieves complete listing information including seller details, game item information,
   * and variant breakdown with quantities, prices, and locations. Returns 404 if listing
   * not found.
   *
   * Requirements:
   * - 16.1: GET /api/v2/listings/:id endpoint
   * - 16.2: Return listing metadata with seller information
   * - 16.3: Return array of items with game_item details
   * - 16.4: Return array of variants for each item with attributes
   * - 16.5: Return quantity and price for each variant
   * - 16.6: Return display_name for each variant
   * - 16.7: Include location information for stock lots
   * - 16.8: Include crafted_by information if applicable
   * - 16.9: Return 404 if listing not found
   * - 16.10: Include view count and timestamps
   * - 16.11: Include seller rating and status
   * - 16.12: Support image gallery with multiple photos
   *
   * @summary Get listing detail
   * @param id Listing UUID
   * @returns Complete listing detail with variant breakdown
   */
  @Get("{id}")
  public async getListingDetail(
    id: string,
    @Request() request?: ExpressRequest,
  ): Promise<GetListingDetailResponse> {
    if (request) this.request = request
    const db = getKnex()

    logger.info("Fetching listing detail", { listingId: id })

    // Short-slugs are resolved to a UUID by the middleware before we get here.
    // Anything that is still not a UUID can't match a listing, and binding it
    // to the uuid column makes Postgres throw (22P02) — answer 404 instead.
    if (!isUuid(id)) {
      this.throwNotFound("Listing", id)
    }

    try {
      // Short-slug is resolved to UUID by the middleware
      const listing = await db("listings as l")
        .join("shops as s", "l.shop_id", "s.shop_id")
        .select(
          "l.listing_id",
          "l.shop_id",
          "l.title",
          "l.description",
          "l.status",
          "l.visibility",
          "l.sale_type",
          "l.listing_type",
          "l.pickup_method",
          "l.quantity_unit",
          "l.min_order_quantity",
          "l.max_order_quantity",
          "l.min_order_value",
          "l.max_order_value",
          "l.created_at",
          "l.updated_at",
          "l.expires_at",
          "s.slug as shop_slug",
          "s.name as shop_name",
          "s.logo as shop_logo_resource_id",
          "s.supported_languages as shop_languages",
          "s.owner_contractor_id as shop_owner_contractor_id",
          "oc.spectrum_id as shop_owner_spectrum_id",
        )
        .leftJoin("contractors as oc", "oc.contractor_id", "s.owner_contractor_id")
        .where("l.listing_id", id)
        // Test shops' listings exist only for test accounts: anyone else
        // (anonymous, real users, site admins) gets the same 404 as for a
        // listing that doesn't exist (services/test-accounts/isolation.ts).
        .whereRaw(hiddenFromRealViewers(db, notTestShop("l.shop_id"), this.tryGetUserId()))
        .first()

      if (!listing) {
        this.throwNotFound("Listing", id)
      }

      // Visibility access control: private listings require org membership
      if (listing.visibility === "private" && listing.shop_owner_contractor_id) {
        const currentUserId = this.tryGetUserId()
        if (!currentUserId) {
          this.throwForbidden("This listing is only visible to organization members. Please log in.")
        }
        const isAdmin = this.isAdmin()
        if (!isAdmin) {
          const membership = await db("contractor_members")
            .where("contractor_id", listing.shop_owner_contractor_id)
            .where("user_id", currentUserId)
            .first()
          if (!membership) {
            logger.warn("Private listing access denied", {
              listing_id: id,
              user_id: currentUserId,
              shop_owner_contractor_id: listing.shop_owner_contractor_id,
            })
            this.throwForbidden("This listing is only visible to organization members")
          }
        }
      }

      const resolvedListingId = listing.listing_id

      // Query listing items with game item details (Requirement 16.3)
      const listingItems = await db("listing_items as li")
        .leftJoin("game_items as gi", "li.game_item_id", "gi.id")
        .select(
          "li.item_id",
          "li.game_item_id",
          "li.pricing_mode",
          "li.base_price",
          "li.bulk_discount_tiers",
          "gi.name as game_item_name",
          "gi.type as game_item_type",
          "gi.image_url as game_item_image_url",
        )
        .where("li.listing_id", resolvedListingId)

      // Query listing photos (Requirement 16.12)
      const photos = await db('listing_photos_v2 as lp')
        .join('image_resources as ir', 'lp.resource_id', 'ir.resource_id')
        .where('lp.listing_id', resolvedListingId)
        .orderBy('lp.display_order', 'asc')
        .select(db.raw("COALESCE(ir.external_url, 'https://cdn.sc-market.space/' || ir.filename) as url"));

      // For each listing item, query variants with details (Requirements 16.4-16.8)
      const items = await Promise.all(
        listingItems.map(async (item) => {
          // Query stock lots with variant information
          const lots = await db("listing_item_lots as sl")
            .join("item_variants as iv", "sl.variant_id", "iv.variant_id")
            .leftJoin("locations as loc", "sl.location_id", "loc.location_id")
            .leftJoin("accounts as crafter", "sl.crafted_by", "crafter.user_id")
            .select(
              "sl.variant_id",
              "sl.quantity_total",
              "sl.location_id",
              "loc.name as location_name",
              "sl.crafted_by",
              "crafter.username as crafted_by_username",
              "sl.crafted_at",
              "iv.attributes",
              "iv.display_name",
              "iv.short_name",
            )
            .where("sl.item_id", item.item_id)
            .where("sl.listed", true)

          // Get pricing for each variant
          const variantPricing =
            item.pricing_mode === "per_variant"
              ? await db("variant_pricing")
                  .select("variant_id", "price")
                  .where("item_id", item.item_id)
              : []

          // Group lots by variant and aggregate quantities and locations
          const variantMap = new Map<
            string,
            {
              variant_id: string
              attributes: any
              display_name: string
              short_name: string
              quantity: number
              price: number
              locations: string[]
              crafted_by?: string
              crafted_at?: string
            }
          >()

          for (const lot of lots) {
            const existing = variantMap.get(lot.variant_id)

            // Determine price for this variant
            let price: number
            if (item.pricing_mode === "unified") {
              price = item.base_price || 0
            } else {
              const pricing = variantPricing.find(
                (vp) => vp.variant_id === lot.variant_id,
              )
              price = pricing?.price || 0
            }

            if (existing) {
              // Aggregate quantity and locations
              existing.quantity += lot.quantity_total
              if (lot.location_name && !existing.locations.includes(lot.location_name)) {
                existing.locations.push(lot.location_name)
              }
            } else {
              // Create new variant entry
              variantMap.set(lot.variant_id, {
                variant_id: lot.variant_id,
                attributes: lot.attributes,
                display_name: lot.display_name || "Standard",
                short_name: lot.short_name || "STD",
                quantity: lot.quantity_total,
                price,
                locations: lot.location_name ? [lot.location_name] : [],
                crafted_by: lot.crafted_by_username,
                crafted_at: lot.crafted_at?.toISOString(),
              })
            }
          }

          // Convert map to array
          const variants = Array.from(variantMap.values())

          return {
            item_id: item.item_id,
            game_item: {
              id: item.game_item_id,
              name: item.game_item_name || "Unknown Item",
              type: item.game_item_type || "unknown",
              image_url: item.game_item_image_url,
            },
            pricing_mode: item.pricing_mode,
            base_price: item.base_price,
            bulk_discount_tiers: item.bulk_discount_tiers || null,
            variants,
          }
        }),
      )

      logger.info("Listing detail fetched successfully", {
        listingId: id,
        itemCount: items.length,
        variantCount: items.reduce((sum, item) => sum + item.variants.length, 0),
      })

      // Resolve shop rating and logo
      const ratingResult = await db("shop_ratings")
        .where("shop_id", listing.shop_id)
        .select(db.raw("COALESCE(AVG(rating)::numeric(3,2), 0) as rating"))
        .first()
      const shopRating = ratingResult?.rating ? parseFloat(ratingResult.rating) : 0

      let shopLogoUrl: string | undefined
      if (listing.shop_logo_resource_id) {
        const logoRow = await db("image_resources").where("resource_id", listing.shop_logo_resource_id).first()
        shopLogoUrl = logoRow ? (logoRow.external_url || `https://cdn.sc-market.space/${logoRow.filename}`) : undefined
      }

      // Return complete listing detail
      return {
        listing: {
          listing_id: listing.listing_id,
          shop_id: listing.shop_id,
          title: listing.title,
          description: listing.description || "",
          status: listing.status,
          visibility: listing.visibility,
          sale_type: listing.sale_type,
          listing_type: listing.listing_type,
          created_at: listing.created_at.toISOString(),
          updated_at: listing.updated_at.toISOString(),
          expires_at: listing.expires_at?.toISOString(),
          photos: photos.map((p: any) => p.url),
          pickup_method: listing.pickup_method || null,
          quantity_unit: listing.quantity_unit || "unit",
          min_order_quantity: listing.min_order_quantity ?? null,
          max_order_quantity: listing.max_order_quantity ?? null,
          min_order_value: listing.min_order_value ? Number(listing.min_order_value) : null,
          max_order_value: listing.max_order_value ? Number(listing.max_order_value) : null,
          view_count: await this.getViewCount(db, resolvedListingId),
          in_carts: await this.getCartCount(db, resolvedListingId),
        },
        seller: {
          shop_id: listing.shop_id,
          name: listing.shop_name,
          slug: listing.shop_slug,
          owner_spectrum_id: listing.shop_owner_spectrum_id ?? null,
          rating: shopRating,
          logo_url: shopLogoUrl,
          languages: listing.shop_languages || ["en"],
          activity: await getOneShopActivity(listing.shop_id, db),
        },
        items,
      }
    } catch (error) {
      logger.error("Failed to fetch listing detail", {
        listingId: id,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Update an existing listing
   *
   * Updates listing metadata (title, description), pricing (base_price or per-variant prices),
   * and stock lot details (quantities, listed status, locations). Validates ownership before
   * allowing updates and prevents editing sold or cancelled listings.
   *
   * Requirements:
   * - 17.1: PUT /api/v2/listings/:id endpoint
   * - 17.2: Allow updating title and description
   * - 17.3: Allow updating base_price for unified pricing mode
   * - 17.4: Allow updating per-variant prices for per_variant pricing mode
   * - 17.5: Allow updating stock lot quantities
   * - 17.6: Allow updating stock lot listed status
   * - 17.7: Prevent editing sold or cancelled listings
   * - 17.8: Validate ownership before allowing updates
   * - 17.9: Return updated listing with variant breakdown
   * - 17.10: Log all modifications to Audit_Trail
   * - 17.11: Use database transaction for atomicity
   * - 17.12: Invalidate cache after updates
   *
   * @summary Update listing
   * @param id Listing UUID
   * @param requestBody Update request with optional fields
   * @param request Express request for authentication
   * @returns Updated listing with variant breakdown
   */
  @Security("loggedin")
  @Put("{id}")
  public async updateListing(
    @Path() id: string,
    @Body() requestBody: UpdateListingRequest,
    @Request() request: ExpressRequest,
  ): Promise<GetListingDetailResponse> {
    this.requireUuid(id, "Listing")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()

    logger.info("Updating listing", {
      listingId: id,
      userId,
      updates: {
        hasTitle: !!requestBody.title,
        hasDescription: !!requestBody.description,
        hasBasePrice: requestBody.base_price !== undefined,
        variantPriceCount: requestBody.variant_prices?.length || 0,
        lotUpdateCount: requestBody.lot_updates?.length || 0,
      },
    })

    const db = getKnex()

    // Set inside the transaction; watchlists are checked once it has committed,
    // because the check reads the listing's visibility and price from the DB.
    let mayTriggerPriceAlerts = false
    let reactivated = false

    try {
      // Use database transaction for atomicity (Requirement 17.11)
      await withTransaction(async (trx) => {
        // 1. Fetch listing and verify ownership (Requirement 17.8)
        const listing = await trx("listings")
          .where({ listing_id: id })
          .first()

        if (!listing) {
          logger.error("PUT /listings/:id - listing NOT found in listings table", { id, userId })
          this.throwNotFound("Listing", id)
        }

        logger.info("PUT /listings/:id - listing found, checking permissions", { id, userId, shopId: listing.shop_id })

        // Verify ownership
        if (!(await canModifyListing(listing, userId))) {
          this.throwForbidden("You do not have permission to update this listing")
        }

        // 2. Prevent editing sold or cancelled listings (Requirement 17.7)
        if (isListingLocked(listing.status)) {
          this.throwValidationError(
            `Cannot update listing with status: ${listing.status}`,
            [{ field: "status", message: lockedListingMessage(listing.status) }],
          )
        }

        // A new price, or the listing becoming active/public, can satisfy watchlists.
        reactivated = listing.status === "expired" && requestBody.status === "active"
        mayTriggerPriceAlerts =
          requestBody.base_price !== undefined ||
          (requestBody.variant_prices?.length ?? 0) > 0 ||
          (requestBody.status === "active" && listing.status !== "active") ||
          (requestBody.visibility === "public" && listing.visibility !== "public")

        // 3. Update listing metadata (title, description) (Requirement 17.2)
        // A seller edit also starts a new listing month (as V1's
        // extend_expiration trigger did); see services/listing-expiry.
        const listingUpdates: any = {
          updated_at: new Date(),
          ...renewalColumns(trx),
        }

        if (requestBody.title !== undefined) {
          // Validate title
          if (!requestBody.title || requestBody.title.trim().length === 0) {
            this.throwValidationError("Title cannot be empty", [
              { field: "title", message: "Title is required" },
            ])
          }
          if (requestBody.title.length > 500) {
            this.throwValidationError("Title too long", [
              { field: "title", message: "Title must be 500 characters or less" },
            ])
          }
          listingUpdates.title = requestBody.title
        }

        if (requestBody.description !== undefined) {
          // Description is optional; an empty one clears it
          listingUpdates.description = requestBody.description ?? ""
        }

        if (requestBody.pickup_method !== undefined) {
          listingUpdates.pickup_method = requestBody.pickup_method
        }

        if (requestBody.status !== undefined) {
          const allowed = ["active", "inactive", "sold", "expired", "cancelled"]
          if (!allowed.includes(requestBody.status)) {
            this.throwValidationError("Invalid status", [
              { field: "status", message: `Status must be one of: ${allowed.join(", ")}` },
            ])
          }
          listingUpdates.status = requestBody.status
        }

        if (requestBody.quantity_unit !== undefined) {
          if (!['unit', 'scu'].includes(requestBody.quantity_unit)) {
            this.throwValidationError("Invalid quantity_unit", [
              { field: "quantity_unit", message: "Must be 'unit' or 'scu'" },
            ])
          }
          listingUpdates.quantity_unit = requestBody.quantity_unit
        }

        if (requestBody.visibility !== undefined) {
          if (!['public', 'private'].includes(requestBody.visibility)) {
            this.throwValidationError("Invalid visibility", [
              { field: "visibility", message: "Must be 'public' or 'private'" },
            ])
          }
          const shop = await trx("shops").where("shop_id", listing.shop_id).first()
          if (requestBody.visibility === 'private' && !shop?.owner_contractor_id) {
            this.throwValidationError("Invalid visibility", [
              { field: "visibility", message: "Only org shop listings can be private" },
            ])
          }
          listingUpdates.visibility = requestBody.visibility
        }

        // Update per-listing order limits
        if (requestBody.min_order_quantity !== undefined) listingUpdates.min_order_quantity = requestBody.min_order_quantity
        if (requestBody.max_order_quantity !== undefined) listingUpdates.max_order_quantity = requestBody.max_order_quantity
        if (requestBody.min_order_value !== undefined) listingUpdates.min_order_value = requestBody.min_order_value
        if (requestBody.max_order_value !== undefined) listingUpdates.max_order_value = requestBody.max_order_value

        // Update listing if there are changes
        if (Object.keys(listingUpdates).length > 1) {
          // More than just updated_at
          await trx("listings")
            .where({ listing_id: id })
            .update(listingUpdates)

          logger.info("Updated listing metadata", {
            listingId: id,
            updates: Object.keys(listingUpdates),
          })
        }

        // Sync photos if provided (replace set — handles removals)
        if (requestBody.photos !== undefined) {
          const existingPhotos = await trx("listing_photos_v2 as lp")
            .join("image_resources as ir", "lp.resource_id", "ir.resource_id")
            .where("lp.listing_id", id)
            .select("lp.resource_id", db.raw("COALESCE(ir.external_url, 'https://cdn.sc-market.space/' || ir.filename) as url"))

          const keepUrls = new Set(requestBody.photos)
          const toDelete = existingPhotos.filter((p: { url: string }) => !keepUrls.has(p.url))

          if (toDelete.length > 0) {
            await trx("listing_photos_v2")
              .where("listing_id", id)
              .whereIn("resource_id", toDelete.map((p: { resource_id: string }) => p.resource_id))
              .delete()

            logger.info("Removed listing photos", { listingId: id, removed: toDelete.length })
          }
        }

        // Append new photos by resource ID (from two-phase upload)
        if (requestBody.photo_resource_ids && requestBody.photo_resource_ids.length > 0) {
          // Get current max display_order
          const maxOrderRow = await trx("listing_photos_v2")
            .where("listing_id", id)
            .max("display_order as max_order")
            .first()
          const startOrder = (maxOrderRow?.max_order ?? -1) + 1

          const photoRows = requestBody.photo_resource_ids.map((resource_id, index) => ({
            listing_id: id,
            resource_id,
            display_order: startOrder + index,
          }))
          await trx("listing_photos_v2").insert(photoRows)

          logger.info("Appended listing photos via resource IDs", {
            listingId: id,
            count: requestBody.photo_resource_ids.length,
          })
        }

        // Append new photos by external URL (validated against domain allowlist)
        if (requestBody.external_photo_urls && requestBody.external_photo_urls.length > 0) {
          for (const url of requestBody.external_photo_urls) {
            if (!cdn.verifyExternalResource(url)) {
              throw this.throwValidationError("Invalid photo URL", [
                { field: "external_photo_urls", message: `URL not allowed: ${url}` },
              ])
            }
          }

          const maxOrderRow2 = await trx("listing_photos_v2")
            .where("listing_id", id)
            .max("display_order as max_order")
            .first()
          const startOrder2 = (maxOrderRow2?.max_order ?? -1) + 1

          const resources = await Promise.all(
            requestBody.external_photo_urls.map((url, i) =>
              cdn.createExternalResource(url, `${id}_photo_ext_${i}`)
            )
          )
          const extPhotoRows = resources.map((r, i) => ({
            listing_id: id,
            resource_id: r.resource_id,
            display_order: startOrder2 + i,
          }))
          await trx("listing_photos_v2").insert(extPhotoRows)

          logger.info("Appended listing photos via external URLs", {
            listingId: id,
            count: requestBody.external_photo_urls.length,
          })
        }

        // 4. Get listing_items to determine pricing mode (may be empty for custom-item listings)
        const listingItems = await trx("listing_items")
          .where({ listing_id: id })
          .select("*")

        const listingItem = listingItems[0] ?? null

        // 5. Update base_price for unified pricing (Requirement 17.3)
        if (requestBody.base_price !== undefined) {
          if (!listingItem) {
            this.throwValidationError("Cannot update pricing for a listing without items", [
              { field: "base_price", message: "This listing has no linked items" },
            ])
          }
          if (listingItem.pricing_mode !== "unified") {
            this.throwValidationError(
              "Cannot update base_price for per_variant pricing mode",
              [
                {
                  field: "base_price",
                  message: "base_price can only be updated for unified pricing mode",
                },
              ],
            )
          }

          // Validate base_price
          if (requestBody.base_price <= 0) {
            this.throwValidationError("Invalid base_price", [
              { field: "base_price", message: "Base price must be greater than 0" },
            ])
          }

          await trx("listing_items")
            .where({ item_id: listingItem.item_id })
            .update({ base_price: requestBody.base_price })

          logger.info("Updated base_price", {
            listingId: id,
            itemId: listingItem.item_id,
            basePrice: requestBody.base_price,
          })

        }

        // Update bulk discount tiers
        if (requestBody.bulk_discount_tiers !== undefined && listingItem) {
          await trx("listing_items")
            .where({ item_id: listingItem.item_id })
            .update({
              bulk_discount_tiers: requestBody.bulk_discount_tiers?.length
                ? JSON.stringify(requestBody.bulk_discount_tiers)
                : null,
            })
        }

        // 6. Update per-variant prices (Requirement 17.4)
        if (requestBody.variant_prices && requestBody.variant_prices.length > 0) {
          if (!listingItem) {
            this.throwValidationError("Cannot update variant prices for a listing without items", [
              { field: "variant_prices", message: "This listing has no linked items" },
            ])
          }
          if (listingItem.pricing_mode !== "per_variant") {
            this.throwValidationError(
              "Cannot update variant_prices for unified pricing mode",
              [
                {
                  field: "variant_prices",
                  message: "variant_prices can only be updated for per_variant pricing mode",
                },
              ],
            )
          }

          for (const variantPrice of requestBody.variant_prices) {
            // Validate price
            if (variantPrice.price <= 0) {
              this.throwValidationError("Invalid variant price", [
                {
                  field: `variant_prices[${variantPrice.variant_id}].price`,
                  message: "Price must be greater than 0",
                },
              ])
            }

            // Verify variant belongs to this listing
            const variantExists = await trx("listing_item_lots")
              .where({
                item_id: listingItem.item_id,
                variant_id: variantPrice.variant_id,
              })
              .first()

            if (!variantExists) {
              this.throwValidationError("Variant not found in listing", [
                {
                  field: `variant_prices[${variantPrice.variant_id}]`,
                  message: "Variant does not belong to this listing",
                },
              ])
            }

            // Update or insert variant pricing
            await trx("variant_pricing")
              .insert({
                item_id: listingItem.item_id,
                variant_id: variantPrice.variant_id,
                price: variantPrice.price,
                created_at: new Date(),
                updated_at: new Date(),
              })
              .onConflict(["item_id", "variant_id"])
              .merge({
                price: variantPrice.price,
                updated_at: new Date(),
              })

            logger.info("Updated variant price", {
              listingId: id,
              variantId: variantPrice.variant_id,
              price: variantPrice.price,
            })
          }
        }

        // 7. Update stock lots (Requirements 17.5, 17.6)
        if (requestBody.lot_updates && requestBody.lot_updates.length > 0 && listingItem) {
          for (const lotUpdate of requestBody.lot_updates) {
            // Verify lot belongs to this listing
            const lot = await trx("listing_item_lots as sl")
              .join("listing_items as li", "sl.item_id", "li.item_id")
              .where({
                "sl.lot_id": lotUpdate.lot_id,
                "li.listing_id": id,
              })
              .select("sl.*")
              .first()

            if (!lot) {
              this.throwValidationError("Stock lot not found in listing", [
                {
                  field: `lot_updates[${lotUpdate.lot_id}]`,
                  message: "Stock lot does not belong to this listing",
                },
              ])
            }

            const lotUpdates: any = {
              updated_at: new Date(),
            }

            // Update quantity_total (Requirement 17.5)
            if (lotUpdate.quantity_total !== undefined) {
              if (lotUpdate.quantity_total < 0) {
                this.throwValidationError("Invalid quantity", [
                  {
                    field: `lot_updates[${lotUpdate.lot_id}].quantity_total`,
                    message: "Quantity cannot be negative",
                  },
                ])
              }
              lotUpdates.quantity_total = lotUpdate.quantity_total
            }

            // Update listed status (Requirement 17.6)
            if (lotUpdate.listed !== undefined) {
              lotUpdates.listed = lotUpdate.listed
            }

            // Update location_id
            if (lotUpdate.location_id !== undefined) {
              lotUpdates.location_id = lotUpdate.location_id
            }

            // Apply updates
            if (Object.keys(lotUpdates).length > 1) {
              // More than just updated_at
              await trx("listing_item_lots")
                .where({ lot_id: lotUpdate.lot_id })
                .update(lotUpdates)

              logger.info("Updated stock lot", {
                listingId: id,
                lotId: lotUpdate.lot_id,
                updates: Object.keys(lotUpdates),
              })
            }
          }

          // Note: The database trigger will automatically update quantity_available
          // and variant_count in listing_items table
        }

        // TODO: Log modifications to audit trail (Requirement 17.10)
        auditService.log({ entity_type: "listing", entity_id: id, action: "updated", actor_id: userId })
      })

      logger.info("Listing updated successfully", {
        listingId: id,
        userId,
      })

      if (mayTriggerPriceAlerts) {
        void checkWatchlistMatches(id)
      }
      await markRenewed(getKnex(), [id], reactivated)
      if (reactivated) await markWipeRelisted(getKnex(), [id])

      // 8. Return updated listing with variant breakdown (Requirement 17.9)
      // TODO: Invalidate cache after updates (Requirement 17.12)
      return await this.getListingDetail(id)
    } catch (error) {
      logger.error("Failed to update listing", {
        listingId: id,
        userId,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Refresh a listing to bump it to the top of search results
   *
   * Updates the listing's updated_at timestamp to make it appear at the top of search results
   * when sorted by date. Enforces a cooldown period between refreshes to prevent abuse.
   * Validates ownership before allowing refresh.
   *
   * Requirements:
   * - 49.1: POST /api/v2/listings/:id/refresh endpoint
   * - 49.2: Update listing updated_at timestamp
   * - 49.3: Enforce cooldown period between refreshes
   * - 49.4: Validate ownership before allowing refresh
   * - 49.5: Log refresh actions to Audit_Trail
   *
   * @summary Refresh listing
   * @param id Listing UUID
   * @param request Express request for authentication
   * @returns Success message with next refresh time
   */
  @Security("loggedin")
  @Post("{id}/refresh")
  public async refreshListing(
    @Path() id: string,
    @Request() request: ExpressRequest,
  ): Promise<{ message: string; next_refresh_at: string }> {
    this.requireUuid(id, "Listing")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()

    logger.info("Refreshing listing", {
      listingId: id,
      userId,
    })

    const db = getKnex()

    try {
      // 1. Fetch listing and verify ownership (Requirement 49.4)
      const listing = await db("listings")
        .where({ listing_id: id })
        .first()

      if (!listing) {
        this.throwNotFound("Listing", id)
      }

      // Verify ownership
      if (!(await canModifyListing(listing, userId))) {
        this.throwForbidden("You do not have permission to refresh this listing")
      }

      // Active and inactive listings can be refreshed; an expired (paused)
      // one is reactivated by it (listing expiry, or the admin's wipe).
      if (!(REFRESHABLE_STATUSES as readonly string[]).includes(listing.status)) {
        this.throwValidationError(
          `Cannot refresh listing with status: ${listing.status}`,
          [
            {
              field: "status",
              message: `Only active, inactive or expired listings can be refreshed`,
            },
          ],
        )
      }

      // 2. Enforce cooldown period (Requirement 49.3): one bump per 24 hours.
      // A renew is always allowed: the listing is paused, or expires within
      // the notice window (the "Still selling?" one-click link).
      const COOLDOWN_HOURS = 24
      const cooldownMs = COOLDOWN_HOURS * 60 * 60 * 1000
      const now = new Date()
      const lastUpdate = new Date(listing.updated_at)
      const timeSinceLastUpdate = now.getTime() - lastUpdate.getTime()
      const renewal = isRenewal(listing, now)

      if (!renewal && timeSinceLastUpdate < cooldownMs) {
        const hoursRemaining = Math.ceil((cooldownMs - timeSinceLastUpdate) / (60 * 60 * 1000))

        this.throwValidationError(
          `Listing can only be refreshed once every ${COOLDOWN_HOURS} hours`,
          [
            {
              field: "updated_at",
              message: `Please wait ${hoursRemaining} more hour(s) before refreshing again`,
            },
          ],
        )
      }

      // 3. Bump updated_at (Requirement 49.2) and start a new listing month;
      // reactivate a paused listing (Requirement 49.5: audit entry).
      await applyListingRefresh(db, listing, userId, now)

      const nextRefreshAt = new Date(now.getTime() + cooldownMs)

      logger.info("Listing refreshed successfully", {
        listingId: id,
        userId,
        nextRefreshAt: nextRefreshAt.toISOString(),
      })

      return {
        message: "Listing refreshed successfully",
        next_refresh_at: nextRefreshAt.toISOString(),
      }
    } catch (error) {
      logger.error("Failed to refresh listing", {
        listingId: id,
        userId,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      })

      throw error
    }
  }

  /**
   * Archive (soft delete) a listing
   *
   * Sets the listing status to 'cancelled'. Validates ownership before allowing deletion.
   *
   * @summary Delete listing
   * @param id Listing UUID
   * @param request Express request for authentication
   * @returns Success message
   */
  @Security("loggedin")
  @Delete("{id}")
  public async deleteListing(
    @Path() id: string,
    @Request() request: ExpressRequest,
  ): Promise<{ message: string }> {
    this.requireUuid(id, "Listing")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()

    const db = getKnex()

    const listing = await db('listings').where('listing_id', id).first()
    if (!listing) {
      this.throwNotFound('Listing', id)
    }
    if (!(await canModifyListing(listing, userId))) {
      this.throwValidationError('Not authorized', [{ field: 'id', message: 'You do not own this listing' }])
    }
    if (listing.status === 'cancelled') {
      return { message: 'Listing already archived' }
    }
    // Sold is final: archiving would turn it into a cancelled listing
    if (listing.status === 'sold') {
      this.throwValidationError('Cannot archive a sold listing', [
        { field: 'status', message: lockedListingMessage('sold') },
      ])
    }

    await db('listings').where('listing_id', id).update({ status: 'cancelled', updated_at: db.fn.now() })
    return { message: 'Listing archived successfully' }
  }

  /**
   * Track a listing view
   * @summary Increment view count
   * @param id Listing UUID
   */
  @Post("{id}/views")
  public async trackView(
    @Path() id: string,
    @Request() request: ExpressRequest,
  ): Promise<{ views: number }> {
    this.request = request

    // Short-slugs are resolved to a UUID by the middleware before we get here.
    // Anything still not a UUID (e.g. "stock" from a bare /market/stock page)
    // can't match a listing, and binding it to the uuid column makes Postgres
    // throw (22P02) — answer 404 without querying.
    if (!isUuid(id)) this.throwNotFound('Listing', id)

    const db = getKnex()

    const listing = await db('listings').where('listing_id', id).first()
    if (!listing) throw this.throwNotFound('Listing', id)

    const hasTable = await db.schema.hasTable('listing_views_v2')
    if (hasTable) {
      await db('listing_views_v2').insert({
        listing_id: id,
        viewer_id: (this.request?.user as { user_id?: string })?.user_id || null,
        viewed_at: new Date(),
      })
      const [{ count }] = await db('listing_views_v2').where('listing_id', id).count('* as count')
      return { views: parseInt(String(count), 10) }
    }

    // listing_views_v2 table not yet created — return 0
    return { views: 0 }
  }

  /**
   * Upload photos for a listing
   * @summary Upload listing photos
   * @param id Listing UUID
   * @param request Express request with files
   */
  @Post("{id}/photos")
  @Security("loggedin")
  public async uploadPhotos(
    @Path() id: string,
    @Request() request: ExpressRequest,
  ): Promise<{ photos: Array<{ resource_id: string; url: string }> }> {
    this.requireUuid(id, "Listing")
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const db = getKnex()

    const listing = await db('listings').where('listing_id', id).first()
    if (!listing) throw this.throwNotFound('Listing', id)
    if (!(await canModifyListing(listing, userId))) throw this.throwForbidden('You do not own this listing')
    if (isListingLocked(listing.status)) {
      throw this.throwValidationError(`Cannot add photos to a ${listing.status} listing`, [
        { field: 'status', message: lockedListingMessage(listing.status) },
      ])
    }

    const files = (request as any).files as Express.Multer.File[]
    if (!files || files.length === 0) {
      throw this.throwValidationError('No photos provided', [
        { field: 'photos', message: 'At least one photo is required' },
      ])
    }
    if (files.length > 5) {
      throw this.throwValidationError('Too many photos', [
        { field: 'photos', message: 'Maximum 5 photos per upload' },
      ])
    }

    const uploadResults: Array<{ resource_id: string; url: string }> = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const ext = file.mimetype.split('/')[1] || 'png'
      try {
        const resource = await cdn.uploadFile(
          `${id}-photos-${i}-${crypto.randomUUID()}.${ext}`,
          file.path,
          file.mimetype,
        )
        uploadResults.push({
          resource_id: resource.resource_id,
          url: resource.external_url || `https://cdn.sc-market.space/${resource.filename}`,
        })
      } catch (uploadError: unknown) {
        for (const f of files) {
          try { (await import('fs')).unlinkSync(f.path) } catch {}
        }
        if (uploadError instanceof ImageUploadUserError) {
          throw imageUploadValidationError(uploadError, 'photos', `Photo ${i + 1}`)
        }
        throw uploadError
      }
    }

    // Insert into listing_photos_v2
    const photoRows = uploadResults.map((r, i) => ({
      listing_id: id,
      resource_id: r.resource_id,
      display_order: i,
    }))
    await db('listing_photos_v2').insert(photoRows)

    // Clean up temp files
    for (const file of files) {
      try { (await import('fs')).unlinkSync(file.path) } catch {}
    }

    return { photos: uploadResults }
  }

  /**
   * Import listings from UEX marketplace
   *
   * Fetches a user's active sell listings from UEXCorp API and creates
   * corresponding listings on SC Market. Supports importing as the user
   * or as an org they belong to.
   *
   * @summary Import listings from UEX
   * @param requestBody UEX username and optional org to import as
   * @param request Express request for authentication
   * @returns Preview of importable listings or import result
   */
  @Security("verified")
  @Post("import-uex")
  public async importFromUex(
    @Body() requestBody: {
      uex_username: string
      shop_id: string
      listings?: Array<{
        title: string
        description: string
        price: number
        quantity: number
        quality?: number
        durability?: number
        location?: string
        source?: string
      }>
      confirm?: boolean
    },
    @Request() request: ExpressRequest,
  ): Promise<UexImportResponse> {
    this.request = request
    this.requireAuth()
    const userId = this.getUserId()
    const db = getKnex()

    // Resolve shop and seller
    const shop = await db("shops").where("shop_id", requestBody.shop_id).first()
    if (!shop) this.throwNotFound("Shop", requestBody.shop_id)

    const { canManageShop } = await import("../../../../services/shops/shop-permissions.service.js")
    if (!(await canManageShop(shop, userId))) {
      this.throwForbidden("You do not have permission to create listings in this shop")
    }

    const { id: sellerId, type: sellerType } = shopSeller(shop)
    const shopId = shop.shop_id

    // If no listings provided, fetch from UEX and return preview
    if (!requestBody.confirm || !requestBody.listings) {
      const uexListings = await this.fetchUexListings(requestBody.uex_username)
      if (!uexListings.length) {
        return { preview: [], total: 0 }
      }
      return {
        preview: uexListings.map((l) => {
          const reason = uexImportSkipReason(l)
          return {
            title: l.title,
            price: l.price,
            quantity: l.quantity,
            quality: l.quality,
            source: l.source,
            ...(reason ? { skip_reason: reason } : {}),
          }
        }),
        total: uexListings.length,
      }
    }

    // Import confirmed. The listings come from the client (the preview it was
    // shown), so bound how many there are: each one is a write transaction.
    if (!Array.isArray(requestBody.listings) || requestBody.listings.length > UEX_IMPORT_MAX_LISTINGS) {
      this.throwValidationError(`At most ${UEX_IMPORT_MAX_LISTINGS} listings per import`, [
        { field: "listings", message: `At most ${UEX_IMPORT_MAX_LISTINGS} listings per import` },
      ])
    }

    // Each listing is checked on its own: an invalid one (e.g. no price on
    // UEX) is skipped with its reason and the rest still import.
    const results: UexImportItemResult[] = requestBody.listings.map((item, index) => {
      const reason = uexImportSkipReason(item)
      return {
        index,
        title: typeof item?.title === "string" ? item.title : "",
        status: reason ? "skipped" : "imported",
        ...(reason ? { reason } : {}),
      }
    })
    const valid = results.filter((r) => r.status === "imported")

    // Create listings, linked to a game item when the title names exactly one
    const gameItemIds = valid.length
      ? await matchGameItemsByName(
          db,
          valid.map((r) => requestBody.listings![r.index].title),
        )
      : new Map<string, string>()
    for (const result of valid) {
      const item = requestBody.listings[result.index]
      const gameItemId = gameItemIds.get(item.title) ?? null
      try {
        await withTransaction(async (trx) => {
          const [listing] = await trx("listings")
            .insert({
              seller_id: sellerId,
              seller_type: sellerType,
              shop_id: shopId,
              title: item.title,
              description: item.description || item.title,
              status: "active",
              visibility: "public",
              sale_type: "fixed",
              listing_type: "single",
              created_at: new Date(),
              updated_at: new Date(),
            })
            .returning("*")

          const [listingItem] = await trx("listing_items")
            .insert({
              listing_id: listing.listing_id,
              game_item_id: gameItemId,
              pricing_mode: "unified",
              base_price: item.price,
              display_order: 0,
              quantity_available: 0,
              variant_count: 0,
            })
            .returning("*")

          const variantAttrs: Record<string, any> = {}
          if (item.quality != null) {
            variantAttrs.quality_value = item.quality
          }
          if (item.source) {
            const sourceMap: Record<string, string> = { looted: "looted", pledged: "store" }
            variantAttrs.crafted_source = sourceMap[item.source] || "unknown"
          }

          const variantId = await getOrCreateVariant(
            gameItemId,
            Object.keys(variantAttrs).length > 0 ? variantAttrs : { quality_tier: undefined },
          )

          await trx("listing_item_lots").insert({
            item_id: listingItem.item_id,
            variant_id: variantId,
            quantity_total: item.quantity || 1,
            location_id: null,
            owner_id: userId,
            listed: true,
            game_item_id: gameItemId,
            listing_id: listing.listing_id,
            created_at: new Date(),
            updated_at: new Date(),
          })
        })
      } catch (err) {
        result.status = "skipped"
        result.reason = "failed"
        logger.error("Error importing UEX listing", {
          title: item.title,
          error: err instanceof Error ? err.message : String(err),
        })
      }
    }

    const imported = results.filter((r) => r.status === "imported").length
    const skipped = results.length - imported
    logger.info("UEX import completed", { userId, imported, skipped, total: results.length })

    return { imported, skipped, total: results.length, results }
  }

  private async fetchUexListings(username: string): Promise<
    Array<{
      title: string
      description: string
      price: number
      quantity: number
      quality?: number
      durability?: number
      location?: string
      source?: string
    }>
  > {
    try {
      const response = await fetch(
        `https://api.uexcorp.space/2.0/marketplace_listings/?username=${encodeURIComponent(username)}`,
        { signal: AbortSignal.timeout(15000) },
      )
      if (!response.ok) return []

      const data = await response.json()
      if (data.status !== "ok" || !data.data) return []

      return data.data
        .filter((l: any) => l.operation === "sell" && !l.is_sold_out)
        .slice(0, 100)
        .map((l: any) => ({
          title: l.title || "Untitled",
          description: (l.description || "").replace(/\\r\\n/g, "\n").trim(),
          price: parseInt(l.price, 10) || 0,
          quantity: parseInt(l.in_stock, 10) || 1,
          quality: l.quality || undefined,
          durability: l.durability || undefined,
          location: l.location || undefined,
          source: l.source || undefined,
        }))
    } catch (err) {
      logger.error("Failed to fetch UEX listings", {
        username,
        error: err instanceof Error ? err.message : String(err),
      })
      return []
    }
  }

  private async getViewCount(db: ReturnType<typeof getKnex>, listingId: string): Promise<number> {
    try {
      const hasTable = await db.schema.hasTable("listing_views_v2")
      if (!hasTable) return 0
      const [{ count }] = await db("listing_views_v2").where("listing_id", listingId).count("* as count")
      return parseInt(String(count), 10)
    } catch {
      return 0
    }
  }

  private async getCartCount(db: ReturnType<typeof getKnex>, listingId: string): Promise<number> {
    try {
      const [{ count }] = await db("cart_items_v2")
        .where("listing_id", listingId)
        .countDistinct("user_id as count")
      return parseInt(String(count), 10)
    } catch {
      return 0
    }
  }
}
