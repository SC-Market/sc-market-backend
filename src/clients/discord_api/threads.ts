import type { Knex } from "knex"
import { database, getKnex } from "../database/knex-db.js"
import * as orderDb from "../../api/routes/v1/orders/database.js"
import * as chatDb from "../../api/routes/v1/chats/database.js"
import * as profileDb from "../../api/routes/v1/profiles/database.js"
import * as contractorDb from "../../api/routes/v1/contractors/database.js"
import * as marketDb from "../../api/routes/v1/market/database.js"
import * as offerDb from "../../api/routes/v1/offers/database.js"
import express from "express"
import { serializeMessage } from "../../api/routes/v1/chats/serializers.js"
import { handleStatusUpdate } from "../../api/routes/v1/orders/helpers.js"
import { userRelatedToOrder } from "../../api/routes/v1/orders/middleware.js"
import { userRelatedToOffer } from "../../api/routes/v1/offers/helpers.js"
import { serializeAssignedOrder } from "../../api/routes/v1/orders/serializers.js"
import { has_permission } from "../../api/routes/v1/util/permissions.js"
import { User } from "../../api/routes/v1/api-models.js"
import { chatServer } from "../messaging/websocket.js"
import logger from "../../logger/logger.js"
import { withTransaction } from "../database/transaction.js"
import { getOrCreateVariant } from "../../services/market-v2/variant.service.js"
import {
  matchGameItemByName,
  matchGameItemsByName,
} from "../../services/market-v2/game-item-match.service.js"
import { checkWatchlistMatches } from "../../services/watchlist/watchlist.service.js"
import {
  addWatchlistItem,
  listWatchlistItems,
  removeWatchlistItem,
  WatchlistError,
} from "../../services/watchlist/watchlist-items.service.js"
import { canManageShop } from "../../services/shops/shop-permissions.service.js"
import { insertShopWithAutoSlug } from "../../services/shops/shop-slug.service.js"
import {
  ListingQuickEditError,
  STOCK_OPERATIONS,
  type StockOperation,
  updateListingPrice,
  updateListingStock,
} from "../../services/market-v2/listing-quick-edit.service.js"

const USER_NOT_LINKED =
  "User not found. Link your Discord account on sc-market.space."

export async function resolveShopForUser(userId: string, contractorId?: string): Promise<string> {
  const db = getKnex()
  if (contractorId) {
    const existing = await db("shops").where("owner_contractor_id", contractorId).where("status", "active").first("shop_id")
    if (existing) return existing.shop_id
  }
  const personal = await db("shops").where("owner_user_id", userId).where("status", "active").first("shop_id")
  if (personal) return personal.shop_id
  const user = await db("accounts").where("user_id", userId).first("username")
  // Same slug as the site's quick-create: <username>-shop, reserved for this
  // user, with -2, -3… (and a retry on a concurrent insert) when taken.
  const shop = await insertShopWithAutoSlug(db, `${user?.username || "my"}-shop`, { userId }, {
    name: user?.username || "My Shop", description: "", owner_user_id: userId,
  })
  return shop.shop_id
}

export interface ListingSeller {
  shop_id: string
  seller_id: string
  seller_type: "user" | "contractor"
}

/**
 * Resolve the shop (and the seller_id/seller_type that V2 `listings` still
 * requires, NOT NULL) for a listing created from Discord. Mirrors
 * POST /api/v2/listings: an org shop needs canManageShop (manage_market). An
 * org that doesn't exist or has no active shop is an error, not a silent
 * fallback to the user's personal shop.
 */
export async function resolveListingSeller(
  userId: string,
  contractorSpectrumId?: string,
): Promise<ListingSeller> {
  if (!contractorSpectrumId) {
    const shopId = await resolveShopForUser(userId)
    return { shop_id: shopId, seller_id: userId, seller_type: "user" }
  }

  const db = getKnex()
  const contractor = await db("contractors")
    .where("spectrum_id", contractorSpectrumId)
    .first("contractor_id")
  if (!contractor) {
    throw new ListingQuickEditError("Organization not found", 404)
  }
  const shop = await db("shops")
    .where({ owner_contractor_id: contractor.contractor_id, status: "active" })
    .first()
  if (!shop) {
    throw new ListingQuickEditError(
      "This organization has no active shop; create one on sc-market.space",
      400,
    )
  }
  if (!(await canManageShop(shop, userId))) {
    throw new ListingQuickEditError(
      "You do not have permission to create listings in this shop",
      403,
    )
  }
  return {
    shop_id: shop.shop_id,
    seller_id: contractor.contractor_id,
    seller_type: "contractor",
  }
}

