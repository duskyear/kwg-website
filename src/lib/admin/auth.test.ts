import { describe, expect, it } from "vitest";

import { getAdminRedirectPath, isAdminEmailAllowed } from "./auth";

describe("isAdminEmailAllowed", () => {
  it("accepts a whitelisted internal email", () => {
    expect(
      isAdminEmailAllowed("editor@kingwood.asia", [
        { email: "editor@kingwood.asia", is_active: true },
      ]),
    ).toBe(true);
  });

  it("rejects a missing whitelist entry", () => {
    expect(isAdminEmailAllowed("unknown@kingwood.asia", [])).toBe(false);
  });

  it("rejects inactive whitelist entries", () => {
    expect(
      isAdminEmailAllowed("editor@kingwood.asia", [
        { email: "editor@kingwood.asia", is_active: false },
      ]),
    ).toBe(false);
  });
});

describe("getAdminRedirectPath", () => {
  it("redirects anonymous users to login", () => {
    expect(getAdminRedirectPath({ hasSession: false, isAllowed: false })).toBe(
      "/admin/login",
    );
  });

  it("keeps allowed users inside admin", () => {
    expect(getAdminRedirectPath({ hasSession: true, isAllowed: true })).toBeNull();
  });
});
