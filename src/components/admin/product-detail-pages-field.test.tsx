import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ProductDetailPagesField } from "./product-detail-pages-field";

describe("ProductDetailPagesField", () => {
  it("adds and deletes pages for the active locale", async () => {
    const user = userEvent.setup();

    render(
      <ProductDetailPagesField
        initialPagesByLocale={{
          en: [
            {
              id: "page-1",
              product_id: "product-1",
              locale: "en",
              sort_order: 0,
              image_url: "https://example.com/page-1.jpg",
              title: "Overview",
              caption: "Intro page",
              alt_text: "Page 1",
            },
          ],
        }}
      />,
    );

    expect(screen.getAllByDisplayValue("https://example.com/page-1.jpg")[0]).toBeInTheDocument();
    expect(
      document.querySelectorAll('input[name$=".image_url"][name^="detail_pages["]'),
    ).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: /add page/i }));

    expect(
      document.querySelectorAll('input[name$=".image_url"][name^="detail_pages["]'),
    ).toHaveLength(2);
    expect(document.querySelector('input[name="detail_pages[1].image_url"]')).toHaveValue("");

    await user.click(screen.getAllByRole("button", { name: /delete page/i })[1]);

    expect(
      document.querySelectorAll('input[name$=".image_url"][name^="detail_pages["]'),
    ).toHaveLength(1);
  });

  it("reorders pages inside the active locale", async () => {
    const user = userEvent.setup();

    render(
      <ProductDetailPagesField
        initialPagesByLocale={{
          en: [
            {
              id: "page-1",
              product_id: "product-1",
              locale: "en",
              sort_order: 0,
              image_url: "https://example.com/page-1.jpg",
              title: "Overview",
              caption: "Intro page",
              alt_text: "Page 1",
            },
            {
              id: "page-2",
              product_id: "product-1",
              locale: "en",
              sort_order: 1,
              image_url: "https://example.com/page-2.jpg",
              title: "Specs",
              caption: "Second page",
              alt_text: "Page 2",
            },
          ],
        }}
      />,
    );

    await user.click(screen.getAllByRole("button", { name: /move down/i })[0]);

    expect(document.querySelector('input[name="detail_pages[0].image_url"]')).toHaveValue(
      "https://example.com/page-2.jpg",
    );
    expect(document.querySelector('input[name="detail_pages[1].image_url"]')).toHaveValue(
      "https://example.com/page-1.jpg",
    );
  });
});
