import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { NextIntlClientProvider } from "next-intl";
import { beforeAll, describe, expect, it, vi } from "vitest";

import {
  ArchitectureSection,
  CertificatesSection,
  IndustriesSection,
  ProductMatrixSection,
  WhyUsProcessSection,
} from "@/components/sections/home-sections";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: ReactNode; href?: string; [key: string]: unknown }) => <a href={href} {...props}>{children}</a>,
}));

const intersectionObserverMock = class MockIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
};

describe("IndustriesSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("renders the industry chip from translations instead of a hardcoded english label", () => {
    render(
      <NextIntlClientProvider
        locale="de"
        messages={{
          homepage: {
            industriesKicker: "Branchen",
            industriesTitle: "Branchenloesungen",
            industryLabel: "Branche DE",
          },
        }}
      >
        <IndustriesSection
          items={[
            {
              id: "industry-1",
              slug: "automation",
              sort_order: 0,
              is_published: true,
              cover_image_url: null,
              title: "Automation",
              summary: "Localized industrial content",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText("Branche DE")).toBeInTheDocument();
  });

  it("renders a CTA link for the who we serve module", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            industriesKicker: "Who We Serve",
            industriesTitle: "Empower partners",
            industryLabel: "Sector",
          },
        }}
      >
        <IndustriesSection
          items={[
            {
              id: "industry-1",
              slug: "infrastructure",
              sort_order: 0,
              is_published: true,
              cover_image_url: null,
              title: "Government and Public Utilities",
              summary: "Urban sanitation, water, power, and public health systems.",
            },
          ]}
          moreButton={{
            slot: "who_we_serve_more",
            label: "Read more",
            href: "/pages/who-we-serve",
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("link", { name: "Read more" })).toHaveAttribute("href", "/pages/who-we-serve");
  });

  it("uses a higher-contrast card treatment for the sector tiles", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            industriesKicker: "Industries",
            industriesTitle: "Who we serve",
            industryLabel: "Sector",
          },
        }}
      >
        <IndustriesSection
          items={[
            {
              id: "industry-1",
              slug: "automation",
              sort_order: 0,
              is_published: true,
              cover_image_url: null,
              title: "Automation",
              summary: "Localized industrial content",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Automation" })).toHaveClass(
      "text-[1.12rem]",
    );
    expect(screen.getByText("Sector").closest("article")).toHaveClass("bg-white");
    expect(screen.getByText("Sector").closest("article")).toHaveClass("border-[#d7e2dc]");
    expect(screen.getByText("Sector").closest("article")).toHaveClass("flex");
    expect(screen.getByRole("heading", { name: "Automation" })).toHaveClass(
      "min-h-[2.9rem]",
    );
  });
});

describe("ProductMatrixSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("renders the four demo-style cards and hides the system map panel", () => {
    render(
        <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            matrixKicker: "Product Matrix",
            matrixTitle: "Clear product groups, ready to scale",
            matrixDescription: "Cards and categories stay CMS-driven.",
          },
          nav: {
            about: "About Us",
          },
        }}
      >
        <ProductMatrixSection
          categories={[
            {
              id: "category-1",
              slug: "wastewater",
              sort_order: 0,
              is_published: true,
              cover_image_url: "https://example.com/1.jpg",
              title: "Wastewater Treatment Equipment",
              description: "Card one description",
            },
            {
              id: "category-2",
              slug: "wind",
              sort_order: 1,
              is_published: true,
              cover_image_url: "https://example.com/2.jpg",
              title: "Wind & Power Energy Equipment",
              description: "Card two description",
            },
            {
              id: "category-3",
              slug: "green",
              sort_order: 2,
              is_published: true,
              cover_image_url: "https://example.com/3.jpg",
              title: "Green Energy Integration Equipment",
              description: "Card three description",
            },
            {
              id: "category-4",
              slug: "sanitation",
              sort_order: 3,
              is_published: true,
              cover_image_url: "https://example.com/4.jpg",
              title: "Environmental Municipal Sanitation Machinery Equipment",
              description: "Card four description",
            },
            {
              id: "category-5",
              slug: "extra",
              sort_order: 4,
              is_published: true,
              cover_image_url: "https://example.com/5.jpg",
              title: "Extra Product Matrix Item",
              description: "Card five description",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText("Wastewater Treatment Equipment")).toBeInTheDocument();
    expect(screen.getByText("Wind & Power Energy Equipment")).toBeInTheDocument();
    expect(screen.getByText("Green Energy Integration Equipment")).toBeInTheDocument();
    expect(
      screen.getByText("Environmental Municipal Sanitation Machinery Equipment"),
    ).toBeInTheDocument();
    expect(screen.getByText("Extra Product Matrix Item")).toBeInTheDocument();
    expect(screen.getByText("Card one description")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "About Us" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Wastewater Treatment Equipment/ }),
    ).toHaveAttribute("href", "/products/category/wastewater");
    expect(
      screen.getByRole("link", { name: /Wind & Power Energy Equipment/ }),
    ).toHaveAttribute("href", "/products/category/wind");
    expect(screen.queryByText("System Map")).not.toBeInTheDocument();
  });

  it("hides the summary line when the translation is empty", () => {
    render(
      <NextIntlClientProvider
        locale="zh"
        messages={{
          homepage: {
            matrixKicker: "产品矩阵",
            matrixTitle: "清晰的产品结构",
            matrixDescription: "",
          },
        }}
      >
        <ProductMatrixSection
          categories={[
            {
              id: "category-1",
              slug: "wastewater",
              sort_order: 0,
              is_published: true,
              cover_image_url: "https://example.com/1.jpg",
              title: "污水处理设备",
              description: "卡片描述",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "清晰的产品结构" })).toBeInTheDocument();
    expect(screen.queryByText("卡片描述")).toBeInTheDocument();
    expect(screen.queryByText("分类和卡片保持 CMS 驱动。")).not.toBeInTheDocument();
  });
});

