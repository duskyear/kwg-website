import { render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { SitePageDetailTemplate } from "./site-page-detail";

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    children,
    href,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { children?: ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/components/site/detail-page-header", () => ({
  DetailPageHeader: () => <div data-testid="detail-page-header" />,
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => {
    if (key === "backLabel") {
      return "Back";
    }

    return key;
  },
}));

describe("SitePageDetailTemplate", () => {
  it("renders trusted html content from CMS", async () => {
    const element = await SitePageDetailTemplate({
      item: {
        id: "page-1",
        slug: "about-us",
        sort_order: 0,
        is_published: true,
        cover_image_url: null,
        title: "About Us",
        summary: "Company overview",
        content: "<h2>Our story</h2><p>We ship <strong>trusted</strong> content.</p>",
      },
    });

    render(element);

    expect(screen.getByTestId("detail-page-header")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("heading", { name: "About Us" })).toHaveClass("text-[1.9rem]");
    expect(screen.getByRole("heading", { name: "Our story" })).toBeInTheDocument();
    expect(
      screen.getByText((_, element) => element?.textContent === "We ship trusted content."),
    ).toBeInTheDocument();
  });

  it("hides the summary when the CMS value is empty", async () => {
    const element = await SitePageDetailTemplate({
      item: {
        id: "page-2",
        slug: "about-us",
        sort_order: 0,
        is_published: true,
        cover_image_url: null,
        title: "About Us",
        summary: "   ",
        content: "<p>Body copy.</p>",
      },
    });

    render(element);

    expect(screen.getByRole("heading", { name: "About Us" })).toBeInTheDocument();
    expect(screen.queryByText("Body copy.")).toBeInTheDocument();
    expect(screen.queryByText("   ")).not.toBeInTheDocument();
  });
});
