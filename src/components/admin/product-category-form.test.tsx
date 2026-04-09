import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ProductCategoryForm } from "./product-category-form";

describe("ProductCategoryForm", () => {
  it("shows restore and delete actions for archived categories", () => {
    render(
      <ProductCategoryForm
        action={vi.fn()}
        archiveAction={vi.fn()}
        deleteAction={vi.fn()}
        restoreAction={vi.fn()}
        productCategory={{
          id: "category-1",
          slug: "industrial-equipment",
          sort_order: 1,
          is_published: true,
          is_archived: true,
          cover_image_url: null,
          title_en: "Industrial Equipment",
          title_zh: null,
          title_de: null,
          title_pl: null,
          description_en: "Skid systems",
          description_zh: null,
          description_de: null,
          description_pl: null,
        }}
      />,
    );

    expect(screen.getByText("Edit Product Matrix")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Restore" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Delete permanently" }),
    ).toBeInTheDocument();
  });
});
