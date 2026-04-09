import { beforeEach, describe, expect, it, vi } from "vitest";

describe("cms schema fallback", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("falls back to mock site pages and CTA buttons when the CMS tables are missing", async () => {
    const missingTableError = {
      message: "Could not find the table 'public.site_cta_buttons' in the schema cache",
    };
    const missingPageError = {
      message: "Could not find the table 'public.site_pages' in the schema cache",
    };

    vi.doMock("@/lib/supabase/server", () => ({
      getSupabaseServerClient: vi.fn(async () => ({
        from(table: string) {
          const chain = {
            data: [],
            error: null as { message: string } | null,
            select() {
              return this;
            },
            eq() {
              return this;
            },
            order() {
              return this;
            },
            limit() {
              return this;
            },
            single() {
              return Promise.resolve({
                data: null,
                error: table === "site_pages" ? missingPageError : null,
              });
            },
          };

          if (table === "site_cta_buttons") {
            return {
              ...chain,
              error: missingTableError,
            };
          }

          return chain;
        },
      })),
    }));

    const { getHomepageData, getSitePageBySlug } = await import("./cms");

    const homepage = await getHomepageData("en");
    const page = await getSitePageBySlug("en", "about-us");

    expect(homepage.ctaButtons).toHaveLength(6);
    expect(homepage.ctaButtons[0]?.href).toBe("/pages/about-us");
    expect(page?.slug).toBe("about-us");
    expect(page?.content).toContain("CMS-driven industrial website demo");
  });
});
