import { describe, it, expect, vi } from "vitest"
import type { Server } from "socket.io"

// websocket.ts's real dependencies load the CDN, rate limiters and the
// database at import; every test injects its own (WebsocketDeps).
vi.mock("../../api/routes/v1/chats/database.js", () => ({}))
vi.mock("../../api/routes/v1/chats/middleware.js", () => ({}))
vi.mock("../../api/middleware/whitelabel-membership.js", () => ({}))

const { WebsocketMessagingServer } = await import("./websocket.js")
type WebsocketDeps = import("./websocket.js").WebsocketDeps
import { socketChatScope, type SocketChatScope } from "./socket-scope.js"

// FRONTEND_URL / BACKEND_URL are unset in tests: the main site is
// http://localhost:5173.
const MAIN = "http://localhost:5173"
const STOREFRONT = "https://itc.sc-market.space"

type Handler = (arg?: unknown) => unknown

function fakeSocket(origin: string | undefined) {
  const handlers = new Map<string, Handler>()
  const socket = {
    handshake: { headers: origin ? { origin } : {} },
    request: { user: { user_id: "u1" } },
    joined: [] as string[],
    disconnected: false,
    on: (event: string, fn: Handler) => handlers.set(event, fn),
    join: (room: string) => socket.joined.push(room),
    leave: vi.fn(),
    disconnect: () => {
      socket.disconnected = true
    },
    emit: (event: string, arg: unknown) => handlers.get(event)?.(arg),
  }
  return socket
}

function setup(scope: SocketChatScope, overrides: Partial<WebsocketDeps> = {}) {
  let onConnection: Handler = () => undefined
  const io = {
    on: (_event: string, fn: Handler) => {
      onConnection = fn
    },
  } as unknown as Server
  const deps: Partial<WebsocketDeps> = {
    scopeFor: async () => scope,
    chatBelongsToOrg: async (chatId) => chatId === "org-chat",
    isOriginAllowed: async () => true,
    getChatByParticipant: async () =>
      [{ chat_id: "dm" }, { chat_id: "org-chat" }] as never,
    getChat: async (where) => ({ chat_id: where.chat_id }) as never,
    canViewChat: async () => ({ result: true }) as never,
    ...overrides,
  }
  const server = new WebsocketMessagingServer(deps)
  server.initialize(io)
  return (origin: string | undefined) => {
    const socket = fakeSocket(origin)
    onConnection(socket)
    return socket
  }
}

const flush = () => new Promise((r) => setTimeout(r, 0))

describe("socketChatScope", () => {
  it("is all for the main site and for handshakes naming no origin", async () => {
    const siteFor = vi.fn()
    expect(await socketChatScope(MAIN, siteFor)).toEqual({ kind: "all" })
    expect(await socketChatScope(undefined, siteFor)).toEqual({ kind: "all" })
    expect(siteFor).not.toHaveBeenCalled()
  })

  it("is the host's org for a storefront host, none for another custom origin", async () => {
    const siteFor = async (h: string) =>
      h === "itc.sc-market.space" ? { contractor_id: "c-itc" } : null
    expect(await socketChatScope(STOREFRONT, siteFor)).toEqual({
      kind: "org",
      contractorId: "c-itc",
      origin: STOREFRONT,
    })
    expect(
      await socketChatScope("https://premium.example.com", siteFor),
    ).toEqual({
      kind: "none",
      origin: "https://premium.example.com",
    })
  })
})

describe("WebsocketMessagingServer origin policy", () => {
  it("auto-joins every chat of the user on the main site", async () => {
    const connect = setup({ kind: "all" })
    const socket = connect(MAIN)
    await flush()
    expect(socket.joined).toEqual(["dm", "org-chat"])
  })

  it("on a storefront host joins only that org's offer/order chats, on request", async () => {
    const connect = setup({
      kind: "org",
      contractorId: "c-itc",
      origin: STOREFRONT,
    })
    const socket = connect(STOREFRONT)
    await flush()
    expect(socket.joined).toEqual([])

    await socket.emit("clientJoinRoom", { chat_id: "dm" })
    expect(socket.joined).toEqual([])
    await socket.emit("clientJoinRoom", { chat_id: "org-chat" })
    expect(socket.joined).toEqual(["org-chat"])
  })

  it("still needs can_view_chat on a storefront host", async () => {
    const connect = setup(
      { kind: "org", contractorId: "c-itc", origin: STOREFRONT },
      { canViewChat: async () => ({ result: false }) as never },
    )
    const socket = connect(STOREFRONT)
    await socket.emit("clientJoinRoom", { chat_id: "org-chat" })
    expect(socket.joined).toEqual([])
  })

  it("joins nothing from a custom origin that is no storefront host", async () => {
    const connect = setup({
      kind: "none",
      origin: "https://premium.example.com",
    })
    const socket = connect("https://premium.example.com")
    await flush()
    await socket.emit("clientJoinRoom", { chat_id: "org-chat" })
    expect(socket.joined).toEqual([])
  })

  it("disconnects a storefront socket whose host was revoked since the handshake", async () => {
    const connect = setup(
      { kind: "org", contractorId: "c-itc", origin: STOREFRONT },
      { isOriginAllowed: async () => false },
    )
    const socket = connect(STOREFRONT)
    await socket.emit("clientJoinRoom", { chat_id: "org-chat" })
    expect(socket.disconnected).toBe(true)
    expect(socket.joined).toEqual([])
  })

  it("joins nothing when the scope lookup fails", async () => {
    const connect = setup(
      { kind: "all" },
      { scopeFor: async () => Promise.reject(new Error("db")) },
    )
    const socket = connect(STOREFRONT)
    await flush()
    await socket.emit("clientJoinRoom", { chat_id: "org-chat" })
    expect(socket.joined).toEqual([])
  })
})

describe("disconnectOrigin", () => {
  it("closes only the sockets of the revoked origin", async () => {
    const server = new WebsocketMessagingServer()
    const a = {
      handshake: { headers: { origin: "https://ITC.sc-market.space" } },
      disconnect: vi.fn(),
    }
    const b = { handshake: { headers: { origin: MAIN } }, disconnect: vi.fn() }
    const c = { handshake: { headers: {} }, disconnect: vi.fn() }
    server.io = { fetchSockets: async () => [a, b, c] } as unknown as Server
    expect(await server.disconnectOrigin(STOREFRONT)).toBe(1)
    expect(a.disconnect).toHaveBeenCalledWith(true)
    expect(b.disconnect).not.toHaveBeenCalled()
    expect(c.disconnect).not.toHaveBeenCalled()
  })

  it("is a no-op before initialize", async () => {
    expect(
      await new WebsocketMessagingServer().disconnectOrigin(STOREFRONT),
    ).toBe(0)
  })
})
