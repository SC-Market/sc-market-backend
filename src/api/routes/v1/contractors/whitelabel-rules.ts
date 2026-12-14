import { validateRedirectPath } from "../../../util/oauth-state.js"

/**
 * "Require org membership" only means something on an Internal (login
 * required) site: a Public site lets anyone browse. Store it off for Public
 * so the saved config matches what visitors get.
 */
export function effectiveRequireMembership(
  focusMode: string,
  requireMembership: boolean,
): boolean {
  return focusMode === "internal" && !!requireMembership
}

/**
 * A sidebar link target: a path on this site, checked like homepage_path
 * (validateRedirectPath refuses "//host", "/\\host" and control characters,
 * which a router Link would open as an external URL), or an https:// URL.
 */
export function isValidSidebarCustomPath(path: unknown): boolean {
  if (typeof path !== "string" || path.length > 2048) return false
  if (path.startsWith("/")) return validateRedirectPath(path)
  if (!path.startsWith("https://")) return false
  try {
    return new URL(path).protocol === "https:"
  } catch {
    return false
  }
}
