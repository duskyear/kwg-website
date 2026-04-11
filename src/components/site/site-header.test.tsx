import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "@/components/site/site-header";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : "/"} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/components/site/language-switcher", () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher" />,
}));

describe("SiteHeader", () => {
  it("renders the desktop links and a mobile menu trigger", () => {
    const { container } = render(
      <SiteHeader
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

    expect(container.firstElementChild).toHaveClass("sticky");
    expect(container.firstElementChild?.firstElementChild).toHaveClass(
      "max-w-7xl",
    );
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About Us" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Product Matrix" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Compliance" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Request a Quote" }),
    ).toHaveAttribute("href", "/pages/request-quote");
    expect(
      screen.getByRole("link", { name: "Contact Us" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("language-switcher")).toBeInTheDocument();
    expect(screen.getByLabelText("KWG logo")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /menu/i }),
    ).toBeInTheDocument();
  });
});