async function userOwnsListing(userId: string, listing: { shop_id: string | null; seller_id: string | null; seller_type: string | null }): Promise<boolean> {
  const db = getKnex()
  if (listing.shop_id) {
    const shop = await db("shops").where("shop_id", listing.shop_id).first()
    if (!shop) return false
    if (shop.owner_user_id === userId) return true
    if (shop.owner_contractor_id) {
      const member = await db("contractor_members").where({ contractor_id: shop.owner_contractor_id, user_id: userId }).first()
      return !!member
    }
    return false
  }
  return listing.seller_id === userId
}

export const threadRouter = express.Router()

threadRouter.get("/all", async (req, res) => {
  const thread_ids = await orderDb.getAllThreads()
  res.json({
    result: "Success",
    thread_ids: thread_ids.map((t) => t.thread_id),
  })
})

threadRouter.post("/message", async (req, res) => {
  // The bot also sends the author's display name (`name`); messages are now
  // always attributed to the linked account.
  const {
    author_id,
    thread_id,
    content,
  }: {
    author_id: string
    name: string
    thread_id: string
    content: string
  } = req.body

  // Only a party to the order (or offer) may post into its chat: the thread
  // can be visible to the whole server (forum posts), and every linked
  // member could otherwise write as themselves into any order chat.
  let user: User | null = null
  try {
    user = await profileDb.getUserByDiscordId(author_id)
  } catch {
    user = null
  }
  if (!user) {
    res.status(404).json({ error: "User not found" })
    return
  }

  let chat
  let related: boolean

  let order
  try {
    order = await orderDb.getOrder({ thread_id })
  } catch {
    order = null
  }
  if (order) {
    related = await userRelatedToOrder(order, user)
    chat = related ? await chatDb.getChat({ order_id: order.order_id }) : null
  } else {
    const [session] = await offerDb.getOfferSessions({ thread_id })
    if (!session) {
      res.json({ result: "Success" })
      return
    }

    related = await userRelatedToOffer(session, user)
    chat = related ? await chatDb.getChat({ session_id: session.id }) : null
  }

  if (!related) {
    res.status(403).json({ error: "Not a party to this order" })
    return
  }
  if (!chat) {
    res.status(404).json({ error: "Chat not found" })
    return
  }

  const message = await chatDb.insertMessage({
    author: user.user_id,
    chat_id: chat.chat_id,
    content,
  })

  chatServer.emitMessage(await serializeMessage(message))

  marketDb.upsertDailyActivity(user.user_id)

  res.json({ result: "Success" })
})

threadRouter.post("/order/status", async (req, res) => {
  const {
    thread_id,
    discord_id,
    order_id,
    status,
  }: {
    thread_id?: string
    discord_id: string
    order_id?: string
    status: string
  } = req.body

  if (!thread_id && !order_id) {
    res.status(400).json({ error: "Invalid order" })
    return
  }
  if (thread_id && order_id) {
    res.status(400).json({ error: "Invalid order" })
    return
  }

  let order
  try {
    if (thread_id) {
      order = await orderDb.getOrder({ thread_id })
    } else {
      order = await orderDb.getOrder({ order_id })
    }
  } catch (e) {
    logger.error("Error fetching order by thread_id or order_id", { error: e })
    res.status(400).json({ error: "Invalid order" })
    return
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: "User not found" })
    return
  }
  // The same access check as v1 PUT /orders/:id and the public API: the
  // order's customer, assignee, a site admin, or (an org's order) a member
  // with manage_orders or claim_orders.
  if (!(await userRelatedToOrder(order, user))) {
    res
      .status(403)
      .json({ error: "You are not authorized to change this order" })
    return
  }
  req.order = order
  req.user = user

  await handleStatusUpdate(req, res, status)

  // Send response if handleStatusUpdate didn't send one (no error occurred)
  if (!res.headersSent) {
    res.status(200).json({ result: "Success" })
  }
})

