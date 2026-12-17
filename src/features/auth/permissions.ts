import { roles } from "./access-control";
import type { Permission, Role } from "./types";

/**
 * Pure permission helpers — safe to import from client and server code
 * (no db/auth/network access). For server-side request guards use
 * `requireSession` / `requirePermission` / `requireAdmin` from guard.ts.
 */

/** Structural shape needed from a Better Auth role for permission checks. */
type AuthorizableRole = {
  authorize: (request: Permission) => { success: boolean };
};

/** Resolve a role definition by key ("admin", "user", "viewer", …). */
function resolveRole(roleKey: string): AuthorizableRole | undefined {
  // The three roles have different statement subsets, so the lookup map is
  // normalized to the structural AuthorizableRole shape.
  const roleMap = roles as unknown as Record<string, AuthorizableRole>;
  return roleMap[roleKey];
}

/**
 * Check whether a role (or comma-separated role list, matching Better Auth's
 * multi-role storage) is granted a permission such as `{ agent: ["create"] }`.
 * Unknown or missing roles fall back to the default role ("user").
 */
export function hasPermission(
  role: Role | string | string[] | null | undefined,
  permission: Permission,
): boolean {
  const roleKeys = (Array.isArray(role) ? role : (role ?? "user").split(","))
    .map((key) => key.trim())
    .filter(Boolean);

  if (roleKeys.length === 0) roleKeys.push("user");

  return roleKeys.some(
    (key) => resolveRole(key)?.authorize(permission).success ?? false,
  );
}

/** Alias kept for readability at call sites ("can the role access X?"). */
export const canAccess = hasPermission;
