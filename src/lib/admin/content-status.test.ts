import { describe, expect, it } from "vitest";

import {
  getAdminContentStatus,
  type AdminContentStatus,
} from "./content-status";

describe("getAdminContentStatus", () => {
  it("shows archived before published state", () => {
    expect(
      getAdminContentStatus({ is_published: true, is_archived: true }),
    ).toBe<AdminContentStatus>("archived");
  });

  it("shows published for active published content", () => {
    expect(
      getAdminContentStatus({ is_published: true, is_archived: false }),
    ).toBe<AdminContentStatus>("published");
  });

  it("shows draft for active unpublished content", () => {
    expect(
      getAdminContentStatus({ is_published: false, is_archived: false }),
    ).toBe<AdminContentStatus>("draft");
  });
});

