import { createAccessControl } from "better-auth/plugins/access";

/**
 * Central access-control definition (Better Auth `createAccessControl`).
 *
 * Domain statements follow the feature-slice model:
 *   agent / tool / skill / provider / run
 *
 * The `user` and `session` statements mirror Better Auth's admin-plugin
 * built-ins (v1.6: user ban/create/delete/get/impersonate/…, session
 * list/revoke/delete). They MUST stay in sync with the admin plugin, whose
 * endpoints check e.g. `{ user: ["set-role"] }` — a custom `ac` replaces the
 * default statements, so admin routes would break without them.
 *
 * `user: "manage"` is the app-level meta permission that guards the admin
 * area (see requireAdmin in guard.ts).
 */
export const statements = {
  agent: ["create", "read", "update", "delete", "run"],
  tool: ["create", "read", "update", "delete"],
  skill: ["create", "read", "update", "delete"],
  provider: ["create", "read", "update", "delete"],
  run: ["read"],
  user: [
    "manage",
    "create",
    "list",
    "set-role",
    "ban",
    "impersonate",
    "impersonate-admins",
    "delete",
    "set-password",
    "get",
    "update",
  ],
  session: ["list", "revoke", "delete"],
} as const;

export const ac = createAccessControl(statements);

/** admin — all permissions. */
export const adminRole = ac.newRole({
  agent: ["create", "read", "update", "delete", "run"],
  tool: ["create", "read", "update", "delete"],
  skill: ["create", "read", "update", "delete"],
  provider: ["create", "read", "update", "delete"],
  run: ["read"],
  user: [
    "manage",
    "create",
    "list",
    "set-role",
    "ban",
    "impersonate",
    "impersonate-admins",
    "delete",
    "set-password",
    "get",
    "update",
  ],
  session: ["list", "revoke", "delete"],
});

/** user — full CRUD on domain resources, but NOT user management. */
export const userRole = ac.newRole({
  agent: ["create", "read", "update", "delete", "run"],
  tool: ["create", "read", "update", "delete"],
  skill: ["create", "read", "update", "delete"],
  provider: ["create", "read", "update", "delete"],
  run: ["read"],
});

/** viewer — read-only on domain resources. */
export const viewerRole = ac.newRole({
  agent: ["read"],
  tool: ["read"],
  skill: ["read"],
  provider: ["read"],
  run: ["read"],
});

export const roles = {
  admin: adminRole,
  user: userRole,
  viewer: viewerRole,
} as const;
