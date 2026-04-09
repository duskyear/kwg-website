import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductCategorySelect } from "./product-category-select";
import type { ProductCategoryRecord } from "@/types/cms";

const categories: ProductCategoryRecord[] = [
  {
    id: "category-1",
    slug: "industrial-equipment",
    sort_order: 0,
    is_published: true,
    is_archived: false,
    cover_image_url: null,
    title_en: "Industrial Equipment",
    title_zh: null,
    title_de: null,
    title_pl: null,
    description_en: "Skid systems",
    description_zh: null,
    description_de: null,
    description_pl: null,
  },
  {
    id: "category-2",
    slug: "energy-systems",
    sort_order: 1,
    is_published: true,
    is_archived: false,
    cover_image_url: null,
    title_en: "Energy Systems",
    title_zh: null,
    title_de: null,
    title_pl: null,
    description_en: "Energy modules",
    description_zh: null,
    description_de: null,
    description_pl: null,
  },
];

describe("ProductCategorySelect", () => {
  it("renders the placeholder and category options", () => {
    render(<ProductCategorySelect categories={categories} />);

    expect(screen.getByRole("option", { name: "Select category" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Industrial Equipment" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Energy Systems" })).toBeInTheDocument();
  });

  it("uses the selected category id as the default value", () => {
    render(<ProductCategorySelect categories={categories} value="category-2" />);

    const select = screen.getByLabelText("Category");
    expect(select).toHaveValue("category-2");
  });
});
