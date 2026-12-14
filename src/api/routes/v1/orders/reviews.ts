import { Request, RequestHandler, Response } from "express"
import { User } from "../api-models.js"
import { database } from "../../../../clients/database/knex-db.js"
import * as orderDb from "./database.js"
import * as contractorDb from "../contractors/database.js"
import { notificationService } from "../../../../services/notifications/notification.service.js"
import { has_permission, isOrgMemberIgnoringToken } from "../util/permissions.js"
import {
  createResponse,
  createErrorResponse,
  createNotFoundErrorResponse,
  createForbiddenErrorResponse,
  createConflictErrorResponse,
} from "../util/response.js"
import { ErrorCode } from "../util/error-codes.js"
import { DBOrder, DBReview, OrderStatus } from "../../../../clients/database/db-models.js"
import logger from "../../../../logger/logger.js"

/**
 * Whether `userId` is on the receiving side of the review: a customer's
 * review is about the seller (the assigned user, or an org member who can
 * manage the org's orders); a seller's ("contractor") review is about the
 * customer.
 */
export async function receivedReview(
  review: Pick<DBReview, "role">,
  order: Pick<DBOrder, "customer_id" | "assigned_id" | "contractor_id">,
  userId: string,
): Promise<boolean> {
  if (review.role === "contractor") return order.customer_id === userId
  if (review.role !== "customer") return false
  if (order.assigned_id && order.assigned_id === userId) return true
  return (
    !!order.contractor_id &&
    (await has_permission(order.contractor_id, userId, "manage_orders"))
  )
}

export async function requestReviewRevision(req: Request, res: Response) {
  const { order_id, review_id } = req.params
  const { message } = req.body
  const user = req.user as User

  try {
    // Validate message length if provided
    if (message && message.length > 500) {
      logger.warn("Message too long for revision request", {
        review_id,
        message_length: message.length,
      })
      return res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Message cannot exceed 500 characters",
          ),
        )
    }

    logger.info("Review revision requested", {
      review_id,
      order_id,
      user_id: user.user_id,
      has_message: !!message,
    })

    // Get review and verify it exists on this order (the review id alone
    // could name any review on the site).
    const review = await orderDb.getOrderReview({ review_id })
    if (!review || review.order_id !== order_id) {
      logger.warn("Review not found for revision request", { review_id, order_id })
      return res
        .status(404)
        .json(createNotFoundErrorResponse("Review", review_id))
    }

    const order = await orderDb.getOrder({ order_id })
    if (!order || !(await receivedReview(review, order, user.user_id))) {
      logger.warn("User not authorized to request revision", {
        user_id: user.user_id,
        review_role: review.role,
        order_customer_id: order?.customer_id,
        order_assigned_id: order?.assigned_id,
      })
      return res
        .status(403)
        .json(
          createForbiddenErrorResponse(
            "You can only request revisions for reviews you received",
          ),
        )
    }

    // Check if revision already requested
    if (review.revision_requested) {
      logger.warn("Revision already requested for review", { review_id })
      return res
        .status(409)
        .json(
          createConflictErrorResponse(
            "Revision already requested for this review",
          ),
        )
    }

    // Request revision
    const updatedReview = await orderDb.requestReviewRevision(
      review_id,
      order_id,
      message,
    )
    if (!updatedReview) {
      return res
        .status(404)
        .json(createNotFoundErrorResponse("Review", review_id))
    }

    // Send notification to review author
    await notificationService.createOrderReviewRevisionNotification(
      updatedReview,
      user,
    )

    logger.info("Review revision requested successfully", {
      review_id,
      revision_requested_at: updatedReview.revision_requested_at,
    })

    res.json(
      createResponse({
        review_id: updatedReview.review_id,
        revision_requested: updatedReview.revision_requested,
        revision_requested_at: updatedReview.revision_requested_at,
        revision_message: updatedReview.revision_message,
      }),
    )
  } catch (error: unknown) {
    logger.error("Error requesting review revision", {
      error: error instanceof Error ? error.message : String(error),
      review_id,
      order_id,
      user_id: user.user_id,
    })
    res
      .status(500)
      .json(
        createErrorResponse(
          ErrorCode.INTERNAL_SERVER_ERROR,
          "Internal server error",
        ),
      )
  }
}

