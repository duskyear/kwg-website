import { describe, expect, it } from "vitest";

import { getAdminRouteRedirectPath } from "./guard";

describe("getAdminRouteRedirectPath", () => {
  it("redirects anonymous users to login", () => {
    expect(getAdminRouteRedirectPath("/admin/products", false, false)).toBe(
      "/admin/login",
    );
  });

  it("allows anonymous users to view the login page", () => {
    expect(getAdminRouteRedirectPath("/admin/login", false, false)).toBeNull();
  });

  it("redirects allowed users away from login", () => {
    expect(getAdminRouteRedirectPath("/admin/login", true, true)).toBe("/admin");
  });
});
