/**
 * What a storefront host losing its grant (revoke, or a domain change) must
 * cut right away in this process (security review 2026-12, F-SF6):
 * - the CORS / CSRF custom-domain cache (other processes: within 60 s),
 * - the white-label site cache (other processes: within 30 s),
 * - open Socket.IO connections from that host (other processes: on their
 *   next room join, see clients/messaging/websocket.ts).
 *
 * Not done here, by hand in Cloudflare: remove the Pages custom domain and
 * the DNS record (docs/storefront-grants.md).
 */
import { invalidateCustomDomainCache } from "../../api/util/allowed-origins.js"
import { clearWhiteLabelSiteCache } from "../../api/middleware/whitelabel-membership.js"
import { chatServer } from "../../clients/messaging/websocket.js"
import logger from "../../logger/logger.js"

/** Call after a grant, domain change or revoke; `previousDomain` is the host that lost its grant, if any. */
export async function afterStorefrontDomainChange(
  previousDomain: string | null | undefined,
  newDomain: string | null | undefined,
  deps: {
    invalidate?: () => void
    clearSiteCache?: () => void
    disconnectOrigin?: (origin: string) => Promise<number>
  } = {},
): Promise<void> {
  const invalidate = deps.invalidate ?? invalidateCustomDomainCache
  const clearSiteCache = deps.clearSiteCache ?? clearWhiteLabelSiteCache
  const disconnectOrigin =
    deps.disconnectOrigin ?? ((o: string) => chatServer.disconnectOrigin(o))
  invalidate()
  clearSiteCache()
  const old = previousDomain?.trim().toLowerCase()
  if (!old || old === newDomain?.trim().toLowerCase()) return
  try {
    const closed = await disconnectOrigin(`https://${old}`)
    if (closed > 0) {
      logger.info("[storefront] closed sockets of a revoked host", {
        host: old,
        closed,
      })
    }
  } catch (error) {
    logger.warn("[storefront] failed to close sockets of a revoked host", {
      host: old,
      error,
    })
  }
}
