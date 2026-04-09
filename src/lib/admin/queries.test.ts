import { describe, expect, it, vi } from "vitest";

import { buildDashboardSummary } from "./queries";

describe("buildDashboardSummary", () => {
  it("maps totals into dashboard cards", () => {
    expect(
      buildDashboardSummary({ products: 3, cases: 2, news: 4, productMatrix: 6, drafts: 5 }),
    ).toEqual([
      { key: "products", label: "Products", value: 3 },
      { key: "cases", label: "Cases", value: 2 },
      { key: "news", label: "News", value: 4 },
      { key: "productMatrix", label: "Product Matrix", value: 6 },
      { key: "drafts", label: "Drafts", value: 5 },
    ]);
  });
});

describe("getAdminProducts", () => {
  it("reads fresh data on each call instead of caching stale results", async () => {
    let rows = [{ id: "1", slug: "first", title_en: "First" }];

    vi.resetModules();
    vi.doMock("@/lib/supabase/admin-server", () => ({
      getSupabaseAdminServerClient: () => ({
        from: () => ({
          select: () => ({
            order: () => ({
              order: async () => ({ data: rows, error: null }),
            }),
          }),
        }),
      }),
    }));

    const { getAdminProducts } = await import("./queries");

    const first = await getAdminProducts();
    rows = [{ id: "2", slug: "second", title_en: "Second" }];
    const second = await getAdminProducts();

    expect(first).toHaveLength(1);
    expect(first[0]?.slug).toBe("first");
    expect(second).toHaveLength(1);
    expect(second[0]?.slug).toBe("second");
  });
});

describe("getAdminProductCategories", () => {
  it("reads fresh data on each call instead of caching stale results", async () => {
    let rows = [
      {
        id: "1",
        slug: "first",
        title_en: "First",
        is_published: true,
        is_archived: false,
      },
    ];

    vi.resetModules();
    vi.doMock("@/lib/supabase/admin-server", () => ({
      getSupabaseAdminServerClient: () => ({
        from: () => ({
          select: () => ({
            order: () => ({
              order: async () => ({ data: rows, error: null }),
            }),
          }),
        }),
      }),
    }));

    const { getAdminProductCategories } = await import("./queries");

    const first = await getAdminProductCategories();
    rows = [
      {
        id: "2",
        slug: "second",
        title_en: "Second",
        is_published: true,
        is_archived: false,
      },
    ];
    const second = await getAdminProductCategories();

    expect(first).toHaveLength(1);
    expect(first[0]?.slug).toBe("first");
    expect(second).toHaveLength(1);
    expect(second[0]?.slug).toBe("second");
  });
});
