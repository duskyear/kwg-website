import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/site/site-footer";

describe("SiteFooter", () => {
  it("renders the demo-style footer layout with newsletter and policy links", () => {
    render(
      <SiteFooter
        settings={null}
        labels={{
          about: "About Us",
          solutions: "Solutions",
          howItWorks: "How It Works",
          blog: "Blog",
          addressHeading: "Address",
          contactHeading: "Contact",
          newsletterHeading: "Join our newsletter",
          newsletterPlaceholder: "Enter email address",
          copyrightFallback: "© 2024 KWG. All rights reserved",
          accessibility: "Accessibility",
          terms: "Term&Conditions",
          partnerAgreement: "Partner Agreement",
          summaryFallback: "Deepen international energy cooperation, share the benefits of green development.",
          addressFallback: "Supabase site settings address",
        }}
      />,
    );

    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Solutions")).toBeInTheDocument();
    expect(screen.getByText("How It Works")).toBeInTheDocument();
    expect(screen.getByText("Blog")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Join our newsletter" }),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter email address")).toBeInTheDocument();
    expect(screen.getByText("Accessibility")).toBeInTheDocument();
    expect(screen.getByText("Term&Conditions")).toBeInTheDocument();
    expect(screen.getByText("Partner Agreement")).toBeInTheDocument();
    expect(screen.getByLabelText("Facebook")).toBeInTheDocument();
    expect(screen.getByLabelText("X")).toBeInTheDocument();
    expect(screen.getByLabelText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByLabelText("Instagram")).toBeInTheDocument();
    expect(screen.getByLabelText("KWG logo")).toBeInTheDocument();
  });
});
