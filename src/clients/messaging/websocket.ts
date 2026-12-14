import { Server, type Socket } from "socket.io"
import { Request } from "express"
import { MessageBody, User } from "../../api/routes/v1/api-models.js"
import * as chatDb from "../../api/routes/v1/chats/database.js"
import { can_view_chat } from "../../api/routes/v1/chats/middleware.js"
import { isOriginAllowedAsync } from "../../api/util/allowed-origins.js"
import { getSiteAccessForHostname } from "../../api/middleware/whitelabel-membership.js"
import logger from "../../logger/logger.js"
import {
  chatBelongsToOrg,
  socketChatScope,
  type SocketChatScope,
} from "./socket-scope.js"

export type MessageType = MessageBody & { author: string | null }

export interface WebsocketDeps {
  scopeFor: (origin: string | undefined) => Promise<SocketChatScope>
  chatBelongsToOrg: (chatId: string, contractorId: string) => Promise<boolean>
  isOriginAllowed: (origin: string) => Promise<boolean>
  getChatByParticipant: typeof chatDb.getChatByParticipant
  getChat: typeof chatDb.getChat
  canViewChat: typeof can_view_chat
}

// Arrows, so nothing is read at import time (these modules import each
// other in cycles).
const defaultDeps: WebsocketDeps = {
  scopeFor: (origin) => socketChatScope(origin, getSiteAccessForHostname),
  chatBelongsToOrg: (chatId, contractorId) =>
    chatBelongsToOrg(chatId, contractorId),
  isOriginAllowed: (origin) => isOriginAllowedAsync(origin),
  getChatByParticipant: (userId) => chatDb.getChatByParticipant(userId),
  getChat: (where) => chatDb.getChat(where),
  canViewChat: (user, chat) => can_view_chat(user, chat),
}

function handshakeOrigin(socket: Socket): string | undefined {
  const origin = socket.handshake.headers.origin
  return typeof origin === "string" ? origin.toLowerCase() : undefined
}

export class WebsocketMessagingServer {
  io!: Server
  private deps: WebsocketDeps

  constructor(deps: Partial<WebsocketDeps> = {}) {
    this.deps = { ...defaultDeps, ...deps }
  }

  initialize(io: Server) {
    this.io = io
    const deps = this.deps
    io.on("connection", (socket) => {
      const user = (socket.request as Request).user as User
      const user_id = user.user_id
      // Custom origins (storefront hosts) get only their org's chats:
      // socket-scope.ts.
      const scope = deps
        .scopeFor(handshakeOrigin(socket))
        .catch((): SocketChatScope => ({ kind: "none", origin: "" }))

      socket.on("clientJoinRoom", async (chatInfo: { chat_id: string }) => {
        try {
          const s = await scope
          if (s.kind === "none") return
          if (s.kind === "org") {
            // A host revoked since the handshake loses its socket.
            if (!(await deps.isOriginAllowed(s.origin))) {
              socket.disconnect(true)
              return
            }
            if (
              !(await deps.chatBelongsToOrg(chatInfo.chat_id, s.contractorId))
            )
              return
          }
          const chat = await deps.getChat({ chat_id: chatInfo.chat_id })
          const { result: can_view } = await deps.canViewChat(user, chat)
          if (can_view) socket.join(chatInfo.chat_id)
        } catch (error) {
          logger.debug(
            `Failed to join chat room ${chatInfo?.chat_id}: ${error}`,
          )
        }
      })

      socket.on("clientLeaveRoom", (chatInfo: { chat_id: string }) => {
        socket.leave(chatInfo.chat_id)
      })

      void (async () => {
        try {
          if ((await scope).kind !== "all") return
          const chats = await deps.getChatByParticipant(user_id)
          chats.forEach((chat) => {
            socket.join(chat.chat_id)
          })
        } catch (error) {
          logger.debug(`Failed to get chats for user ${user_id}: ${error}`)
        }
      })()
    })
  }

  emitMessage(message: MessageType) {
    if (this.io) {
      this.io.to(message.chat_id).emit("serverMessage", message)
    }
  }

  /**
   * Close every open socket whose handshake came from `origin` (a storefront
   * host that was revoked or changed). Returns how many were closed. Only
   * this process's sockets: other processes close theirs on the next room
   * join (the origin is re-checked there).
   */
  async disconnectOrigin(origin: string): Promise<number> {
    if (!this.io) return 0
    const target = origin.toLowerCase()
    let closed = 0
    for (const socket of await this.io.fetchSockets()) {
      const o = socket.handshake.headers.origin
      if (typeof o === "string" && o.toLowerCase() === target) {
        socket.disconnect(true)
        closed++
      }
    }
    return closed
  }
}

export const chatServer = new WebsocketMessagingServer()
