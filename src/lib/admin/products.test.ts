import { describe, expect, it } from "vitest";

import { getProductAdminStatus } from "./products";

describe("getProductAdminStatus", () => {
  it("shows archived before published state", () => {
    expect(
      getProductAdminStatus({ is_published: true, is_archived: true }),
    ).toBe("archived");
  });

  it("shows published for active published products", () => {
    expect(
      getProductAdminStatus({ is_published: true, is_archived: false }),
    ).toBe("published");
  });

  it("shows draft for active unpublished products", () => {
    expect(
      getProductAdminStatus({ is_published: false, is_archived: false }),
    ).toBe("draft");
  });
});
