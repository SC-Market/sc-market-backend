import express from "express"
import {
  userAuthorized,
  requireContractorsWrite,
} from "../../../middleware/auth.js"
import {
  readRateLimit,
  writeRateLimit,
} from "../../../middleware/enhanced-ratelimiting.js"
import { org_permission, valid_contractor } from "./middleware.js"
import { getKnex } from "../../../../clients/database/knex-db.js"
import {
  createResponse,
  createErrorResponse,
  createNotFoundErrorResponse,
} from "../util/response.js"
import { ErrorCode } from "../util/error-codes.js"
import { User } from "../api-models.js"
import { DBOrgTheme } from "../../../../clients/database/db-models.js"
import { requireBrandingUnlocked } from "./premium-gate.js"
import { auditLogService } from "../../../../services/audit-log/audit-log.service.js"
import logger from "../../../../logger/logger.js"
import {
  sanitizeStoredThemeData,
  validateThemeData,
} from "./theme-validation.js"

const knex = () => getKnex()

export const contractorThemeRouter = express.Router({ mergeParams: true })

// GET /:spectrum_id/theme — public, returns org theme
contractorThemeRouter.get("/", valid_contractor, readRateLimit, async (req, res) => {
  try {
    const contractor = req.contractor!
    const theme = await knex()<DBOrgTheme>("org_themes")
      .where({ contractor_id: contractor.contractor_id })
      .first()

    if (!theme) {
      res.status(404).json(createNotFoundErrorResponse("Org theme", contractor.spectrum_id))
      return
    }

    // Rows saved before strict validation may carry props or CSS: serve only
    // the parts that pass it.
    const { theme: themeData, dropped } = sanitizeStoredThemeData(theme.theme_data)
    if (dropped > 0) {
      logger.warn("[theme] dropped invalid parts of a stored org theme", {
        contractor_id: contractor.contractor_id,
        dropped,
      })
    }

    res.json(
      createResponse({
        theme_data: themeData,
        favicon_url: theme.favicon_url,
        updated_at: theme.updated_at,
      }),
    )
  } catch (err) {
    res.status(500).json(createErrorResponse(ErrorCode.INTERNAL_SERVER_ERROR, "Failed to fetch theme"))
  }
})

// PUT /:spectrum_id/theme — update org theme (requires manage_theme + unlocked branding)
contractorThemeRouter.put(
  "/",
  userAuthorized,
  requireContractorsWrite,
  org_permission("manage_theme"),
  writeRateLimit,
  requireBrandingUnlocked,
  async (req, res) => {
    try {
      const contractor = req.contractor!
      const { theme_data, favicon_url } = req.body
      const validated = validateThemeData(theme_data)
      if (typeof validated === "string") {
        res.status(400).json(createErrorResponse(ErrorCode.VALIDATION_ERROR, validated))
        return
      }

      if (favicon_url !== undefined && favicon_url !== null && typeof favicon_url !== "string") {
        res.status(400).json(createErrorResponse(ErrorCode.VALIDATION_ERROR, "favicon_url must be a string or null"))
        return
      }

      if (favicon_url && !favicon_url.startsWith("https://")) {
        res.status(400).json(createErrorResponse(ErrorCode.VALIDATION_ERROR, "favicon_url must use https://"))
        return
      }

      const user = req.user as User
      const existing = await knex()<DBOrgTheme>("org_themes")
        .where({ contractor_id: contractor.contractor_id })
        .first()

      if (existing) {
        await knex()("org_themes")
          .where({ contractor_id: contractor.contractor_id })
          .update({
            theme_data: JSON.stringify(validated),
            ...(favicon_url !== undefined && { favicon_url }),
            updated_at: new Date(),
            updated_by: user.user_id,
          })
      } else {
        await knex()("org_themes").insert({
          contractor_id: contractor.contractor_id,
          theme_data: JSON.stringify(validated),
          favicon_url: favicon_url ?? null,
          updated_by: user.user_id,
        })
      }

      const result = await knex()<DBOrgTheme>("org_themes")
        .where({ contractor_id: contractor.contractor_id })
        .first()

      await auditLogService.record({
        action: "theme_updated",
        actorId: user.user_id,
        subjectType: "contractor",
        subjectId: contractor.contractor_id,
      })

      res.json(
        createResponse({
          theme_data: result!.theme_data,
          favicon_url: result!.favicon_url,
          updated_at: result!.updated_at,
        }),
      )
    } catch (err) {
      res.status(500).json(createErrorResponse(ErrorCode.INTERNAL_SERVER_ERROR, "Failed to update theme"))
    }
  },
)

// DELETE /:spectrum_id/theme — reset org theme (requires manage_theme + unlocked branding)
contractorThemeRouter.delete(
  "/",
  userAuthorized,
  requireContractorsWrite,
  org_permission("manage_theme"),
  writeRateLimit,
  requireBrandingUnlocked,
  async (req, res) => {
    try {
      const contractor = req.contractor!
      const deleted = await knex()("org_themes")
        .where({ contractor_id: contractor.contractor_id })
        .del()

      if (!deleted) {
        res.status(404).json(createNotFoundErrorResponse("Org theme", contractor.spectrum_id))
        return
      }

      await auditLogService.record({
        action: "theme_deleted",
        actorId: (req.user as User).user_id,
        subjectType: "contractor",
        subjectId: contractor.contractor_id,
      })

      res.json(createResponse({ message: "Theme reset to default" }))
    } catch (err) {
      res.status(500).json(createErrorResponse(ErrorCode.INTERNAL_SERVER_ERROR, "Failed to delete theme"))
    }
  },
)
