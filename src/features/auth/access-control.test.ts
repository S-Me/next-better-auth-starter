import { describe, expect, it } from "vitest";
import {
  ac,
  adminRole,
  roles,
  statements,
  userRole,
  viewerRole,
} from "./access-control";
import { hasPermission } from "./permissions";
import type { Permission } from "./types";

const ALL: Permission = Object.fromEntries(
  Object.entries(statements).map(([resource, actions]) => [resource, [...actions]]),
) as Permission;

describe("statements", () => {
  it("exposes the domain statements from the spec", () => {
    expect(statements.agent).toEqual(
      expect.arrayContaining(["create", "read", "update", "delete", "run"]),
    );
    expect(statements.tool).toEqual(
      expect.arrayContaining(["create", "read", "update", "delete"]),
    );
    expect(statements.skill).toEqual(
      expect.arrayContaining(["create", "read", "update", "delete"]),
    );
    expect(statements.provider).toEqual(
      expect.arrayContaining(["create", "read", "update", "delete"]),
    );
    expect(statements.run).toEqual(["read"]);
    expect(statements.user).toContain("manage");
  });

  it("keeps the Better Auth admin-plugin built-ins for admin routes", () => {
    // The admin plugin checks these statements internally; without them
    // admin endpoints would return 403 once a custom `ac` is passed.
    for (const action of [
      "create",
      "list",
      "set-role",
      "ban",
      "impersonate",
      "delete",
      "set-password",
      "get",
      "update",
    ]) {
      expect(statements.user).toContain(action);
    }
    for (const action of ["list", "revoke", "delete"]) {
      expect(statements.session).toContain(action);
    }
  });
});

describe("role matrix", () => {
  it("admin: all permissions", () => {
    expect(adminRole.authorize(ALL).success).toBe(true);
    expect(roles.admin.authorize({ user: ["manage"] }).success).toBe(true);
    expect(roles.admin.authorize({ agent: ["run"] }).success).toBe(true);
    expect(roles.admin.authorize({ session: ["revoke"] }).success).toBe(true);
  });

  it("user: full domain access but NOT user management", () => {
    expect(roles.user.authorize({ agent: ["create", "run"] }).success).toBe(true);
    expect(roles.user.authorize({ tool: ["create", "update"] }).success).toBe(true);
    expect(roles.user.authorize({ skill: ["create", "delete"] }).success).toBe(true);
    expect(roles.user.authorize({ provider: ["create", "delete"] }).success).toBe(true);
    expect(roles.user.authorize({ run: ["read"] }).success).toBe(true);

    expect(roles.user.authorize({ user: ["manage"] }).success).toBe(false);
    expect(roles.user.authorize({ user: ["list"] }).success).toBe(false);
    expect(roles.user.authorize({ session: ["list"] }).success).toBe(false);
  });

  it("viewer: read-only on domain resources", () => {
    expect(roles.viewer.authorize({ agent: ["read"] }).success).toBe(true);
    expect(roles.viewer.authorize({ tool: ["read"] }).success).toBe(true);
    expect(roles.viewer.authorize({ skill: ["read"] }).success).toBe(true);
    expect(roles.viewer.authorize({ provider: ["read"] }).success).toBe(true);
    expect(roles.viewer.authorize({ run: ["read"] }).success).toBe(true);

    expect(roles.viewer.authorize({ agent: ["create"] }).success).toBe(false);
    expect(roles.viewer.authorize({ agent: ["run"] }).success).toBe(false);
    expect(roles.viewer.authorize({ tool: ["update"] }).success).toBe(false);
    expect(roles.viewer.authorize({ user: ["manage"] }).success).toBe(false);
  });

  it("every role definition lives in the roles map used by the admin plugin", () => {
    for (const key of ["admin", "user", "viewer"]) {
      expect(roles).toHaveProperty(key);
    }
    expect(ac.newRole).toBeTypeOf("function");
  });
});

describe("hasPermission", () => {
  it("checks permissions per role name", () => {
    expect(hasPermission("admin", { user: ["manage"] })).toBe(true);
    expect(hasPermission("user", { agent: ["create"] })).toBe(true);
    expect(hasPermission("user", { user: ["manage"] })).toBe(false);
    expect(hasPermission("viewer", { agent: ["read"] })).toBe(true);
    expect(hasPermission("viewer", { agent: ["create"] })).toBe(false);
  });

  it("supports Better Auth's comma-separated multi-role strings", () => {
    expect(hasPermission("user,admin", { user: ["manage"] })).toBe(true);
    expect(hasPermission("viewer,viewer", { tool: ["read"] })).toBe(true);
    expect(hasPermission("viewer,viewer", { tool: ["create"] })).toBe(false);
  });

  it("falls back to the default role when unset", () => {
    expect(hasPermission(undefined, { agent: ["create"] })).toBe(true);
    expect(hasPermission(undefined, { user: ["manage"] })).toBe(false);
  });
});