describe("CertificatesSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("uses the compliance anchor so the header link can jump to it", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            certificatesKicker: "Certificates",
            certificatesTitle: "Credentials that build trust",
          },
        }}
      >
        <CertificatesSection
          items={[
            {
              id: "certificate-1",
              slug: "iso-9001",
              sort_order: 0,
              is_published: true,
              cover_image_url: null,
              title: "ISO 9001 Certificate",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Credentials that build trust" })).toBeInTheDocument();
    expect(screen.getByAltText("ISO 9001 Certificate")).toBeInTheDocument();
    expect(screen.queryByText("ISO 9001 Certificate")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "ISO 9001 Certificate" }).closest("section")).toHaveAttribute("id", "compliance");
  });
});

describe("ArchitectureSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("renders the planned dual-column architecture block", () => {
      render(
        <NextIntlClientProvider
          locale="en"
          messages={{
            homepage: {
              architectureTitle: "The Global Synergy Architecture",
              architectureDescription: "Support customized Research and Development, support OEM",
              architectureOverlayCta: "Click to view",
              architectureCard1Title: "China: Supply Chain Screening Evaluation Center",
              architectureCard1Summary:
                "Qualification Certification · R&D · Quality Control · Goods Shipment",
              architectureCard2Title: "UK: Business Center",
              architectureCard2Summary:
                "Business Communication · Demand Confirmation · After-sales Management · Order & Contract Signing",
              architectureCard3Title: "Poland: Cargo Distribution Center",
              architectureCard3Summary:
                "Parts Supporting · Logistics & Warehousing · Equipment Integration",
              architectureCard4Title: "OEM & Customized R&D",
              architectureCard4Summary: "R&D Available · Supported EU Labeling",
            },
          }}
        >
          <ArchitectureSection
          aboutUsButton={{
            slot: "product_matrix_about_us",
            label: "About Us",
            href: "/pages/about-us",
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "The Global Synergy Architecture" }),
    ).not.toHaveClass("whitespace-nowrap");
    expect(
      screen.getByText("Support customized Research and Development, support OEM"),
    ).toBeInTheDocument();
    expect(screen.getByAltText("Global logistics network")).toBeInTheDocument();
    expect(screen.getByText("China: Supply Chain Screening Evaluation Center")).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("Qualification Certification") && content.includes("Goods Shipment")),
    ).toBeInTheDocument();
    expect(screen.getByText("UK: Business Center")).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("Business Communication") && content.includes("Order & Contract Signing")),
    ).toBeInTheDocument();
    expect(screen.getByText("Poland: Cargo Distribution Center")).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("Parts Supporting") && content.includes("Equipment Integration")),
    ).toBeInTheDocument();
    expect(screen.getByText("OEM & Customized R&D")).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("R&D Available") && content.includes("Supported EU Labeling")),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/pages/about-us");
    expect(screen.getByText("Click to view")).toBeInTheDocument();
  });

  it("uses slightly larger typography for the Chinese architecture copy", () => {
    render(
      <NextIntlClientProvider
        locale="zh"
        messages={{
          homepage: {
            architectureTitle: "Global Synergy Architecture",
            architectureDescription: "Support customized Research and Development, support OEM",
            architectureOverlayCta: "Click to view",
            architectureCard1Title: "China: Supply Chain Screening Evaluation Center",
            architectureCard1Summary: "Qualification Certification · R&D · Quality Control · Goods Shipment",
            architectureCard2Title: "UK: Business Center",
            architectureCard2Summary:
              "Business Communication · Demand Confirmation · After-sales Management · Order & Contract Signing",
            architectureCard3Title: "Poland: Cargo Distribution Center",
            architectureCard3Summary: "Parts Supporting · Logistics & Warehousing · Equipment Integration",
            architectureCard4Title: "OEM & Customized R&D",
            architectureCard4Summary: "R&D Available · Supported EU Labeling",
          },
        }}
      >
        <ArchitectureSection
          aboutUsButton={{
            slot: "product_matrix_about_us",
            label: "About Us",
            href: "/pages/about-us",
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Global Synergy Architecture" })).toHaveClass(
      "md:text-[3rem]",
    );
    expect(
      screen.getByText("Support customized Research and Development, support OEM"),
    ).toHaveClass("text-[0.98rem]");
    expect(screen.getByText("China: Supply Chain Screening Evaluation Center")).toHaveClass(
      "sm:text-[1.1rem]",
    );
  });

  it("uses slightly larger typography for the Chinese architecture copy", () => {
    render(
      <NextIntlClientProvider
        locale="zh"
        messages={{
          homepage: {
            architectureTitle: "全球协同架构",
            architectureDescription: "支持定制研发，支持 OEM",
            architectureOverlayCta: "点击查看",
            architectureCard1Title: "中国：供应链筛选评估中心",
            architectureCard1Summary: "资质认证 · 研发 · 质量控制 · 货物发运",
            architectureCard2Title: "英国：业务中心",
            architectureCard2Summary: "商务沟通 · 需求确认 · 售后管理 · 订单与合同签订",
            architectureCard3Title: "波兰：物流分拨中心",
            architectureCard3Summary: "配件支持 · 物流仓储 · 设备集成",
            architectureCard4Title: "OEM 与定制研发",
            architectureCard4Summary: "支持研发 · 支持欧盟标签",
          },
        }}
      >
        <ArchitectureSection
          aboutUsButton={{
            slot: "product_matrix_about_us",
            label: "关于我们",
            href: "/pages/about-us",
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "全球协同架构" })).toHaveClass("md:text-[3rem]");
    expect(screen.getByText("支持定制研发，支持 OEM")).toHaveClass("text-[0.98rem]");
    expect(screen.getByText("中国：供应链筛选评估中心")).toHaveClass("sm:text-[1.1rem]");
  });
});

