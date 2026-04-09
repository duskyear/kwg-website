import { describe, expect, it } from "vitest";

import {
  buildCasePayload,
  buildNewsPayload,
  buildProductCategoryPayload,
  buildProductPayload,
  buildSiteSettingsPayload,
} from "./mutations";

describe("buildProductPayload", () => {
  it("maps localized and common product fields", () => {
    expect(
      buildProductPayload({
        slug: "demo-product",
        sort_order: 1,
        is_published: true,
        category_id: "category-1",
        localeValues: { en: { title: "Demo title" } },
      }).title_en,
    ).toBe("Demo title");
  });

  it("requires a category before publishing", () => {
    expect(() =>
      buildProductPayload({
        slug: "demo-product",
        sort_order: 1,
        is_published: true,
        category_id: null,
        localeValues: {},
      }),
    ).toThrow("Category is required");
  });
});

describe("buildCasePayload", () => {
  it("maps localized case fields", () => {
    expect(
      buildCasePayload({
        slug: "factory-retrofit",
        sort_order: 2,
        is_published: false,
        localeValues: { en: { title: "Factory retrofit" } },
      }).title_en,
    ).toBe("Factory retrofit");
  });
});

describe("buildNewsPayload", () => {
  it("preserves published_at values", () => {
    expect(
      buildNewsPayload({
        slug: "market-update",
        sort_order: 1,
        is_published: true,
        published_at: "2026-03-31T00:00:00.000Z",
        localeValues: { en: { title: "Market update" } },
      }).published_at,
    ).toBe("2026-03-31T00:00:00.000Z");
  });
});

describe("buildSiteSettingsPayload", () => {
  it("maps the shared address field to localized columns", () => {
    const payload = buildSiteSettingsPayload({
      address: "Shanghai / Hamburg / Warsaw",
      localeValues: {},
    });

    expect(payload.address).toBeUndefined();
    expect(payload.address_en).toBe("Shanghai / Hamburg / Warsaw");
    expect(payload.address_zh).toBe("Shanghai / Hamburg / Warsaw");
    expect(payload.address_de).toBe("Shanghai / Hamburg / Warsaw");
    expect(payload.address_pl).toBe("Shanghai / Hamburg / Warsaw");
  });

  it("preserves the homepage matrix image url", () => {
    const payload = buildSiteSettingsPayload({
      matrix_panel_image_url: "https://example.com/matrix.png",
      localeValues: {},
    });

    expect(payload.matrix_panel_image_url).toBe("https://example.com/matrix.png");
  });

  it("maps homepage matrix panel localized fields", () => {
    const payload = buildSiteSettingsPayload({
      localeValues: {
        en: {
          matrix_panel_badge: "System Map",
          matrix_panel_title: "Category architecture",
          matrix_panel_summary: "Ready for scale.",
        },
      },
    });

    expect(payload.matrix_panel_badge_en).toBe("System Map");
    expect(payload.matrix_panel_title_en).toBe("Category architecture");
    expect(payload.matrix_panel_summary_en).toBe("Ready for scale.");
  });
});

describe("buildProductCategoryPayload", () => {
  it("maps localized and lifecycle product category fields", () => {
    const payload = buildProductCategoryPayload({
      slug: "industrial-equipment",
      sort_order: 2,
      is_published: true,
      is_archived: false,
      cover_image_url: "https://example.com/category.png",
      localeValues: {
        en: {
          title: "Industrial Equipment",
          description: "Skid systems and modules.",
        },
      },
    });

    expect(payload.slug).toBe("industrial-equipment");
    expect(payload.sort_order).toBe(2);
    expect(payload.is_published).toBe(true);
    expect(payload.is_archived).toBe(false);
    expect(payload.cover_image_url).toBe("https://example.com/category.png");
    expect(payload.title_en).toBe("Industrial Equipment");
    expect(payload.description_en).toBe("Skid systems and modules.");
  });
});
