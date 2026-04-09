import { describe, expect, it } from "vitest";

import { getProductCategoryAdminStatus } from "./product-categories";

describe("getProductCategoryAdminStatus", () => {
  it("shows archived before published state", () => {
    expect(
      getProductCategoryAdminStatus({ is_published: true, is_archived: true }),
    ).toBe("archived");
  });

  it("shows published for active published categories", () => {
    expect(
      getProductCategoryAdminStatus({ is_published: true, is_archived: false }),
    ).toBe("published");
  });

  it("shows draft for active unpublished categories", () => {
    expect(
      getProductCategoryAdminStatus({ is_published: false, is_archived: false }),
    ).toBe("draft");
  });
});
