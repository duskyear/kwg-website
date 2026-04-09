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
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  }

  if (originalEnv.NODE_ENV === undefined) {
    env.NODE_ENV = "test";
  } else {
    env.NODE_ENV = originalEnv.NODE_ENV;
  }
}

describe("category landing data", () => {
  beforeEach(() => {
    vi.resetModules();
    clearSupabaseEnv();
  });

  afterEach(() => {
    restoreSupabaseEnv();
  });

  it("returns a category landing page with its products in preview mode", async () => {
    const { getProductCategoryPageBySlug } = await import("./cms");

    const page = await getProductCategoryPageBySlug("en", "green-energy");

    expect(page?.category.slug).toBe("green-energy");
    expect(page?.category.title).toBe("Green Energy Integration Equipment");
    expect(page?.products.map((product) => product.slug)).toContain("mock-industrial-system");
  });

  it("returns category context for canonical product details in preview mode", async () => {
    const { getProductBySlug } = await import("./cms");

    const product = await getProductBySlug("en", "mock-industrial-system");

    expect(product?.slug).toBe("mock-industrial-system");
    expect(product?.category?.slug).toBe("green-energy");
    expect(product?.category?.title).toBe("Green Energy Integration Equipment");
  });
});