// Bot /stock set|add|sub. The bot's listing picker (selectSellerListings) returns
// V2 listing ids, so this operates on V2 listing_item_lots, not V1 stock_lots.
threadRouter.post("/market/quantity/:opt", async (req, res) => {
  const opt = req.params.opt

  const {
    discord_id,
    listing_id,
    quantity,
  }: {
    discord_id: string
    listing_id: string
    quantity: number
  } = req.body

  if (!STOCK_OPERATIONS.includes(opt as StockOperation)) {
    res.status(400).json({ error: `Invalid stock operation "${opt}"` })
    return
  }
  if (!listing_id) {
    res.status(400).json({ error: "listing_id is required" })
    return
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const result = await withTransaction((trx) =>
      updateListingStock(trx, {
        listingId: listing_id,
        userId: user.user_id,
        operation: opt as StockOperation,
        quantity,
      }),
    )
    res.json({ result: "Success", ...result })
  } catch (err: unknown) {
    if (err instanceof ListingQuickEditError) {
      res.status(err.status).json({ error: err.message })
      return
    }
    logger.error("Error updating stock from Discord", {
      listing_id,
      error: err instanceof Error ? err.message : String(err),
    })
    res.status(500).json({ error: "Failed to update stock" })
  }
})

threadRouter.get("/user/:discord_id/assigned", async (req, res) => {
  const discord_id = req.params.discord_id

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.json({ result: "Success", thread_ids: [] })
    return
  }

  const orders = await orderDb.getRelatedActiveOrders(user.user_id)

  const contractors = await contractorDb.getUserContractors({
    "contractor_members.user_id": user.user_id,
  })

  res.json({
    result: "Success",
    orders: await Promise.all(
      orders.map((o) => serializeAssignedOrder(o, contractors)),
    ),
  })
})

threadRouter.get("/user/:discord_id/contractors", async (req, res) => {
  const discord_id = req.params.discord_id

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.json({ result: "Success", thread_ids: [] })
    return
  }

  const contractors = await contractorDb.getUserContractors({
    user_id: user.user_id,
  })

  // Owner picker for /stock, /price and /listing create. Those edits require
  // canManageShop (manage_market), the same as the V2 web endpoints, so only
  // offer orgs where the user holds it.
  const filteredContractors = []
  for (const contractor of contractors) {
    if (
      await has_permission(
        contractor.contractor_id,
        user.user_id,
        "manage_market",
      )
    ) {
      filteredContractors.push(contractor)
    }
  }

  res.json({
    result: "Success",
    contractors: filteredContractors,
  })
})

// Selects a seller's V2 listings from the listing_search view for the given shops
// (passed as a knex subquery), shaped for the bot's /stock and /price pickers.
// V1 market_listings / searchMarket is dead, so those tables are no longer queried.
export function selectSellerListings(
  db: Knex,
  shopIdSubquery: Knex.QueryBuilder,
) {
  return db("listing_search as ls")
    .select(
      "ls.listing_id",
      "ls.title",
      "ls.quantity_available",
      "ls.status",
      "ls.price_min",
      "ls.price_max",
      "ls.variant_count",
    )
    .whereIn("ls.shop_id", shopIdSubquery)
    .andWhere("ls.status", "!=", "cancelled")
    .orderBy("ls.created_at", "desc")
    .limit(100)
}

threadRouter.get("/user/:discord_id/listings", async (req, res) => {
  const discord_id = req.params.discord_id

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.json({ result: "Success", listings: [] })
    return
  }

  const listings = await selectSellerListings(
    getKnex(),
    getKnex()("shops").where("owner_user_id", user.user_id).select("shop_id"),
  )

  res.json({
    result: "Success",
    listings,
  })
})

threadRouter.get(
  "/user/:discord_id/listings/:spectrum_id",
  async (req, res) => {
    const discord_id = req.params.discord_id

    let user
    try {
      user = await profileDb.getUserByDiscordId(discord_id)
      if (!user) {
        res.status(404).json({ error: "User not found" })
        return
      }
    } catch (e) {
      res.json({ result: "Success", thread_ids: [] })
      return
    }

    const spectrum_id = req.params["spectrum_id"]
    const contractor = await contractorDb.getContractor({
      spectrum_id: spectrum_id,
    })
    if (!contractor) {
      res.status(400).json({ error: "Invalid contractor" })
      return
    }

    const contractors = await contractorDb.getUserContractors({
      "contractor_members.user_id": user.user_id,
    })

    if (
      contractors.filter((c) => c.contractor_id === contractor.contractor_id)
        .length === 0
    ) {
      res
        .status(403)
        .json({ error: "You are not authorized to view these listings" })
      return
    }

    const listings = await selectSellerListings(
      getKnex(),
      getKnex()("shops")
        .where("owner_contractor_id", contractor.contractor_id)
        .select("shop_id"),
    )

    res.json({
      result: "Success",
      listings,
    })
  },
)

