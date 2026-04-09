import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { DetailPageNav } from "./detail-page-nav";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: ReactNode; href?: string; [key: string]: unknown }) => <a href={href} {...props}>{children}</a>,
}));

describe("DetailPageNav", () => {
  it("renders a back link and optional category breadcrumb", () => {
    render(
      <DetailPageNav
        backHref="/"
        backLabel="Back"
        breadcrumbLabel="Wastewater Treatment Equipment"
        breadcrumbHref="/products/category/wastewater"
        breadcrumbFallbackLabel="Back to category"
      />,
    );

    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute("href", "/");
    expect(screen.getByText("Wastewater Treatment Equipment")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to category" }),
    ).toHaveAttribute("href", "/products/category/wastewater");
  });

  it("renders only the back link when no breadcrumb is provided", () => {
    render(<DetailPageNav backHref="/" backLabel="Back" />);

    expect(screen.getByRole("link", { name: "Back" })).toHaveAttribute("href", "/");
    expect(screen.queryByText("Back to category")).not.toBeInTheDocument();
  });
});