export async function updateOrderReview(req: Request, res: Response) {
  const { order_id, review_id } = req.params
  const { content, rating } = req.body
  const user = req.user as User

  try {
    logger.info("Review update requested", {
      review_id,
      order_id,
      user_id: user.user_id,
    })

    // Get review and verify it exists
    const review = await orderDb.getOrderReview({ review_id })
    if (!review) {
      logger.warn("Review not found for update", { review_id })
      return res
        .status(404)
        .json(createNotFoundErrorResponse("Review", review_id))
    }

    // Check if revision was requested
    if (!review.revision_requested) {
      logger.warn("Attempt to edit review without revision request", {
        review_id,
      })
      return res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Review can only be edited after revision request",
          ),
        )
    }

    // Check permissions
    const canEdit = await canEditReview(review, user)
    if (!canEdit) {
      logger.warn("User not authorized to edit review", {
        user_id: user.user_id,
        review_user_author: review.user_author,
        review_contractor_author: review.contractor_author,
      })
      return res
        .status(403)
        .json(
          createForbiddenErrorResponse(
            "You don't have permission to edit this review",
          ),
        )
    }

    // Validate input
    if (!content || content.length < 10 || content.length > 2000) {
      logger.warn("Invalid content length for review update", {
        content_length: content?.length || 0,
      })
      return res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Content must be between 10 and 2000 characters",
          ),
        )
    }

    if (!rating || rating < 1 || rating > 5 || rating % 1 !== 0) {
      logger.warn("Invalid rating for review update", { rating })
      return res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Rating must be a whole number between 1 and 5",
          ),
        )
    }

    // Update review
    const updatedReview = await orderDb.updateOrderReview(review_id, {
      content: content.trim(),
      rating,
      revision_requested: false, // Mark revision as resolved
      last_modified_at: new Date(),
    })

    logger.info("Review updated successfully", {
      review_id,
      last_modified_at: updatedReview.last_modified_at,
    })

    res.json(
      createResponse({
        review_id: updatedReview.review_id,
        last_modified_at: updatedReview.last_modified_at,
        revision_requested: updatedReview.revision_requested,
      }),
    )
  } catch (error: unknown) {
    logger.error("Error updating review", {
      error: error instanceof Error ? error.message : String(error),
      review_id,
      order_id,
      user_id: user.user_id,
    })
    res
      .status(500)
      .json(
        createErrorResponse(
          ErrorCode.INTERNAL_SERVER_ERROR,
          "Internal server error",
        ),
      )
  }
}

async function canEditReview(review: DBReview, user: User): Promise<boolean> {
  // Individual user can edit their own review
  if (review.user_author === user.user_id) {
    return true
  }

  // Organization member can edit org review if they have permission
  if (review.contractor_author) {
    const order = await orderDb.getOrder({ order_id: review.order_id })
    if (order.contractor_id) {
      // Check if the contractor_author matches the order's contractor
      const contractor = await contractorDb.getContractor({
        contractor_id: order.contractor_id,
      })
      if (contractor.spectrum_id === review.contractor_author) {
        return await has_permission(
          order.contractor_id,
          user.user_id,
          "manage_orders",
        )
      }
    }
  }

  return false
}

/**
 * Whether the order's customer is also on its seller side: the assigned
 * seller, a member of the selling org, or the owner / an owning-org member of
 * the order's shop.
 */
export async function customerIsSeller(
  order: Pick<DBOrder, "customer_id" | "assigned_id" | "contractor_id" | "shop_id">,
): Promise<boolean> {
  const customer = order.customer_id
  if (!customer) return false
  if (order.assigned_id === customer) return true
  if (order.contractor_id && (await isOrgMemberIgnoringToken(order.contractor_id, customer))) return true
  if (order.shop_id) {
    const shop = await database
      .knex("shops")
      .where("shop_id", order.shop_id)
      .first("owner_user_id", "owner_contractor_id")
    if (shop?.owner_user_id === customer) return true
    if (shop?.owner_contractor_id && (await isOrgMemberIgnoringToken(shop.owner_contractor_id, customer))) {
      return true
    }
  }
  return false
}

export const REVIEWABLE_ORDER_STATUSES: readonly OrderStatus[] = [
  "fulfilled",
  "cancelled",
]

/** An order left open this long can be reviewed anyway (no sandbagging). */
export const REVIEW_OPEN_ORDER_AFTER_DAYS = 14