threadRouter.get("/user/:discord_id", async (req, res) => {
  const discord_id = req.params.discord_id

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.json({ result: "Success", thread_ids: [] })
    return
  }

  const orders = await orderDb.getRelatedOrders(user.user_id)
  const offers = await offerDb.getRelatedOffers(user.user_id)
  const thread_ids = orders
    .map((o) => o.thread_id)
    .filter((o) => o)
    .concat(offers.map((o) => o.thread_id).filter((o) => o))

  res.json({ result: "Success", thread_ids })
})

// ============================================================================
// Discord Marketplace Commands (V2)
// ============================================================================

threadRouter.post("/market/price", async (req, res) => {
  const { discord_id, listing_id, price } = req.body as {
    discord_id: string
    listing_id: string
    price: number
  }

  if (!listing_id) {
    res.status(400).json({ error: "listing_id is required" })
    return
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    await withTransaction((trx) =>
      updateListingPrice(trx, { listingId: listing_id, userId: user.user_id, price }),
    )
  } catch (err: unknown) {
    if (err instanceof ListingQuickEditError) {
      res.status(err.status).json({ error: err.message })
      return
    }
    logger.error("Error updating price from Discord", {
      listing_id,
      error: err instanceof Error ? err.message : String(err),
    })
    res.status(500).json({ error: "Failed to update price" })
    return
  }

  // Check watchlist matches for the new price
  void checkWatchlistMatches(listing_id)

  res.json({ result: "Success" })
})

