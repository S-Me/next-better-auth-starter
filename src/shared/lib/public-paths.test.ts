import { describe, expect, it } from "vitest";
import { isPublicPath } from "./public-paths";

describe("isPublicPath", () => {
  it("treats the landing page as public", () => {
    expect(isPublicPath("/")).toBe(true);
  });

  it("treats auth pages as public", () => {
    expect(isPublicPath("/login")).toBe(true);
    expect(isPublicPath("/register")).toBe(true);
    expect(isPublicPath("/api/auth/sign-in")).toBe(true);
  });

  it("treats docs prefixes as public", () => {
    expect(isPublicPath("/docs/getting-started")).toBe(true);
  });

  it("treats protected routes as non-public", () => {
    expect(isPublicPath("/dashboard")).toBe(false);
    expect(isPublicPath("/admin/users")).toBe(false);
    expect(isPublicPath("/api/admin/users")).toBe(false);
  });
});
