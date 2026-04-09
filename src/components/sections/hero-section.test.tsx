import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { HeroSection } from "@/components/sections/hero-section";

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

const intersectionObserverMock = class MockIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
};

describe("HeroSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("renders the demo-style stacked hero with logo, inserted summary, and stats", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          common: {
            exploreProducts: "Explore products",
            viewProjects: "View projects",
          },
          homepage: {
            fallbackHeroKicker: "Industrial Supply",
            fallbackHeroTitle: "One-Stop Service Provider\nPeople's Livelihood Technology",
            fallbackHeroSummary: "Green Energy",
            heroFeatureKicker: "Integration",
            heroFeatureTitle: "Integration",
            heroFeatureSummary: "Public Utilities Industry Solutions",
            heroFeatureLeftAlt: "Left feature image",
            heroFeatureCenterAlt: "Center feature image",
            heroFeatureRightAlt: "Right feature image",
            heroStat1LabelFallback: "Markets served",
            heroStat2LabelFallback: "Annual output",
          },
        }}
      >
        <HeroSection
          banner={{
            id: "banner-1",
            slug: "home-hero",
            sort_order: 0,
            is_published: true,
            cover_image_url: "https://example.com/hero.jpg",
            kicker: "Precision Industrial Delivery",
            title: "One-Stop Service Provider\nPeople's Livelihood Technology",
            summary: "Green Energy",
            cta_label: "Explore products",
            cta_href: "#products",
          }}
          settings={{
            id: "settings-1",
            company_name: "KWG Industrial",
            logo_url: null,
            seo_title: null,
            seo_description: null,
            hero_kicker: "Precision Industrial Delivery",
            hero_summary: "Green Energy",
            hero_secondary_cta: "View projects",
            hero_overlay_items: null,
            hero_stat_1_value: "36+",
            hero_stat_1_label: "Markets served",
            hero_stat_2_value: "120K",
            hero_stat_2_label: "Annual output",
            architecture_summary: null,
            architecture_feature_items: null,
            architecture_step_titles: null,
            architecture_step_summary: null,
            matrix_panel_badge: null,
            matrix_panel_title: null,
            matrix_panel_summary: null,
            matrix_panel_image_url: null,
            process_summary: null,
            process_title: null,
            process_items: null,
            quality_summary: null,
            quality_title: null,
            quality_note: null,
            footer_about: null,
            address: null,
            email: null,
            phone: null,
            linkedin_url: null,
            youtube_url: null,
            deployment_summary: null,
            contact_cta: null,
          }}
          aboutUsButton={{
            slot: "hero_about_us",
            label: "About Us",
            href: "/pages/about-us",
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getAllByRole("img", { name: "KWG logo" })).toHaveLength(1);
    expect(screen.getByText("One-Stop Service Provider")).toBeInTheDocument();
    expect(screen.getByText("Green Energy")).toBeInTheDocument();
    expect(screen.getByText("People's Livelihood Technology")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /One-Stop Service Provider/ })).toHaveClass(
      "text-[1.6rem]",
    );
    expect(screen.getByTestId("hero-feature-card-left")).toHaveClass("min-h-[132px]");
    expect(screen.getByAltText("Center feature image")).toBeInTheDocument();
    expect(screen.getByTestId("hero-feature-center-mobile-art")).toHaveAttribute(
      "src",
      expect.stringContaining("hero-feature-center-mobile-card.png"),
    );
    expect(screen.getByTestId("hero-feature-card-right")).toHaveClass("min-h-[132px]");
    expect(screen.getByText("Explore products")).toBeInTheDocument();
    expect(screen.getByText("View projects").closest("a")).toHaveClass("hidden", "sm:inline-flex");
    expect(screen.getByRole("link", { name: "About Us" })).toBeInTheDocument();
    expect(screen.getByAltText("Center feature image")).toBeInTheDocument();
    expect(screen.getByTestId("hero-feature-grid")).toHaveClass("grid-cols-2");
    expect(screen.getByTestId("hero-feature-card-left")).toHaveClass("order-1");
    expect(screen.getByTestId("hero-feature-card-right")).toHaveClass("order-2");
    expect(screen.getByTestId("hero-feature-card-center")).toHaveClass("order-3", "col-span-2", "-mt-8");
    expect(screen.getByTestId("hero-feature-card-center")).not.toHaveClass("bg-[#157c69]");
    expect(screen.getByAltText("Center feature image")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2F2.jpg"),
    );
    expect(screen.getByTestId("hero-feature-card-left")).toHaveClass("min-h-[132px]");
    expect(screen.getByTestId("hero-feature-card-right")).toHaveClass("min-h-[132px]");
    expect(screen.queryByText("36+")).not.toBeInTheDocument();
    expect(screen.queryByText("120K")).not.toBeInTheDocument();
  });

  it("uses the localized secondary CTA when the zh CMS value falls back to english", () => {
    render(
      <NextIntlClientProvider
        locale="zh"
        messages={{
          common: {
            exploreProducts: "查看产品",
            viewProjects: "查看项目",
          },
          homepage: {
            fallbackHeroKicker: "工业供应",
            fallbackHeroTitle: "一站式服务商\n民生科技",
            fallbackHeroSummary: "绿色能源",
            heroFeatureKicker: "集成",
            heroFeatureTitle: "集成",
            heroFeatureSummary: "公用事业行业解决方案",
            heroFeatureLeftAlt: "左侧功能图片",
            heroFeatureCenterAlt: "中间功能图片",
            heroFeatureRightAlt: "右侧功能图片",
            heroStat1LabelFallback: "覆盖市场",
            heroStat2LabelFallback: "年产能力",
          },
        }}
      >
        <HeroSection
          banner={{
            id: "banner-1",
            slug: "home-hero",
            sort_order: 0,
            is_published: true,
            cover_image_url: "https://example.com/hero.jpg",
            kicker: "精准工业交付",
            title: "一站式服务商\n民生科技",
            summary: "绿色能源",
            cta_label: "查看产品",
            cta_href: "#products",
          }}
          settings={{
            id: "settings-1",
            company_name: "KWG Industrial",
            logo_url: null,
            seo_title: null,
            seo_description: null,
            hero_kicker: "精准工业交付",
            hero_summary: "绿色能源",
            hero_secondary_cta: "View projects",
            hero_overlay_items: null,
            hero_stat_1_value: "36+",
            hero_stat_1_label: "覆盖市场",
            hero_stat_2_value: "120K",
            hero_stat_2_label: "年产能力",
            architecture_summary: null,
            architecture_feature_items: null,
            architecture_step_titles: null,
            architecture_step_summary: null,
            matrix_panel_badge: null,
            matrix_panel_title: null,
            matrix_panel_summary: null,
            matrix_panel_image_url: null,
            process_summary: null,
            process_title: null,
            process_items: null,
            quality_summary: null,
            quality_title: null,
            quality_note: null,
            footer_about: null,
            address: null,
            email: null,
            phone: null,
            linkedin_url: null,
            youtube_url: null,
            deployment_summary: null,
            contact_cta: null,
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText("查看项目")).toBeInTheDocument();
    expect(screen.queryByText("View projects")).not.toBeInTheDocument();
  });

  it("falls back to the local homepage image when the banner has no cover image", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          common: {
            exploreProducts: "Explore products",
            viewProjects: "View projects",
          },
          homepage: {
            fallbackHeroKicker: "Industrial Supply",
            fallbackHeroTitle: "One-Stop Service Provider\nPeople's Livelihood Technology",
            fallbackHeroSummary: "Green Energy",
            heroFeatureKicker: "Integration",
            heroFeatureTitle: "Integration",
            heroFeatureSummary: "Public Utilities Industry Solutions",
            heroFeatureLeftAlt: "Left feature image",
            heroFeatureCenterAlt: "Center feature image",
            heroFeatureRightAlt: "Right feature image",
            heroStat1LabelFallback: "Markets served",
            heroStat2LabelFallback: "Annual output",
          },
        }}
      >
        <HeroSection
          banner={{
            id: "banner-1",
            slug: "home-hero",
            sort_order: 0,
            is_published: true,
            cover_image_url: null,
            kicker: "Precision Industrial Delivery",
            title: "One-Stop Service Provider\nPeople's Livelihood Technology",
            summary: "Green Energy",
            cta_label: "Explore products",
            cta_href: "#products",
          }}
          settings={{
            id: "settings-1",
            company_name: "KWG Industrial",
            logo_url: null,
            seo_title: null,
            seo_description: null,
            hero_kicker: "Precision Industrial Delivery",
            hero_summary: "Green Energy",
            hero_secondary_cta: "View projects",
            hero_overlay_items: null,
            hero_stat_1_value: "36+",
            hero_stat_1_label: "Markets served",
            hero_stat_2_value: "120K",
            hero_stat_2_label: "Annual output",
            architecture_summary: null,
            architecture_feature_items: null,
            architecture_step_titles: null,
            architecture_step_summary: null,
            matrix_panel_badge: null,
            matrix_panel_title: null,
            matrix_panel_summary: null,
            matrix_panel_image_url: null,
            process_summary: null,
            process_title: null,
            process_items: null,
            quality_summary: null,
            quality_title: null,
            quality_note: null,
            footer_about: null,
            address: null,
            email: null,
            phone: null,
            linkedin_url: null,
            youtube_url: null,
            deployment_summary: null,
            contact_cta: null,
          }}
        />
      </NextIntlClientProvider>,
    );

    const fallbackHero = screen.getByRole("img", { name: /One-Stop Service Provider/ });
    expect(fallbackHero.getAttribute("src")).toContain("hero-main.jpg");
  });
});
