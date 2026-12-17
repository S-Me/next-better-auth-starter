/**
 * Auth feature types — shared between client and server code.
 * Keep this module free of server-only imports.
 */

/** Application roles backed by Better Auth's admin plugin. */
export type Role = "admin" | "user" | "viewer";

/**
 * A permission request checked against role statements, e.g.
 * `{ agent: ["create"] }` or `{ tool: ["read", "update"] }`.
 */
export type Permission = {
  [K in keyof typeof import("./access-control").statements]?: Array<
    (typeof import("./access-control").statements)[K][number]
  >;
};

/** The Better Auth session user, including admin-plugin role fields. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  emailVerified?: boolean;
  image?: string | null;
  role?: string;
  banned?: boolean | null;
  banReason?: string | null;
  banExpires?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

/** Result shape used by the login/register server actions. */
export type ActionResult<T = unknown> = {
  success: { reason: string } | null;
  error: { reason: string } | null;
  data?: T;
};
