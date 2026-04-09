import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { ProductGrid } from "./product-grid";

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

describe("ProductGrid", () => {
  it("makes each card link to its detail page", () => {
    const { container } = render(
      <NextIntlClientProvider
        locale="en"
        messages={{
          homepage: {
            popularKicker: "Products",
            popularTitle: "Featured industrial products",
            popularDescription: "",
          },
          common: {
            learnMore: "Learn more",
            imagePlaceholder: "Image placeholder",
          },
        }}
      >
        <ProductGrid
          products={[
            {
              id: "product-1",
              slug: "kwg-pump",
              sort_order: 0,
              is_published: true,
              cover_image_url: "https://example.com/pump.jpg",
              title: "KWG Industrial Equipment",
              summary: "Product summary",
              spec_label: "Type",
              spec_value: "A1",
              category_id: null,
            },
          ]}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole("heading", { name: "Featured industrial products" })).toBeInTheDocument();
    expect(screen.getByText("KWG Industrial Equipment")).toBeInTheDocument();
    expect(container.querySelector('a[href="/products/kwg-pump"]')).toBeInTheDocument();
  });
});
