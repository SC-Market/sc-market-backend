/**
 * Listings that can no longer change.
 *
 * - sold: final. An auction was won, or the seller marked it sold. A sold
 *   listing is never restocked, edited, reactivated or archived.
 * - cancelled: archived by the seller (DELETE /listings/{id}).
 *
 * Neither takes edits, photos or stock changes (new lots, lot edits, lots
 * listed onto it). A seller can still take an unsold lot back into their
 * inventory (POST /inventory/{lotId}/unlist): that never adds stock.
 */
export const LOCKED_LISTING_STATUSES = ["sold", "cancelled"] as const

export type LockedListingStatus = (typeof LOCKED_LISTING_STATUSES)[number]

export function isListingLocked(status: string): status is LockedListingStatus {
  return (LOCKED_LISTING_STATUSES as readonly string[]).includes(status)
}

/** "Listings with status 'sold' cannot be changed" */
export function lockedListingMessage(status: LockedListingStatus): string {
  return `Listings with status '${status}' cannot be changed`
}