threadRouter.post("/market/create", async (req, res) => {
  const { discord_id, title, description, price, quantity, contractor_spectrum_id } = req.body as {
    discord_id: string
    title: string
    description: string
    price: number
    quantity: number
    contractor_spectrum_id?: string
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const seller = await resolveListingSeller(user.user_id, contractor_spectrum_id)
    const gameItemId = await matchGameItemByName(getKnex(), title)

    const result = await withTransaction(async (trx) => {
      const [listing] = await trx("listings")
        .insert({
          ...seller,
          title,
          description: description || title,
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
          base_price: price,
          display_order: 0,
          quantity_available: 0,
          variant_count: 0,
        })
        .returning("*")

      const variantId = await getOrCreateVariant(gameItemId, { quality_tier: undefined })

      await trx("listing_item_lots").insert({
        item_id: listingItem.item_id,
        variant_id: variantId,
        quantity_total: quantity,
        location_id: null,
        owner_id: user.user_id,
        listed: true,
        game_item_id: gameItemId,
        listing_id: listing.listing_id,
        created_at: new Date(),
        updated_at: new Date(),
      })

      return listing
    })

    // Check watchlist matches for the new listing
    void checkWatchlistMatches(result.listing_id)

    res.json({ result: "Success", listing_id: result.listing_id })
  } catch (err: unknown) {
    if (err instanceof ListingQuickEditError) {
      res.status(err.status).json({ error: err.message })
      return
    }
    const message = err instanceof Error ? err.message : "Failed to create listing"
    logger.error("Error creating listing from Discord", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.post("/market/buy", async (req, res) => {
  const { discord_id, listing_id, quantity, note } = req.body as {
    discord_id: string
    listing_id: string
    quantity: number
    note?: string
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const db = getKnex()

    const listing = await db("listings").where("listing_id", listing_id).first()
    if (!listing || listing.status !== "active") {
      res.status(400).json({ error: "Listing is not available" })
      return
    }

    if (await userOwnsListing(user.user_id, listing)) {
      res.status(400).json({ error: "You can't buy your own listing" })
      return
    }

    // Create an order via the existing offer flow
    const [order] = await db("orders")
      .insert({
        customer_id: user.user_id,
        shop_id: listing.shop_id,
        title: listing.title || "Discord Order",
        kind: "aggregate",
        cost: 0,
        status: "not-started",
        payment_type: "one-time",
      })
      .returning("*")

    res.json({ result: "Success", order_id: order.order_id })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to place order"
    logger.error("Error placing order from Discord", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.post("/market/offer", async (req, res) => {
  const { discord_id, listing_id, amount, quantity, message: offerMessage } = req.body as {
    discord_id: string
    listing_id: string
    amount: number
    quantity: number
    message?: string
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const db = getKnex()

    const listing = await db("listings").where("listing_id", listing_id).first()
    if (!listing || listing.status !== "active") {
      res.status(400).json({ error: "Listing is not available" })
      return
    }

    if (await userOwnsListing(user.user_id, listing)) {
      res.status(400).json({ error: "You can't make an offer on your own listing" })
      return
    }

    // Create an offer session
    const [session] = await db("offer_sessions")
      .insert({
        customer_id: user.user_id,
        shop_id: listing.shop_id,
        status: "pending",
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*")

    // Create the offer
    await db("offers").insert({
      session_id: session.id,
      user_id: user.user_id,
      amount,
      quantity,
      message: offerMessage || null,
      status: "pending",
      created_at: new Date(),
    })

    res.json({ result: "Success", session_id: session.id })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create offer"
    logger.error("Error creating offer from Discord", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.post("/market/import-uex", async (req, res) => {
  const { discord_id, listings } = req.body as {
    discord_id: string
    listings: Array<{
      title: string
      description: string
      price: number
      quantity: number
      quality?: number
      durability?: number
      location?: string
      source?: string
    }>
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const seller = await resolveListingSeller(user.user_id)
    const gameItemIds = await matchGameItemsByName(
      getKnex(),
      listings.map((item) => item.title),
    )
    let imported = 0

    for (const item of listings) {
      const gameItemId = gameItemIds.get(item.title) ?? null
      try {
        await withTransaction(async (trx) => {
          const [listing] = await trx("listings")
            .insert({
              ...seller,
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

          // Build variant attributes from UEX data
          const variantAttrs: Record<string, any> = {}
          if (item.quality != null) {
            variantAttrs.quality_value = item.quality
          }
          if (item.source) {
            const sourceMap: Record<string, string> = {
              looted: "looted",
              pledged: "store",
            }
            variantAttrs.crafted_source = sourceMap[item.source] || "unknown"
          }

          const variantId = await getOrCreateVariant(gameItemId, Object.keys(variantAttrs).length > 0 ? variantAttrs : { quality_tier: undefined })

          await trx("listing_item_lots").insert({
            item_id: listingItem.item_id,
            variant_id: variantId,
            quantity_total: item.quantity || 1,
            location_id: null,
            owner_id: user.user_id,
            listed: true,
            game_item_id: gameItemId,
            listing_id: listing.listing_id,
            created_at: new Date(),
            updated_at: new Date(),
          })
        })
        imported++
      } catch (itemErr) {
        logger.error("Error importing individual UEX listing", {
          title: item.title,
          error: itemErr instanceof Error ? itemErr.message : String(itemErr),
        })
      }
    }

    res.json({ result: "Success", imported })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to import listings"
    logger.error("Error importing UEX listings", { error: message })
    res.status(500).json({ error: message })
  }
})

// ============================================================================
// Watchlist
// ============================================================================

/** Send a watchlist rejection the user can act on, or a 500. */
function sendWatchlistError(res: express.Response, err: unknown, fallback: string): void {
  if (err instanceof WatchlistError) {
    res.status(err.status).json({ error: err.message })
    return
  }
  const message = err instanceof Error ? err.message : fallback
  logger.error(fallback, { error: message })
  res.status(500).json({ error: fallback })
}

threadRouter.post("/watchlist/add", async (req, res) => {
  const { discord_id, query, max_price, game_item_id } = req.body as {
    discord_id: string
    query?: string
    max_price: number
    /** Set when the user picked a game item from the bot's autocomplete. */
    game_item_id?: string
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    const item = await addWatchlistItem(getKnex(), user.user_id, {
      query,
      game_item_id,
      max_price,
    })
    res.json({
      result: "Success",
      item: {
        id: item.id,
        query: item.query,
        game_item_id: item.game_item_id,
        max_price: item.max_price,
      },
    })
  } catch (err: unknown) {
    sendWatchlistError(res, err, "Failed to add watchlist item")
  }
})

threadRouter.post("/watchlist/remove", async (req, res) => {
  const { discord_id, watchlist_id } = req.body as {
    discord_id: string
    watchlist_id: string
  }

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.status(404).json({ error: USER_NOT_LINKED })
    return
  }

  try {
    await removeWatchlistItem(getKnex(), user.user_id, watchlist_id)
    res.json({ result: "Success" })
  } catch (err: unknown) {
    sendWatchlistError(res, err, "Failed to remove watchlist item")
  }
})

threadRouter.get("/watchlist/:discord_id", async (req, res) => {
  const discord_id = req.params.discord_id

  const user = await profileDb.getUserByDiscordId(discord_id)
  if (!user) {
    res.json({ items: [] })
    return
  }

  try {
    const items = await listWatchlistItems(getKnex(), user.user_id)
    res.json({
      items: items.map((item) => ({
        id: item.id,
        query: item.query,
        game_item_id: item.game_item_id,
        max_price: item.max_price,
        // Set on the site (Settings -> Price Alerts); shown by /watchlist list.
        min_quality_tier: item.min_quality_tier,
        paused: item.paused_at != null,
        created_at: item.created_at,
        current_lowest: item.current_lowest,
      })),
    })
  } catch (err: unknown) {
    sendWatchlistError(res, err, "Failed to fetch watchlist")
  }
})

// ═══════════════════════════════════════════════════════════════════
// Blueprint / Recipe Discord Endpoints
// ═══════════════════════════════════════════════════════════════════

threadRouter.get("/blueprints/search", async (req, res) => {
  try {
    const knex = getKnex()
    const text = (req.query.text as string) || ""
    const limit = Math.min(25, parseInt(req.query.limit as string) || 10)

    let query = knex("blueprints as b")
      .leftJoin("game_items as gi", "b.output_game_item_id", "gi.id")
      .where("b.is_active", true)

    if (text) {
      query = query.whereRaw(
        "b.blueprint_name_tsvector @@ plainto_tsquery('english', ?)",
        [text],
      )
    }

    const results = await query
      .select(
        "b.blueprint_id",
        "b.blueprint_name",
        "b.blueprint_code",
        "b.item_category",
        "b.rarity",
        "b.output_quantity",
        "gi.name as output_item_name",
      )
      .orderBy("b.blueprint_name")
      .limit(limit)

    res.json({ blueprints: results })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Blueprint search failed"
    logger.error("Blueprint search error", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.get("/blueprints/:blueprint_id", async (req, res) => {
  try {
    const knex = getKnex()
    const { blueprint_id } = req.params

    const bp = await knex("blueprints as b")
      .leftJoin("game_items as gi", "b.output_game_item_id", "gi.id")
      .where("b.blueprint_id", blueprint_id)
      .select("b.*", "gi.name as output_item_name")
      .first()

    if (!bp) return res.status(404).json({ error: "Blueprint not found" })

    const ingredients = await knex("blueprint_ingredients as bi")
      .leftJoin("game_items as ig", "bi.ingredient_game_item_id", "ig.id")
      .where("bi.blueprint_id", blueprint_id)
      .orderBy("bi.display_order")
      .select(
        "bi.ingredient_id",
        "bi.quantity_required",
        "bi.quantity_scu",
        "bi.min_quality_tier",
        "bi.slot_name",
        "bi.slot_display_name",
        "bi.is_alternative",
        "bi.alternative_group",
        "ig.name as ingredient_name",
      )

    res.json({ blueprint: bp, ingredients })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Blueprint detail failed"
    logger.error("Blueprint detail error", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.post("/blueprints/inventory/add", async (req, res) => {
  try {
    const knex = getKnex()
    const { discord_id, blueprint_id, acquisition_method, acquisition_location } = req.body

    if (!discord_id || !blueprint_id) {
      return res.status(400).json({ error: "discord_id and blueprint_id are required" })
    }

    const user = await profileDb.getUserByDiscordId(discord_id)
    if (!user) return res.status(404).json({ error: "User not registered" })

    const bp = await knex("blueprints").where("blueprint_id", blueprint_id).first()
    if (!bp) return res.status(404).json({ error: "Blueprint not found" })

    const existing = await knex("user_blueprint_inventory")
      .where({ user_id: user.user_id, blueprint_id })
      .first()

    if (existing) {
      await knex("user_blueprint_inventory")
        .where("inventory_id", existing.inventory_id)
        .update({
          is_owned: true,
          acquisition_method: acquisition_method || existing.acquisition_method,
          acquisition_location: acquisition_location || existing.acquisition_location,
          acquisition_date: new Date(),
        })
    } else {
      await knex("user_blueprint_inventory").insert({
        user_id: user.user_id,
        blueprint_id,
        blueprint_name: bp.blueprint_name,
        is_owned: true,
        acquisition_method: acquisition_method || "discord",
        acquisition_location: acquisition_location || null,
        acquisition_date: new Date(),
      })
    }

    res.json({ success: true, blueprint_name: bp.blueprint_name })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to add blueprint"
    logger.error("Blueprint inventory add error", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.post("/blueprints/inventory/remove", async (req, res) => {
  try {
    const knex = getKnex()
    const { discord_id, blueprint_id } = req.body

    if (!discord_id || !blueprint_id) {
      return res.status(400).json({ error: "discord_id and blueprint_id are required" })
    }

    const user = await profileDb.getUserByDiscordId(discord_id)
    if (!user) return res.status(404).json({ error: "User not registered" })

    await knex("user_blueprint_inventory")
      .where({ user_id: user.user_id, blueprint_id })
      .update({ is_owned: false })

    res.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to remove blueprint"
    logger.error("Blueprint inventory remove error", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.get("/blueprints/inventory/:discord_id", async (req, res) => {
  try {
    const knex = getKnex()
    const { discord_id } = req.params

    const user = await profileDb.getUserByDiscordId(discord_id)
    if (!user) return res.status(404).json({ error: "User not registered" })

    const owned = await knex("user_blueprint_inventory as ubi")
      .join("blueprints as b", "ubi.blueprint_id", "b.blueprint_id")
      .leftJoin("game_items as gi", "b.output_game_item_id", "gi.id")
      .where("ubi.user_id", user.user_id)
      .where("ubi.is_owned", true)
      .select(
        "b.blueprint_id",
        "b.blueprint_name",
        "b.blueprint_code",
        "b.item_category",
        "b.rarity",
        "b.output_quantity",
        "gi.name as output_item_name",
        "ubi.acquisition_date",
        "ubi.acquisition_method",
      )
      .orderBy("b.blueprint_name")

    const totalAvailable = await knex("blueprints").where("is_active", true).count("* as count").first()

    res.json({
      blueprints: owned,
      total_owned: owned.length,
      total_available: parseInt(String(totalAvailable?.count || 0)),
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch inventory"
    logger.error("Blueprint inventory fetch error", { error: message })
    res.status(500).json({ error: message })
  }
})

threadRouter.get("/blueprints/conversion/:blueprint_id", async (req, res) => {
  try {
    const knex = getKnex()
    const { blueprint_id } = req.params

    const bp = await knex("blueprints as b")
      .leftJoin("game_items as gi", "b.output_game_item_id", "gi.id")
      .where("b.blueprint_id", blueprint_id)
      .select("b.blueprint_name", "b.output_quantity", "gi.name as output_item_name")
      .first()

    if (!bp) return res.status(404).json({ error: "Blueprint not found" })

    const ingredients = await knex("blueprint_ingredients as bi")
      .leftJoin("game_items as ig", "bi.ingredient_game_item_id", "ig.id")
      .where("bi.blueprint_id", blueprint_id)
      .orderBy("bi.display_order")
      .select(
        "bi.quantity_required",
        "bi.quantity_scu",
        "bi.min_quality_tier",
        "bi.is_alternative",
        "bi.alternative_group",
        "bi.slot_display_name",
        "ig.name as ingredient_name",
      )

    const recipe = await knex("crafting_recipes")
      .where("blueprint_id", blueprint_id)
      .first()

    res.json({
      blueprint_name: bp.blueprint_name,
      output_item: bp.output_item_name,
      output_quantity: bp.output_quantity,
      ingredients,
      quality_calculation: recipe?.quality_calculation_type || null,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch conversion"
    logger.error("Blueprint conversion error", { error: message })
    res.status(500).json({ error: message })
  }
})
