/**
 * Which chat rooms a Socket.IO connection may join, by the Origin of its
 * handshake (security review 2026-12, F-SF2).
 *
 * The white-label frontend uses the socket on an org's storefront host for
 * the chat of an offer or an order it shows (useChatSocket joins the open
 * chat with "clientJoinRoom"); the visitor's messages page is handed off to
 * sc-market.space. So a connection from a custom origin:
 * - is not auto-joined to every chat the visitor is in, and
 * - may join only chats of an offer or order of the org that owns the host
 *   (orders.contractor_id / offer_sessions.contractor_id, or the owner of
 *   their shop), after the usual can_view_chat check.
 * A custom origin that is no storefront's host (PREMIUM_HOSTS, or a host
 * revoked since the handshake) joins nothing.
 *
 * The main site, and handshakes naming no origin, keep the full behaviour.
 */
import type { Knex } from "knex"
import { getKnex } from "../database/knex-db.js"
import { isMainSiteOrigin } from "../../api/util/allowed-origins.js"

export type SocketChatScope =
  | { kind: "all" }
  | { kind: "org"; contractorId: string; origin: string }
  | { kind: "none"; origin: string }

/** `site` resolves a storefront hostname to its org (null: not a storefront host). */
export async function socketChatScope(
  origin: string | undefined,
  siteFor: (hostname: string) => Promise<{ contractor_id: string } | null>,
): Promise<SocketChatScope> {
  if (!origin || isMainSiteOrigin(origin)) return { kind: "all" }
  let hostname: string
  try {
    hostname = new URL(origin).hostname
  } catch {
    return { kind: "none", origin }
  }
  const site = await siteFor(hostname)
  return site
    ? { kind: "org", contractorId: site.contractor_id, origin }
    : { kind: "none", origin }
}

/** Whether `chatId` is the chat of an offer or an order of `contractorId`. */
export async function chatBelongsToOrg(
  chatId: string,
  contractorId: string,
  db: Knex = getKnex(),
): Promise<boolean> {
  const row = await db("chats as c")
    .leftJoin("orders as o", "o.order_id", "c.order_id")
    .leftJoin("offer_sessions as s", "s.id", "c.session_id")
    .leftJoin("shops as sh", function () {
      this.on("sh.shop_id", "=", "o.shop_id").orOn(
        "sh.shop_id",
        "=",
        "s.shop_id",
      )
    })
    .where("c.chat_id", chatId)
    .andWhere((q) =>
      q
        .where("o.contractor_id", contractorId)
        .orWhere("s.contractor_id", contractorId)
        .orWhere("sh.owner_contractor_id", contractorId),
    )
    .first("c.chat_id")
  return !!row
}
