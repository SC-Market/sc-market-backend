import { Request, Response } from "express"
import crypto from "crypto"
import { User } from "../api-models.js"
import { database } from "../../../../clients/database/knex-db.js"
import {
  createResponse,
  createErrorResponse,
  createNotFoundErrorResponse,
} from "../util/response.js"
import { ErrorCode } from "../util/error-codes.js"
import logger from "../../../../logger/logger.js"
import {
  getMfaEnforcement,
  mfaFailClosed,
} from "../../../../services/mfa/config.js"
import { getMfaService } from "../../../../services/mfa/instance.js"
import {
  isStepUpFresh,
  stepUpError,
  stepUpErrorStatus,
} from "../../../util/step-up.js"
import { auditLogService } from "../../../../services/audit-log/audit-log.service.js"
import { isSiteAdmin } from "../../../util/site-role.js"
import { isRetiredScope } from "../../../util/token-scope-catalog.js"

const MAX_TOKENS_PER_USER = 25

// Grantable scopes. The retired ones (util/token-scope-catalog.ts) are gone:
// they were never enforced anywhere.
const VALID_SCOPES = [
  "profile:read",
  "profile:write",
  "market:read",
  "market:write",
  "orders:read",
  "orders:write",
  "contractors:read",
  "contractors:write",
  "services:read",
  "services:write",
  "offers:read",
  "offers:write",
  "chats:read",
  "chats:write",
  "notifications:read",
  "notifications:write",
  "recruiting:read",
  "recruiting:write",
  "comments:read",
  "comments:write",
  "moderation:read",
  "moderation:write",
  "readonly",
  "full",
  "admin",
] as const

/**
 * Scopes only site admins may put on a token. `admin` is the only admin
 * scope: every admin route requires exactly it (v1 adminAuthorized, v2
 * tokenSatisfiesScope). The old admin:read/write/spectrum/stats sub-scopes
 * never satisfied any route and were removed.
 */
const ADMIN_ONLY_SCOPES: readonly string[] = [
  "admin",
  "moderation:read",
  "moderation:write",
]

export function isAdminOnlyScope(scope: string): boolean {
  return ADMIN_ONLY_SCOPES.includes(scope)
}

export const ADMIN_TOKEN_MAX_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000

/**
 * Rules for tokens that carry admin power, while admin MFA is enforced
 * (admin-2fa-design.md section 6): granting or extending them needs a fresh
 * step-up, they must expire within 30 days, and they record the step-up time
 * (api_tokens.mfa_at) that makes them count as MFA-backed. Returns the
 * mfa_at to store, or sends the error and returns undefined.
 */
async function adminTokenGrant(
  req: Request,
  res: Response,
  scopes: string[],
  expiresAt: Date | null,
): Promise<{ mfaAt: Date | null } | undefined> {
  if (!scopes.some(isAdminOnlyScope)) return { mfaAt: null }
  // Fail-closed (MFA key missing in production) continues: the step-up
  // check below refuses with MFA_NOT_CONFIGURED.
  if (getMfaEnforcement() !== "enforce" && !mfaFailClosed()) {
    return { mfaAt: null }
  }
  if (!(await isStepUpFresh(req))) {
    const err = stepUpError()
    res
      .status(stepUpErrorStatus(err))
      .json(createErrorResponse(err.code, err.message))
    return undefined
  }
  if (!expiresAt || expiresAt.getTime() - Date.now() > ADMIN_TOKEN_MAX_LIFETIME_MS) {
    res
      .status(400)
      .json(
        createErrorResponse(
          ErrorCode.VALIDATION_ERROR,
          "Tokens with admin or moderation scopes must expire within 30 days",
        ),
      )
    return undefined
  }
  return { mfaAt: new Date() }
}

async function recordAdminTokenGrant(
  req: Request,
  tokenId: string,
  action: "created" | "updated" | "extended",
  scopes: string[],
  expiresAt: Date | null,
) {
  const user = req.user as User
  const metadata = { token_id: tokenId, action, scopes, expires_at: expiresAt }
  await getMfaService().recordAdminTokenEvent(
    user.user_id,
    { ip: req.ip || null, userAgent: req.headers["user-agent"] || null },
    metadata,
  )
  await auditLogService.record({
    action: "admin_token_created",
    actorId: user.user_id,
    subjectType: "api_token",
    subjectId: tokenId,
    metadata,
  })
}