describe("WhyUsProcessSection", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("renders the updated process and quality images on the right side", () => {
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            advantageModuleKicker: "Why Us",
            advantageModuleTitle: "The KWG Advantage",
            advantageModuleSummary:
              "We combine single-product supply, integrated services, and end-to-end delivery management across every project.",
            advantageModuleCta: "About Us",
            advantageModuleMetric1Title: "Years of Experience",
            advantageModuleMetric1Summary: "30+ years in supply chain coordination and QC management.",
            advantageModuleMetric2Title: "Efficient compliant access",
            advantageModuleMetric2Summary:
              "Fast support for CE and UKCA certification and contract requirements.",
            advantageModuleMetric3Title: "Professional design & R&D",
            advantageModuleMetric3Summary:
              "User-centric design that turns needs into scientific research and delivery.",
            advantageModuleProcessBadge: "Process",
            advantageModuleProcessTitle: "Process",
            advantageModuleProcessSummary: "Simple steps that stay clear.",
            advantageModuleProcessList1: "Item 1",
            advantageModuleProcessList2: "Item 2",
            advantageModuleProcessList3: "Item 3",
            advantageModuleMoreLabel: "More",
            advantageModuleQualityBadge: "Quality",
            advantageModuleQualityTitle: "Quality Assurance Center",
            advantageModuleQualitySummary: "Skilled in technology, strict in quality control, reliable in delivery.",
            advantageModuleQualityNote: "Incoming, in-process, final, and shipment checks stay easy to scan.",
            advantageModuleCard1Title: "Card 1",
            advantageModuleCard1Summary: "Card 1 summary",
            advantageModuleCard2Title: "Card 2",
            advantageModuleCard2Summary: "Card 2 summary",
            advantageModuleCard3Title: "Card 3",
            advantageModuleCard3Summary: "Card 3 summary",
          },
        }}
      >
        <WhyUsProcessSection />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Card 1" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Card 2" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Card 3" })).toBeInTheDocument();
    expect(screen.getByAltText("Years of Experience")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage1.jpg"),
    );
    expect(screen.getByAltText("Efficient compliant access")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage2.jpg"),
    );
    expect(screen.getByAltText("Professional design & R&D")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage3.jpg"),
    );
    expect(screen.getByAltText("Card 1")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage4.jpg"),
    );
    expect(screen.getByAltText("Card 2")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage5.jpg"),
    );
    expect(screen.getByAltText("Card 3")).toHaveAttribute(
      "src",
      expect.stringContaining("url=%2Fwhy-us-icons%2Fimage6.jpg"),
    );
    const overviewImage = screen.getByAltText("KWG overview");
    expect(overviewImage.getAttribute("src")).toContain("why-us-overview-v2.jpg");
    const processImage = screen.getByAltText("KWG process overview");
    expect(processImage.getAttribute("src")).toContain("why-us-process.jpg");
    const qualityImage = screen.getByAltText("Quality Assurance Center");
    expect(qualityImage.getAttribute("src")).toContain("why-us-quality.jpg");
  });
});
