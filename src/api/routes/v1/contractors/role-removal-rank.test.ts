/**
 * Removing a member's role uses the same rank rule as assigning one: the
 * actor's top role must be above the role (can_manage_role), so officers of
 * the same rank can't strip each other's roles (security review 2026-12, Info).
 */

import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Mock } from "vitest"
import type { Request, Response } from "express"

type Role = { role_id: string; position: number }
const fixtures = vi.hoisted(() => {
  const owner = { role_id: "owner", position: 0 }
  const officer = { role_id: "officer", position: 1 }
  const logistics = { role_id: "logistics", position: 2 }
  return {
    rolesFixture: { owner, officer, logistics } as Record<string, Role>,
    memberRolesFixture: {
      owner: [owner],
      "officer-a": [officer],
      "officer-b": [officer, logistics],
    } as Record<string, Role[]>,
  }
})
const { rolesFixture, memberRolesFixture } = fixtures

vi.mock("../../../../clients/cdn/cdn.js", () => ({
  cdn: { getFileLinkResource: vi.fn() },
  external_resource_regex: /^$/,
}))
vi.mock("../../../../clients/database/knex-db.js", () => ({
  database: { knex: vi.fn() },
  getKnex: vi.fn(),
}))
vi.mock("../../../../clients/database/transaction.js", () => ({
  withTransaction: vi.fn(async (fn: (trx: unknown) => unknown) => fn({})),
}))
vi.mock("./database.js", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  getMemberRoles: vi.fn(),
  getContractorRole: vi.fn(),
  removeContractorMemberRoles: vi.fn(),
}))
vi.mock("../profiles/database.js", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  findUser: vi.fn(async ({ username }: { username: string }) => ({
    user_id: username,
    username,
  })),
}))
// Rank helpers over the fixture positions (same rules as util/permissions).
vi.mock("../util/permissions.js", async (importOriginal) => {
  const top = (user_id: string) =>
    Math.min(...(memberRolesFixture[user_id] ?? []).map((r) => r.position))
  return {
    ...(await importOriginal<Record<string, unknown>>()),
    is_member: vi.fn(async () => true),
    outranks: vi.fn(
      async (_org: string, lower: string, higher: string) =>
        top(lower) < top(higher),
    ),
    can_manage_role: vi.fn(
      async (_org: string, role_id: string, user_id: string) =>
        top(user_id) < rolesFixture[role_id].position,
    ),
  }
})
vi.mock("../../../../services/audit-log/audit-log.service.js", () => ({
  auditLogService: { record: vi.fn() },
}))

const contractorDb = await import("./database.js")
const { delete_spectrum_id_roles_role_id_members_username } =
  await import("./controller.js")

const roles = rolesFixture
const memberRoles = memberRolesFixture

function res() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response & { status: Mock }
}

async function removeRole(actor: string, target: string, role_id: string) {
  const r = res()
  await delete_spectrum_id_roles_role_id_members_username(
    {
      user: { user_id: actor, role: "user" },
      contractor: {
        contractor_id: "org",
        owner_role: "owner",
        default_role: "member",
      },
      params: { username: target, role_id },
    } as unknown as Request,
    r,
    vi.fn(),
  )
  return r
}

beforeEach(() => {
  vi.clearAllMocks()
  ;(contractorDb.getMemberRoles as Mock).mockImplementation(
    async (_org: string, user_id: string) => memberRoles[user_id] ?? [],
  )
  ;(contractorDb.getContractorRole as Mock).mockImplementation(
    async ({ role_id }: { role_id: string }) => roles[role_id],
  )
})

describe("removing a member's role", () => {
  it("refuses an officer removing the shared officer role from a peer", async () => {
    const r = await removeRole("officer-a", "officer-b", "officer")
    expect(r.status).toHaveBeenCalledWith(403)
    expect(contractorDb.removeContractorMemberRoles).not.toHaveBeenCalled()
  })

  it("lets a higher rank remove the role", async () => {
    const r = await removeRole("owner", "officer-b", "officer")
    expect(r.status).not.toHaveBeenCalled()
    expect(contractorDb.removeContractorMemberRoles).toHaveBeenCalled()
  })
})
