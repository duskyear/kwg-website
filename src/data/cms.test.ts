import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

const originalEnv = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NODE_ENV: process.env.NODE_ENV,
};

function clearSupabaseEnv() {
  const env = process.env as Record<string, string | undefined>;
  delete env.NEXT_PUBLIC_SUPABASE_URL;
  delete env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

function restoreSupabaseEnv() {
  const env = process.env as Record<string, string | undefined>;

  if (originalEnv.NEXT_PUBLIC_SUPABASE_URL === undefined) {
    delete env.NEXT_PUBLIC_SUPABASE_URL;
  } else {
    env.NEXT_PUBLIC_SUPABASE_URL = originalEnv.NEXT_PUBLIC_SUPABASE_URL;
  }

  if (originalEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY === undefined) {
    delete env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  } else {
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY =
      originalEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  }

  if (originalEnv.NODE_ENV === undefined) {
    env.NODE_ENV = "test";
  } else {
    env.NODE_ENV = originalEnv.NODE_ENV;
  }
}

describe("cms fallback preview mode", () => {
  beforeEach(() => {
    vi.resetModules();
    clearSupabaseEnv();
  });

  afterEach(() => {
    restoreSupabaseEnv();
  });

  it("returns homepage content when Supabase is not configured", async () => {
    const { getHomepageData } = await import("./cms");

    const data = await getHomepageData("en");

    expect(data.error).toBeNull();
    expect(data.banner).not.toBeNull();
    expect(data.settings).not.toBeNull();
    expect(data.categories.length).toBeGreaterThan(0);
    expect(data.products.length).toBeGreaterThan(0);
    expect(data.cases.length).toBeGreaterThan(0);
    expect(data.news.length).toBeGreaterThan(0);
    expect(data.ctaButtons).toHaveLength(6);
    expect(data.banner?.title).toBe("One-Stop Service Provider\nPeople's Livelihood Technology");
    expect(data.settings?.hero_summary).toBe("Green Energy");
    expect(data.settings?.matrix_panel_title).toBe("A simple catalog structure for growth");
    expect(data.products[0]?.title).toBe("Industrial system");
    expect(data.cases[0]?.title).toBe("Plant retrofit");
    expect(data.news[0]?.title).toBe("Market note");
    expect(data.certificates[0]?.cover_image_url).toBe("/certificate-1.png");
    expect(data.certificates[1]?.cover_image_url).toBe("/certificate-2.jpg");
    expect(data.certificates[2]?.cover_image_url).toBe("/certificate-3.jpg");
    expect(data.industries[0]?.title).toBe("Government and Public Utilities");
    expect(data.industries[1]?.title).toBe("Construction, Mega-Infrastructure");
    expect(data.industries[2]?.title).toBe("Municipal, Industrial Commercial Water Systems");
    expect(data.industries[3]?.title).toBe("Energy & Marine Engineering");
  });

  it("uses mock preview content only outside production", async () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = "production";

    const { getHomepageData } = await import("./cms");

    const data = await getHomepageData("en");

    expect(data.banner).toBeNull();
    expect(data.settings).toBeNull();
    expect(data.error).toContain("Supabase is not configured");
  });

  it("returns different localized preview content for other locales", async () => {
    const { getHomepageData } = await import("./cms");

    const zh = await getHomepageData("zh");
    const de = await getHomepageData("de");

    expect(zh.banner?.title).not.toBe(de.banner?.title);
    expect(zh.settings?.hero_kicker).not.toBe(de.settings?.hero_kicker);
  });

  it("returns detail records when Supabase is not configured", async () => {
    const { getProductBySlug, getCaseBySlug, getNewsBySlug, getSitePageBySlug } = await import(
      "./cms"
    );

    await expect(getProductBySlug("en", "mock-industrial-system")).resolves.toMatchObject({
      slug: "mock-industrial-system",
      category: expect.objectContaining({
        slug: "green-energy",
      }),
    });
    await expect(getCaseBySlug("en", "mock-retrofit-case")).resolves.toMatchObject({
      slug: "mock-retrofit-case",
    });
    await expect(getNewsBySlug("en", "mock-market-update")).resolves.toMatchObject({
      slug: "mock-market-update",
    });
    await expect(getSitePageBySlug("en", "about-us")).resolves.toMatchObject({
      slug: "about-us",
    });
  });
});

describe("isVisibleProductRecord", () => {
  it("rejects archived products even when published", async () => {
    const { isVisibleProductRecord } = await import("./cms");

    expect(
      isVisibleProductRecord({ is_published: true, is_archived: true }),
    ).toBe(false);
  });

  it("accepts published active products", async () => {
    const { isVisibleProductRecord } = await import("./cms");

    expect(
      isVisibleProductRecord({ is_published: true, is_archived: false }),
    ).toBe(true);
  });
});

describe("isVisibleProductCategoryRecord", () => {
  it("rejects archived categories even when published", async () => {
    const { isVisibleProductCategoryRecord } = await import("./cms");

    expect(
      isVisibleProductCategoryRecord({ is_published: true, is_archived: true }),
    ).toBe(false);
  });

  it("accepts published active categories", async () => {
    const { isVisibleProductCategoryRecord } = await import("./cms");

    expect(
      isVisibleProductCategoryRecord({ is_published: true, is_archived: false }),
    ).toBe(true);
  });
});

describe("isVisibleContentRecord", () => {
  it("rejects archived content", async () => {
    const { isVisibleContentRecord } = await import("@/lib/admin/content-status");

    expect(
      isVisibleContentRecord({ is_published: true, is_archived: true }),
    ).toBe(false);
  });

  it("accepts published active content", async () => {
    const { isVisibleContentRecord } = await import("@/lib/admin/content-status");

    expect(
      isVisibleContentRecord({ is_published: true, is_archived: false }),
    ).toBe(true);
  });
});
