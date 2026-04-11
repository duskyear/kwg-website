import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import HomePage from "./page";

vi.mock("next-intl/server", () => ({
  getTranslations: async (namespace: string) => {
    if (namespace === "common") {
      return (key: string) => (key === "notConfigured" ? "Not configured" : key);
    }

    return (key: string) => key;
  },
  setRequestLocale: vi.fn(),
}));

vi.mock("@/data/cms", () => ({
  getHomepageData: async () => ({
    banner: null,
    products: [],
    categories: [],
    certificates: [],
    industries: [],
    cases: [],
    news: [],
    ctaButtons: [],
    settings: null,
    error: null,
  }),
}));

vi.mock("@/components/site/detail-page-header", () => ({
  DetailPageHeader: () => <header data-testid="detail-page-header" />,
}));

vi.mock("@/components/site/site-footer", () => ({
  SiteFooter: () => <footer data-testid="site-footer" />,
}));

vi.mock("@/components/sections/hero-section", () => ({
  HeroSection: () => <section data-testid="hero-section" />,
}));

vi.mock("@/components/sections/product-grid", () => ({
  ProductGrid: () => <section data-testid="product-grid" />,
}));

vi.mock("@/components/sections/case-studies", () => ({
  CaseStudies: () => <section data-testid="case-studies" />,
}));

vi.mock("@/components/sections/news-section", () => ({
  NewsSection: () => <section data-testid="news-section" />,
}));

vi.mock("@/components/sections/home-sections", () => ({
  ArchitectureSection: () => <section data-testid="architecture-section" />,
  CertificatesSection: () => <section data-testid="certificates-section" />,
  EmptyStateSection: () => <section data-testid="empty-state-section" />,
  IndustriesSection: () => <section data-testid="industries-section" />,
  ProductMatrixSection: () => <section data-testid="product-matrix-section" />,
  WhyUsProcessSection: () => <section data-testid="why-us-process-section" />,
}));

describe("HomePage", () => {
  it("keeps the homepage header outside the overflow-hidden hero wrapper", async () => {
    const ui = await HomePage({
      params: Promise.resolve({ locale: "en" }),
    });

    render(ui);

    expect(screen.getByTestId("detail-page-header").closest(".overflow-hidden")).toBeNull();
  });
});
