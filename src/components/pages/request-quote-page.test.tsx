import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RequestQuotePage } from "./request-quote-page";
import type { SiteSettings } from "@/types/cms";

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

describe("RequestQuotePage", () => {
  it("renders the quote form shell and preserves the homepage chrome", () => {
    const settings = {
      address: "ul. Marii Skłodowskiej 51, A53\n05-552 Mrówkow",
    } as SiteSettings;

    render(
      <RequestQuotePage
        homeHref="/"
        contactHref="/#footer"
        heroTitle="Tell us about your project"
        heroSummary="Send a short brief and our team will reply with a tailored quote."
        settings={settings}
        nav={{
          home: "Home",
          about: "About Us",
          productMatrix: "Product Matrix",
          compliance: "Compliance",
          requestQuote: "Request a Quote",
          contactUs: "Contact Us",
        }}
        footer={{
          about: "About Us",
          solutions: "Solutions",
          howItWorks: "How It Works",
          blog: "Blog",
          addressHeading: "Address",
          contactHeading: "Contact",
          newsletterHeading: "Join our newsletter",
          newsletterPlaceholder: "Enter email address",
          copyrightFallback: "Copyright",
          accessibility: "Accessibility",
          terms: "Terms",
          partnerAgreement: "Partner Agreement",
          summaryFallback: "Footer summary",
          addressFallback: "Footer address",
        }}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Request a Quote" }),
    ).toHaveAttribute("href", "/pages/request-quote");
    expect(
      screen.getAllByRole("link", { name: "About Us" }).some((link) =>
        link.getAttribute("href") === "/#about-us",
      ),
    ).toBe(true);
    expect(
      screen.getByRole("heading", { name: "Tell us about your project" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Send Message" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Marii Skłodowskiej 51/)).toHaveLength(2);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
