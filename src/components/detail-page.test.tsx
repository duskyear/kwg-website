import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { DetailPageTemplate } from "./detail-page";

/* eslint-disable @next/next/no-img-element */
vi.mock("next/image", () => ({
  default: ({
    alt,
    src,
    ...props
  }: {
    alt: string;
    src: string;
    [key: string]: unknown;
  }) => <img alt={alt} src={src} {...props} />,
}));
/* eslint-enable @next/next/no-img-element */

vi.mock("next-intl/server", () => ({
  getTranslations: vi.fn(async (namespace: string) => {
    const dictionary: Record<string, Record<string, string>> = {
      nav: {
        home: "Home",
        about: "About Us",
        productMatrix: "Product Matrix",
        compliance: "Compliance",
        requestQuote: "Request a Quote",
        contactUs: "Contact Us",
      },
      detail: {
        backLabel: "Back",
        backToCategory: "Back to category",
        publishedOn: "Published on",
        specification: "Specification",
        type: {
          products: "Products",
          cases: "Cases",
          news: "News",
        } as unknown as string,
      } as unknown as Record<string, string>,
    };

    return (key: string) => {
      if (namespace === "detail" && key.startsWith("type.")) {
        return "Products";
      }

      return dictionary[namespace]?.[key] ?? key;
    };
  }),
}));

vi.mock("./site/detail-page-header", () => ({
  DetailPageHeader: () => <header data-testid="detail-header" />,
}));

vi.mock("./site/detail-page-nav", () => ({
  DetailPageNav: ({
    backHref,
    backLabel,
    breadcrumbLabel,
    breadcrumbHref,
    breadcrumbFallbackLabel,
  }: {
    backHref: string;
    backLabel: string;
    breadcrumbLabel?: string | null;
    breadcrumbHref?: string | null;
    breadcrumbFallbackLabel?: string | null;
  }) => (
    <nav data-testid="detail-nav">
      <a href={backHref}>{backLabel}</a>
      {breadcrumbLabel ? <span>{breadcrumbLabel}</span> : null}
      {breadcrumbHref ? <a href={breadcrumbHref}>{breadcrumbFallbackLabel}</a> : null}
    </nav>
  ),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children?: ReactNode; href?: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("DetailPageTemplate", () => {
  it("renders ordered product detail pages", async () => {
    const user = userEvent.setup();
    const category = {
      id: "category-1",
      slug: "wastewater-treatment-equipment",
      sort_order: 0,
      is_published: true,
      is_archived: false,
      title: "Wastewater Treatment Equipment",
      description: "Equipment and modules for wastewater treatment projects.",
    };

    const element = await DetailPageTemplate({
      item: {
        id: "product-1",
        slug: "modular-process-skid",
        sort_order: 0,
        is_published: true,
        is_archived: false,
        cover_image_url: "https://example.com/hero.jpg",
        title: "Modular Process Skid",
        summary: "Fast-deploy modular package for process integration.",
        spec_label: "Capacity",
        spec_value: "20T/day",
        category_id: category.id,
        category,
        category_is_visible: true,
        content: null,
        detail_pages: [
          {
            id: "page-1",
            locale: "en",
            sort_order: 0,
            image_url: "https://example.com/page-1.jpg",
            title: "Overview",
            caption: "Intro page",
            alt_text: "Product page 1",
          },
          {
            id: "page-2",
            locale: "en",
            sort_order: 1,
            image_url: "https://example.com/page-2.jpg",
            title: "Specs",
            caption: null,
            alt_text: "Product page 2",
          },
        ],
      } as never,
      type: "products",
    });

    render(element);

    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute(
      "href",
      "/products/category/wastewater-treatment-equipment",
    );
    expect(
      screen.queryByRole("link", { name: "Back to category" }),
    ).not.toBeInTheDocument();
    expect(screen.getByAltText("Product page 1")).toHaveAttribute(
      "src",
      "https://example.com/page-1.jpg",
    );
    expect(screen.getByAltText("Product page 2")).toHaveAttribute(
      "src",
      "https://example.com/page-2.jpg",
    );
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Specs")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open Product page 1" }));
    expect(screen.getByRole("dialog", { name: "Product page 1" })).toBeInTheDocument();
  });

  it("falls back to the legacy content body when no detail pages exist", async () => {
    const element = await DetailPageTemplate({
      item: {
        id: "product-1",
        slug: "modular-process-skid",
        sort_order: 0,
        is_published: true,
        is_archived: false,
        cover_image_url: "https://example.com/hero.jpg",
        title: "Modular Process Skid",
        summary: "Fast-deploy modular package for process integration.",
        spec_label: "Capacity",
        spec_value: "20T/day",
        category_id: null,
        category: null,
        category_is_visible: null,
        content: "Legacy paragraph 1\nLegacy paragraph 2",
        detail_pages: [],
      } as never,
      type: "products",
    });

    render(element);

    expect(screen.getByText("Legacy paragraph 1")).toBeInTheDocument();
    expect(screen.getByText("Legacy paragraph 2")).toBeInTheDocument();
  });
});
