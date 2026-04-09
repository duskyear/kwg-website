import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { DetailPageHeader } from "./detail-page-header";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: ReactNode; href?: string; [key: string]: unknown }) => <a href={href} {...props}>{children}</a>,
}));

vi.mock("@/components/site/language-switcher", () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher" />,
}));

describe("DetailPageHeader", () => {
  it("renders the shared detail-page navigation shell and mobile menu trigger", () => {
    render(
      <DetailPageHeader
        homeHref="/"
        requestQuoteHref="/pages/request-quote"
        contactHref="/#footer"
        labels={{
          home: "Home",
          about: "About Us",
          productMatrix: "Product Matrix",
          compliance: "Compliance",
          requestQuote: "Request a Quote",
          contactUs: "Contact Us",
        }}
      />,
    );

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/#about-us");
    expect(screen.getByRole("link", { name: "Product Matrix" })).toHaveAttribute("href", "/#product-matrix");
    expect(screen.getByRole("link", { name: "Compliance" })).toHaveAttribute("href", "/#compliance");
    expect(screen.getByRole("link", { name: "Request a Quote" })).toHaveAttribute("href", "/pages/request-quote");
    expect(screen.getByRole("link", { name: "Contact Us" })).toHaveAttribute("href", "/#footer");
    expect(screen.getByTestId("language-switcher")).toBeInTheDocument();
    expect(screen.getByLabelText("KWG logo")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /menu/i })).toBeInTheDocument();
  });
});