/**
 * Helper function to convert contractor Spectrum IDs to database contractor IDs
 */
async function convertSpectrumIdsToContractorIds(
  spectrumIds: string[],
): Promise<string[]> {
  if (!spectrumIds || spectrumIds.length === 0) {
    return []
  }

  const contractors = await database
    .knex("contractors")
    .whereIn("spectrum_id", spectrumIds)
    .select("contractor_id")

  return contractors.map((c) => c.contractor_id)
}

/**
 * Helper function to convert contractor IDs back to Spectrum IDs
 */
async function convertContractorIdsToSpectrumIds(
  contractorIds: string[],
): Promise<string[]> {
  if (!contractorIds || contractorIds.length === 0) {
    return []
  }

  const contractors = await database
    .knex("contractors")
    .whereIn("contractor_id", contractorIds)
    .select("spectrum_id")

  return contractors.map((c) => c.spectrum_id)
}

/**
 * Generate a secure random token
 */
function generateToken(): string {
  const randomBytes = crypto.randomBytes(32)
  return `scm_live_${randomBytes.toString("hex")}`
}

/**
 * Hash a token for storage
 */
function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex")
}

// Create a new API token
export async function createToken(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User
    const { name, description, scopes, expires_at, contractor_spectrum_ids } =
      req.body

    // Validate required fields
    if (!name || !scopes || !Array.isArray(scopes)) {
      res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Name and scopes are required",
          ),
        )
      return
    }

    // Validate name length
    if (name.length > 100 || (description && description.length > 500)) {
      res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "Name must be under 100 characters and description under 500",
          ),
        )
      return
    }

    // Check token count limit
    const existingCount = await database
      .knex("api_tokens")
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .count("id as count")
      .first()
    if (existingCount && Number(existingCount.count) >= MAX_TOKENS_PER_USER) {
      res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            `Maximum of ${MAX_TOKENS_PER_USER} tokens per user`,
          ),
        )
      return
    }

    // Deduplicate scopes
    const uniqueScopes = [...new Set(scopes as string[])]

    // Validate scopes
    const invalidScopes = uniqueScopes.filter(
      (scope: string) => !VALID_SCOPES.includes(scope as any),
    )
    if (invalidScopes.length > 0) {
      res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            `Invalid scopes: ${invalidScopes.join(", ")}`,
          ),
        )
      return
    }

    // Check for admin scopes (only admins can create admin tokens)
    const hasAdminScopes = uniqueScopes.some(
      (scope: string) => scope === "admin",
    )
    if (hasAdminScopes && !isSiteAdmin(user)) {
      res
        .status(403)
        .json(
          createErrorResponse(
            ErrorCode.FORBIDDEN,
            "Only admins can create tokens with admin scopes",
          ),
        )
      return
    }

    // Check for moderation scopes (only admins can create moderation tokens)
    const hasModerationScopes = uniqueScopes.some(
      (scope: string) =>
        scope === "moderation:read" || scope === "moderation:write",
    )
    if (hasModerationScopes && !isSiteAdmin(user)) {
      res
        .status(403)
        .json(
          createErrorResponse(
            ErrorCode.FORBIDDEN,
            "Only admins can create tokens with moderation scopes",
          ),
        )
      return
    }

    // Validate contractor_spectrum_ids if provided
    let validatedContractorIds: string[] = []
    if (contractor_spectrum_ids) {
      if (!Array.isArray(contractor_spectrum_ids)) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "contractor_spectrum_ids must be an array",
            ),
          )
        return
      }

      validatedContractorIds = await convertSpectrumIdsToContractorIds(
        contractor_spectrum_ids,
      )

      if (validatedContractorIds.length !== contractor_spectrum_ids.length) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "One or more contractor spectrum IDs are invalid",
            ),
          )
        return
      }
    }

    // Generate token
    const token = generateToken()
    const tokenHash = hashToken(token)

    // Parse expiration date
    let expiresAt: Date | null = null

    if (expires_at) {
      // datetime-local sends format like "2024-01-15T14:30" (local time)
      // We need to treat this as UTC to avoid timezone issues
      // If the string doesn't end with 'Z', we'll treat it as UTC
      const dateString = expires_at.endsWith("Z")
        ? expires_at
        : `${expires_at}Z`
      expiresAt = new Date(dateString)

      if (isNaN(expiresAt.getTime())) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "Invalid expiration date",
            ),
          )
        return
      }

      // Ensure the date is in the future
      if (expiresAt <= new Date()) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "Expiration date must be in the future",
            ),
          )
        return
      }
    }

    const grant = await adminTokenGrant(req, res, uniqueScopes, expiresAt)
    if (!grant) return

    // Insert token into database
    const [tokenRecord] = await database
      .knex("api_tokens")
      .insert({
        user_id: user.user_id,
        name,
        description: description || null,
        token_hash: tokenHash,
        scopes: uniqueScopes,
        contractor_ids: validatedContractorIds,
        expires_at: expiresAt,
        mfa_at: grant.mfaAt,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*")

    if (grant.mfaAt) {
      await recordAdminTokenGrant(req, tokenRecord.id, "created", uniqueScopes, expiresAt)
    }

    // Convert contractor IDs back to Spectrum IDs for response
    const contractorSpectrumIds = await convertContractorIdsToSpectrumIds(
      tokenRecord.contractor_ids || [],
    )

    res.status(201).json(
      createResponse({
        token, // Only shown on creation
        data: {
          id: tokenRecord.id,
          name: tokenRecord.name,
          description: tokenRecord.description,
          scopes: tokenRecord.scopes,
          contractor_spectrum_ids: contractorSpectrumIds,
          expires_at: tokenRecord.expires_at,
          created_at: tokenRecord.created_at,
          updated_at: tokenRecord.updated_at,
        },
      }),
    )
  } catch (error) {
    logger.error("Error creating token", { error })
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

// List user's tokens
export async function listTokens(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User

    const tokens = await database
      .knex("api_tokens")
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .select("*")
      .orderBy("created_at", "desc")

    // Convert contractor IDs to Spectrum IDs for each token
    const tokensWithSpectrumIds = await Promise.all(
      tokens.map(async (token) => {
        const contractorSpectrumIds = await convertContractorIdsToSpectrumIds(
          token.contractor_ids || [],
        )
        return {
          id: token.id,
          name: token.name,
          description: token.description,
          scopes: token.scopes,
          contractor_spectrum_ids: contractorSpectrumIds,
          expires_at: token.expires_at,
          created_at: token.created_at,
          updated_at: token.updated_at,
          last_used_at: token.last_used_at,
        }
      }),
    )

    res.json(createResponse(tokensWithSpectrumIds))
  } catch (error) {
    logger.error("Error listing tokens", { error })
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

// Get specific token details
export async function getToken(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User
    const { tokenId } = req.params

    const token = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .first()

    if (!token) {
      res.status(404).json(createNotFoundErrorResponse("Token not found"))
      return
    }

    const contractorSpectrumIds = await convertContractorIdsToSpectrumIds(
      token.contractor_ids || [],
    )

    res.json(
      createResponse({
        id: token.id,
        name: token.name,
        description: token.description,
        scopes: token.scopes,
        contractor_spectrum_ids: contractorSpectrumIds,
        expires_at: token.expires_at,
        created_at: token.created_at,
        updated_at: token.updated_at,
        last_used_at: token.last_used_at,
      }),
    )
  } catch (error) {
    logger.error("Error getting token", { error })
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

// Update token (scopes, expiration, etc.)
export async function updateToken(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User
    const { tokenId } = req.params
    const { name, description, scopes, expires_at, contractor_spectrum_ids } =
      req.body

    // Check if token exists and belongs to user
    const existingToken = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .first()

    if (!existingToken) {
      res.status(404).json(createNotFoundErrorResponse("Token not found"))
      return
    }

    // Validate scopes if provided
    if (scopes && Array.isArray(scopes)) {
      // An edit may send back the token's existing scopes, which can include
      // retired ones: drop those rather than refuse the edit.
      const uniqueScopes = [...new Set(scopes as string[])].filter(
        (s) => !isRetiredScope(s),
      )
      if (uniqueScopes.length === 0) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "A token needs at least one scope",
            ),
          )
        return
      }

      const invalidScopes = uniqueScopes.filter(
        (scope: string) => !VALID_SCOPES.includes(scope as any),
      )
      if (invalidScopes.length > 0) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              `Invalid scopes: ${invalidScopes.join(", ")}`,
            ),
          )
        return
      }

      // Check for admin scopes
      const hasAdminScopes = uniqueScopes.some(
        (scope: string) => scope === "admin",
      )
      if (hasAdminScopes && !isSiteAdmin(user)) {
        res
          .status(403)
          .json(
            createErrorResponse(
              ErrorCode.FORBIDDEN,
              "Only admins can create tokens with admin scopes",
            ),
          )
        return
      }

      // Check for moderation scopes (only admins can create moderation tokens)
      const hasModerationScopes = uniqueScopes.some(
        (scope: string) =>
          scope === "moderation:read" || scope === "moderation:write",
      )
      if (hasModerationScopes && !isSiteAdmin(user)) {
        res
          .status(403)
          .json(
            createErrorResponse(
              ErrorCode.FORBIDDEN,
              "Only admins can create tokens with moderation scopes",
            ),
          )
        return
      }
    }

    // Validate contractor_spectrum_ids if provided
    let validatedContractorIds: string[] = existingToken.contractor_ids || []
    if (contractor_spectrum_ids !== undefined) {
      if (contractor_spectrum_ids === null) {
        validatedContractorIds = []
      } else if (!Array.isArray(contractor_spectrum_ids)) {
        res
          .status(400)
          .json(
            createErrorResponse(
              ErrorCode.VALIDATION_ERROR,
              "contractor_spectrum_ids must be an array or null",
            ),
          )
        return
      } else {
        validatedContractorIds = await convertSpectrumIdsToContractorIds(
          contractor_spectrum_ids,
        )

        if (validatedContractorIds.length !== contractor_spectrum_ids.length) {
          res
            .status(400)
            .json(
              createErrorResponse(
                ErrorCode.VALIDATION_ERROR,
                "One or more contractor spectrum IDs are invalid",
              ),
            )
          return
        }
      }
    }

    // Parse expiration date if provided
    let expiresAt: Date | null = existingToken.expires_at
    if (expires_at !== undefined) {
      if (expires_at === null) {
        expiresAt = null
      } else {
        const dateString = expires_at.endsWith("Z")
          ? expires_at
          : `${expires_at}Z`
        expiresAt = new Date(dateString)

        if (isNaN(expiresAt.getTime())) {
          res
            .status(400)
            .json(
              createErrorResponse(
                ErrorCode.VALIDATION_ERROR,
                "Invalid expiration date",
              ),
            )
          return
        }

        // Ensure the date is in the future (if being set)
        if (expiresAt <= new Date()) {
          res
            .status(400)
            .json(
              createErrorResponse(
                ErrorCode.VALIDATION_ERROR,
                "Expiration date must be in the future",
              ),
            )
          return
        }
      }
    }

    const nextScopes =
      scopes !== undefined
        ? [...new Set(scopes as string[])].filter((s) => !isRetiredScope(s))
        : (existingToken.scopes as string[])
    const grant =
      scopes !== undefined || expires_at !== undefined
        ? await adminTokenGrant(req, res, nextScopes, expiresAt)
        : { mfaAt: undefined }
    if (!grant) return

    // Update token
    const [updatedToken] = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .update({
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(scopes !== undefined && {
          scopes: [...new Set(scopes as string[])].filter((s) => !isRetiredScope(s)),
        }),
        ...(contractor_spectrum_ids !== undefined && {
          contractor_ids: validatedContractorIds,
        }),
        ...(expires_at !== undefined && { expires_at: expiresAt }),
        ...(grant.mfaAt !== undefined && { mfa_at: grant.mfaAt }),
        updated_at: new Date(),
      })
      .returning("*")

    if (grant.mfaAt) {
      await recordAdminTokenGrant(req, updatedToken.id, "updated", nextScopes, expiresAt)
    }

    const contractorSpectrumIds = await convertContractorIdsToSpectrumIds(
      updatedToken.contractor_ids || [],
    )

    res.json(
      createResponse({
        id: updatedToken.id,
        name: updatedToken.name,
        description: updatedToken.description,
        scopes: updatedToken.scopes,
        contractor_spectrum_ids: contractorSpectrumIds,
        expires_at: updatedToken.expires_at,
        created_at: updatedToken.created_at,
        updated_at: updatedToken.updated_at,
      }),
    )
  } catch (error) {
    logger.error("Error updating token", { error })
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

// Revoke token
export async function revokeToken(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User
    const { tokenId } = req.params

    const token = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .where("user_id", user.user_id)
      .first()

    if (!token) {
      res.status(404).json(createNotFoundErrorResponse("Token not found"))
      return
    }

    // Soft-delete: set revoked_at timestamp for audit trail
    await database
      .knex("api_tokens")
      .where("id", tokenId)
      .update({ revoked_at: new Date(), updated_at: new Date() })

    res.json(createResponse({ message: "Token revoked successfully" }))
  } catch (error) {
    logger.error("Error revoking token", { error })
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

// Extend token expiration
export async function extendToken(req: Request, res: Response): Promise<void> {
  try {
    const user = req.user! as User
    const { tokenId } = req.params
    const { expires_at } = req.body

    const token = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .first()

    if (!token) {
      res.status(404).json(createNotFoundErrorResponse("Token not found"))
      return
    }

    if (!expires_at) {
      res
        .status(400)
        .json(
          createErrorResponse(
            ErrorCode.VALIDATION_ERROR,
            "expires_at is required",
          ),
        )
      return
    }

    const dateString = expires_at.endsWith("Z") ? expires_at : `${expires_at}Z`
    const expiresAt = new Date(dateString)

    if (isNaN(expiresAt.getTime())) {
      res.status(400).json(createErrorResponse(ErrorCode.VALIDATION_ERROR, "Invalid expiration date"))
      return
    }

    if (expiresAt <= new Date()) {
      res
        .status(400)
        .json(createErrorResponse(ErrorCode.VALIDATION_ERROR, "Expiration date must be in the future"))
      return
    }

    const grant = await adminTokenGrant(req, res, token.scopes, expiresAt)
    if (!grant) return

    await database.knex("api_tokens").where("id", tokenId).update({
      expires_at: expiresAt,
      mfa_at: grant.mfaAt,
      updated_at: new Date(),
    })
    if (grant.mfaAt) {
      await recordAdminTokenGrant(req, tokenId, "extended", token.scopes, expiresAt)
    }

    res.json(createResponse({ message: "Token expiration extended" }))
  } catch (error) {
    logger.error("Error extending token", { error })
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

// Get token usage statistics
export async function getTokenStats(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const user = req.user! as User
    const { tokenId } = req.params

    const token = await database
      .knex("api_tokens")
      .where("id", tokenId)
      .where("user_id", user.user_id)
      .whereNull("revoked_at")
      .first()

    if (!token) {
      res.status(404).json(createNotFoundErrorResponse("Token not found"))
      return
    }

    // Get usage stats (last_used_at, created_at, etc.)
    res.json(
      createResponse({
        id: token.id,
        name: token.name,
        created_at: token.created_at,
        last_used_at: token.last_used_at,
        expires_at: token.expires_at,
      }),
    )
  } catch (error) {
    logger.error("Error getting token stats", { error })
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

/**
 * Get available scopes for the current user
 * Returns scopes filtered based on user role
 */
export async function getAvailableScopes(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const user = req.user! as User

    const allScopes = [...VALID_SCOPES]

    // Filter scopes based on user role
    const availableScopes =
      isSiteAdmin(user)
        ? allScopes
        : allScopes.filter(
            (scope) => !isAdminOnlyScope(scope),
          )

    res.json(createResponse({ scopes: availableScopes }))
  } catch (error) {
    logger.error("Error getting available scopes", { error })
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