/**
 * Reviews come from finished orders: fulfilled, or cancelled (so a seller who
 * never showed up can still be reviewed). An order still open 14 days after it
 * started is reviewable too, so a seller can't block reviews by never closing
 * it. "Started" is orders.timestamp: the order row is created when the offer
 * is accepted or the purchase is made; there is no separate accepted_at.
 */
export function isOrderReviewable(
  order: Pick<DBOrder, "status" | "timestamp">,
  now: Date = new Date(),
): boolean {
  if (REVIEWABLE_ORDER_STATUSES.includes(order.status as OrderStatus)) {
    return true
  }
  const started = new Date(order.timestamp).getTime()
  if (Number.isNaN(started)) return false
  return (
    now.getTime() - started >= REVIEW_OPEN_ORDER_AFTER_DAYS * 24 * 60 * 60 * 1000
  )
}

export const post_order_review: RequestHandler = async (req, res, next) => {
  const order_id = req.params["order_id"]
  let order: DBOrder
  try {
    order = await orderDb.getOrder({ order_id: order_id })
  } catch (e) {
    res.status(404).json(createNotFoundErrorResponse("Order", order_id))
    return
  }
  const user = req.user as User

  const {
    content,
    rating,
    role,
  }: {
    content: string
    rating: number
    role: string
  } = req.body

  if (!["customer", "contractor"].includes(role)) {
    res
      .status(400)
      .json(
        createErrorResponse(
          ErrorCode.VALIDATION_ERROR,
          "Invalid role. Must be 'customer' or 'contractor'",
        ),
      )
    return
  }

  const amCustomer = order.customer_id === user.user_id
  const amContractor =
    order.assigned_id === user.user_id ||
    (order.contractor_id &&
      (await has_permission(
        order.contractor_id,
        user.user_id,
        "manage_orders",
      )))

  if (role === "customer" && !amCustomer) {
    res
      .status(403)
      .json(
        createForbiddenErrorResponse(
          "You are not authorized to review this order!",
        ),
      )
    return
  }
  if (role === "contractor" && !amContractor) {
    res
      .status(403)
      .json(
        createForbiddenErrorResponse(
          "You are not authorized to review this order!",
        ),
      )
    return
  }

  // Reviewing an order you are on both sides of (buying from your own shop
  // or org) would let sellers rate themselves.
  if (await customerIsSeller(order)) {
    res
      .status(403)
      .json(createForbiddenErrorResponse("You cannot review your own order"))
    return
  }

  if (!isOrderReviewable(order)) {
    res
      .status(409)
      .json(
        createErrorResponse(
          ErrorCode.ORDER_NOT_FINISHED,
          "You can review this order once it is completed or cancelled, or 14 days after it started",
          { status: order.status, started_at: order.timestamp },
        ),
      )
    return
  }

  if (!content) {
    res
      .status(400)
      .json(
        createErrorResponse(
          ErrorCode.VALIDATION_ERROR,
          "Message content cannot be empty!",
        ),
      )
    return
  }

  if (!rating || rating > 5 || rating < 1 || rating % 1 !== 0) {
    res
      .status(400)
      .json(
        createErrorResponse(
          ErrorCode.VALIDATION_ERROR,
          "Rating must be a whole number between 1 and 5",
        ),
      )
    return
  }

  const existing = await orderDb.getOrderReview({
    order_id: order.order_id,
    role: role as "customer" | "contractor",
  })
  if (existing) {
    res
      .status(409)
      .json(
        createConflictErrorResponse(
          "A review has already been left on this order",
        ),
      )
    return
  }

  const review = await orderDb.createOrderReview({
    order_id: order.order_id,
    content: content,
    user_author: user.user_id,
    rating: rating,
    role: role as "customer" | "contractor",
  })

  await notificationService.createOrderReviewNotification(review[0])

  // Dual-write to shop_ratings and refresh metrics
  if (order.shop_id && role === "customer") {
    const { getKnex } = await import("../../../../clients/database/knex-db.js")
    const db = getKnex()
    await db("shop_ratings").insert({
      shop_id: order.shop_id,
      order_id: order.order_id,
      reviewer_id: user.user_id,
      rating: Math.round(rating),
      comment: content || null,
    }).onConflict(["order_id", "reviewer_id"]).ignore()

    const { refreshShopMetrics } = await import("../../../../services/shops/shop-metrics.service.js")
    refreshShopMetrics(order.shop_id).catch(() => {})
  }

  res.status(200).json(createResponse({ result: "Success" }))
}
