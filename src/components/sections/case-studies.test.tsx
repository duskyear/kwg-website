import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { CaseStudies } from "@/components/sections/case-studies";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: ReactNode; href?: string; [key: string]: unknown }) => (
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

describe("CaseStudies", () => {
  beforeAll(() => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: intersectionObserverMock,
    });
  });

  it("uses a four-column desktop grid for the case cards", () => {
    const { container } = render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            casesKicker: "Cases",
            casesTitle: "Recent projects and results",
          },
          common: {
            readMore: "Read more",
          },
        }}
      >
        <CaseStudies
          items={[
            {
              id: "case-1",
              slug: "green-energy",
              sort_order: 0,
              is_published: true,
              cover_image_url: "https://example.com/1.jpg",
              title: "Green Energy Integration",
              summary: "Summary one",
              content: "",
            },
            {
              id: "case-2",
              slug: "wind-power",
              sort_order: 1,
              is_published: true,
              cover_image_url: "https://example.com/2.jpg",
              title: "Wind & Power Energy",
              summary: "Summary two",
              content: "",
            },
            {
              id: "case-3",
              slug: "water-treatment",
              sort_order: 2,
              is_published: true,
              cover_image_url: "https://example.com/3.jpg",
              title: "Water Treatment",
              summary: "Summary three",
              content: "",
            },
            {
              id: "case-4",
              slug: "sanitation-machinery",
              sort_order: 3,
              is_published: true,
              cover_image_url: "https://example.com/4.jpg",
              title: "Environmental Municipal Sanitation Machinery",
              summary: "Summary four",
              content: "",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Recent projects and results" })).toBeInTheDocument();
    expect(container.querySelector("#cases > div.grid")).toHaveClass("lg:grid-cols-4");
    expect(container.querySelector('a[href="/cases/green-energy"]')).toBeInTheDocument();
  });
});
