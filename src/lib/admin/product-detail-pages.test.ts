import { describe, expect, it } from "vitest";

import {
  parseProductDetailPagesFormData,
  buildProductDetailPagePayloads,
} from "./product-detail-pages";

describe("parseProductDetailPagesFormData", () => {
  it("parses ordered locale page rows from form data", () => {
    const formData = new FormData();
    formData.set("detail_pages[0].id", "page-1");
    formData.set("detail_pages[0].locale", "en");
    formData.set("detail_pages[0].sort_order", "0");
    formData.set("detail_pages[0].image_url", "products/en/page-1.jpg");
    formData.set("detail_pages[0].title", " Overview ");
    formData.set("detail_pages[0].caption", " Intro page ");
    formData.set("detail_pages[0].alt_text", " Product overview page ");
    formData.set("detail_pages[1].locale", "en");
    formData.set("detail_pages[1].sort_order", "1");
    formData.set("detail_pages[1].image_url", "products/en/page-2.jpg");

    expect(parseProductDetailPagesFormData(formData)).toEqual([
      {
        id: "page-1",
        locale: "en",
        sort_order: 0,
        image_url: "products/en/page-1.jpg",
        title: "Overview",
        caption: "Intro page",
        alt_text: "Product overview page",
      },
      {
        id: null,
        locale: "en",
        sort_order: 1,
        image_url: "products/en/page-2.jpg",
        title: null,
        caption: null,
        alt_text: null,
      },
    ]);
  });

  it("rejects rows without image urls", () => {
    const formData = new FormData();
    formData.set("detail_pages[0].locale", "en");
    formData.set("detail_pages[0].sort_order", "0");
    formData.set("detail_pages[0].image_url", "   ");

    expect(() => parseProductDetailPagesFormData(formData)).toThrow(
      "Product detail page image URL is required.",
    );
  });
});

describe("buildProductDetailPagePayloads", () => {
  it("adds product ids to parsed detail pages", () => {
    expect(
      buildProductDetailPagePayloads("product-1", [
        {
          id: "page-1",
          locale: "en",
          sort_order: 0,
          image_url: "products/en/page-1.jpg",
          title: "Overview",
          caption: null,
          alt_text: null,
        },
      ]),
    ).toEqual([
      {
        id: "page-1",
        product_id: "product-1",
        locale: "en",
        sort_order: 0,
        image_url: "products/en/page-1.jpg",
        title: "Overview",
        caption: null,
        alt_text: null,
      },
    ]);
  });
});
