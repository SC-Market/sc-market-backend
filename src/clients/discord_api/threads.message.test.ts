/**
 * POST /threads/message (the bot relays Discord thread messages into the
 * order chat) only accepts messages from a linked party to the order or
 * offer (security review 2026-12, L11).
 */

import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Mock } from "vitest"
import express from "express"
import request from "supertest"

vi.mock("../database/knex-db.js", async () =>
  (await import("../../test-utils/mock-knex-db.js")).mockKnexDb(),
)
vi.mock("../cdn/cdn.js", () => ({
  cdn: { getFileLinkResource: vi.fn() },
  external_resource_regex: /^$/,
}))
vi.mock("../../api/routes/v1/orders/database.js", () => ({
  getOrder: vi.fn(),
}))
vi.mock("../../api/routes/v1/offers/database.js", () => ({
  getOfferSessions: vi.fn(async () => []),
}))
vi.mock("../../api/routes/v1/chats/database.js", () => ({
  getChat: vi.fn(async () => ({ chat_id: "chat-1" })),
  insertMessage: vi.fn(async (m: object) => ({ message_id: "m1", ...m })),
}))
vi.mock("../../api/routes/v1/chats/serializers.js", () => ({
  serializeMessage: vi.fn(async (m: object) => m),
}))
vi.mock("../../api/routes/v1/market/database.js", () => ({
  upsertDailyActivity: vi.fn(),
}))
vi.mock("../../api/routes/v1/profiles/database.js", () => ({
  getUserByDiscordId: vi.fn(),
}))
vi.mock("../../api/routes/v1/util/permissions.js", () => ({
  has_permission: vi.fn(async () => false),
  is_member: vi.fn(async () => false),
}))
vi.mock("../messaging/websocket.js", () => ({
  chatServer: { emitMessage: vi.fn() },
}))
vi.mock("../../logger/logger.js", () => ({
  default: { info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() },
}))

const { threadRouter } = await import("./threads.js")
const orderDb = await import("../../api/routes/v1/orders/database.js")
const offerDb = await import("../../api/routes/v1/offers/database.js")
const chatDb = await import("../../api/routes/v1/chats/database.js")
const profileDb = await import("../../api/routes/v1/profiles/database.js")

const USERS: Record<string, { user_id: string; role: string }> = {
  "d-customer": { user_id: "customer", role: "user" },
  "d-stranger": { user_id: "stranger", role: "user" },
}

function app() {
  const a = express()
  a.use(express.json())
  a.use("/threads", threadRouter)
  return a
}

const send = (author_id: string) =>
  request(app())
    .post("/threads/message")
    .send({ author_id, thread_id: "thread-1", name: "Someone", content: "hi" })

beforeEach(() => {
  vi.clearAllMocks()
  ;(orderDb.getOrder as Mock).mockResolvedValue({
    order_id: "order-1",
    customer_id: "customer",
    assigned_id: "assignee",
    contractor_id: null,
    thread_id: "thread-1",
  })
  ;(profileDb.getUserByDiscordId as Mock).mockImplementation(
    async (id: string) => USERS[id] ?? null,
  )
})

describe("POST /threads/message", () => {
  it("refuses a linked server member who isn't party to the order", async () => {
    const res = await send("d-stranger")
    expect(res.status).toBe(403)
    expect(chatDb.insertMessage).not.toHaveBeenCalled()
  })

  it("refuses an unlinked Discord user (no anonymous relay)", async () => {
    const res = await send("d-unknown")
    expect(res.status).toBe(404)
    expect(chatDb.insertMessage).not.toHaveBeenCalled()
  })

  it("relays a message from the order's customer", async () => {
    const res = await send("d-customer")
    expect(res.status).toBe(200)
    expect(chatDb.insertMessage).toHaveBeenCalledWith({
      author: "customer",
      chat_id: "chat-1",
      content: "hi",
    })
  })

  it("applies the same rule to an offer session's thread", async () => {
    ;(orderDb.getOrder as Mock).mockRejectedValue(new Error("no order"))
    ;(offerDb.getOfferSessions as Mock).mockResolvedValue([
      {
        id: "session-1",
        customer_id: "customer",
        assigned_id: null,
        contractor_id: null,
      },
    ])
    expect((await send("d-stranger")).status).toBe(403)
    expect((await send("d-customer")).status).toBe(200)
    expect(chatDb.insertMessage).toHaveBeenCalledTimes(1)
  })
})
