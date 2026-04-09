import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { ProductCategoryPage } from "./product-category-page";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: ReactNode; href?: string; [key: string]: unknown }) => <a href={href} {...props}>{children}</a>,
}));

vi.mock("@/components/site/language-switcher", () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher" />,
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async (namespace: string) => {
    if (namespace === "nav") {
      return (key: string) =>
        ({
          home: "Home",
          about: "About Us",
          productMatrix: "Product Matrix",
          compliance: "Compliance",
          requestQuote: "Request a Quote",
          contactUs: "Contact Us",
        })[key];
    }

    if (namespace === "detail") {
      return (key: string) =>
        ({
          backLabel: "Back",
          backToCategory: "Back to category",
        })[key];
    }

    return (key: string) => key;
  },
}));

describe("ProductCategoryPage", () => {
  it("renders the shared back navigation above the category heading", async () => {
    const element = await ProductCategoryPage({
      category: {
        id: "category-1",
        slug: "wastewater",
        sort_order: 0,
        is_published: true,
        cover_image_url: null,
        title: "Wastewater Treatment Equipment",
        description: "Equipment and modules for wastewater treatment projects.",
      },
      products: [],
    });

    render(element);

    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("heading", { name: "Wastewater Treatment Equipment" }),
    ).toHaveClass("text-[1.9rem]");
  });

  it("makes each product card clickable", async () => {
    const element = await ProductCategoryPage({
      category: {
        id: "category-1",
        slug: "wastewater",
        sort_order: 0,
        is_published: true,
        cover_image_url: null,
        title: "Wastewater Treatment Equipment",
        description: "Equipment and modules for wastewater treatment projects.",
      },
      products: [
        {
          id: "product-1",
          slug: "drainage-and-sewage-wilo-grinder-pumps",
          sort_order: 0,
          is_published: true,
          is_archived: false,
          cover_image_url: "https://example.com/product.jpg",
          title: "Drainage and sewage Wilo grinder pumps",
          summary: "Product summary",
          spec_label: "Specification",
          spec_value: "Value",
          category_id: "category-1",
        },
      ],
    });

    render(element);

    expect(
      screen.getByRole("link", {
        name: "Drainage and sewage Wilo grinder pumps",
      }),
    ).toHaveAttribute("href", "/products/drainage-and-sewage-wilo-grinder-pumps");
  });
});
