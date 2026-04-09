import { describe, expect, it } from "vitest";

import {
  ADMIN_MEDIA_BUCKET,
  buildAdminMediaTargetLinks,
  resolveAdminMediaUrl,
} from "./media";

describe("admin media helpers", () => {
  it("uses the expected storage bucket", () => {
    expect(ADMIN_MEDIA_BUCKET).toBe("admin-uploads");
  });

  it("builds prefill links for the main editor pages", () => {
    expect(buildAdminMediaTargetLinks("https://example.com/a.png")).toEqual([
      {
        label: "Product cover",
        href: "/admin/products/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Case cover",
        href: "/admin/cases/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "News cover",
        href: "/admin/news/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Product Matrix",
        href: "/admin/product-categories/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Site logo",
        href: "/admin/site-settings?target=logo&mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Homepage matrix image",
        href: "/admin/site-settings?target=matrix-panel&mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
    ]);
  });

  it("prefers a freshly uploaded media url over an existing value", () => {
    expect(resolveAdminMediaUrl("https://example.com/existing.png", "https://example.com/new.png")).toBe(
      "https://example.com/new.png",
    );
    expect(resolveAdminMediaUrl("https://example.com/existing.png", null)).toBe(
      "https://example.com/existing.png",
    );
  });
});
