import "server-only";

import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { hasPermission } from "./permissions";
import { auth } from "./services/auth";
import type { Permission, SessionUser } from "./types";

/**
 * Server-only request guards for API routes and protected pages.
 *
 * Guards THROW GuardError so they compose cleanly:
 *  - in route handlers:   catch → `guardErrorResponse(error)` (JSON 401/403)
 *  - in pages/layouts:    catch → `redirect("/login")` or `notFound()`
 *
 * Ownership checks (resource.userId === user.id) stay inside each feature's
 * repository/service — guards only answer "who is calling and may they?".
 */

export class GuardError extends Error {
  constructor(
    public readonly status: 401 | 403,
    message: string,
  ) {
    super(message);
    this.name = "GuardError";
  }
}

/** Read the session user, or null when unauthenticated. Never throws for auth. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? (session.user as SessionUser) : null;
}

/** Require any authenticated user; throws GuardError(401) otherwise. */
export async function requireSession(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) {
    throw new GuardError(401, "Authentication required");
  }
  return user;
}

/**
 * Require an authenticated user holding a permission (e.g.
 * `{ agent: ["create"] }`); throws GuardError(401/403).
 */
export async function requirePermission(
  permission: Permission,
): Promise<SessionUser> {
  const user = await requireSession();
  if (!hasPermission(user.role, permission)) {
    throw new GuardError(
      403,
      "You do not have permission to perform this action",
    );
  }
  return user;
}

/** Require the `user: manage` permission (admin role only). */
export async function requireAdmin(): Promise<SessionUser> {
  return requirePermission({ user: ["manage"] });
}

/** Map a thrown GuardError to a JSON response; rethrows anything else. */
export function guardErrorResponse(error: unknown): NextResponse {
  if (error instanceof GuardError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  throw error;
}
