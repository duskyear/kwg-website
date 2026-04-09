import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { NewsSection } from "./news-section";

vi.mock("next/image", () => ({
  default: ({ alt, src, ...props }: { alt: string; src: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} src={src} {...props} />
  ),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    children,
    href,
    ...props
  }: {
    children?: ReactNode;
    href?: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

beforeAll(() => {
  Object.defineProperty(globalThis, "IntersectionObserver", {
    configurable: true,
    writable: true,
    value: class MockIntersectionObserver {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  });
});

describe("NewsSection", () => {
  it("links the featured news cards", () => {
    const { container } = render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            newsKicker: "News",
            newsTitle: "Latest updates and launches",
          },
          common: {
            readMore: "Read more",
          },
        }}
      >
        <NewsSection
          items={[
            {
              id: "news-1",
              slug: "news-1",
              sort_order: 0,
              is_published: true,
              cover_image_url: "https://example.com/news-1.jpg",
              title: "First update",
              summary: "First summary",
              content: null,
              published_at: "2026-03-31T00:00:00.000Z",
            },
            {
              id: "news-2",
              slug: "news-2",
              sort_order: 1,
              is_published: true,
              cover_image_url: "https://example.com/news-2.jpg",
              title: "Second update",
              summary: "Second summary",
              content: null,
              published_at: "2026-03-19T00:00:00.000Z",
            },
            {
              id: "news-3",
              slug: "news-3",
              sort_order: 2,
              is_published: true,
              cover_image_url: "https://example.com/news-3.jpg",
              title: "Third update",
              summary: "Third summary",
              content: null,
              published_at: "2026-03-11T00:00:00.000Z",
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Latest updates and launches" })).toBeInTheDocument();
    expect(screen.getByAltText("Wind turbines over green fields")).toHaveAttribute("src", "/news-main.jpg");
    expect(screen.getByAltText("First update")).toHaveAttribute("src", "https://example.com/news-1.jpg");
    expect(screen.getByAltText("Second update")).toHaveAttribute("src", "https://example.com/news-2.jpg");
    expect(screen.queryByText("Third update")).not.toBeInTheDocument();
    expect(container.querySelector('a[href="/news/news-1"]')).toBeInTheDocument();
    expect(container.querySelector('a[href="/news/news-2"]')).toBeInTheDocument();
  });
});
