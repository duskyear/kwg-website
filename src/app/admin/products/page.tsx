import Link from "next/link";

import { ContentListTable } from "@/components/admin/content-list-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getProductAdminStatus } from "@/lib/admin/products";
import { getAdminProductCategories, getAdminProducts } from "@/lib/admin/queries";
import type { ProductCategoryRecord, ProductRecord } from "@/types/cms";

function getCategoryLabel(category: ProductCategoryRecord) {
  return (
    category.title_en ??
    category.title_zh ??
    category.title_de ??
    category.title_pl ??
    category.slug
  );
}

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    getAdminProducts(),
    getAdminProductCategories(),
  ]);
  const categoryLabelById = new Map(
    categories.map((category) => [category.id, getCategoryLabel(category)]),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Products</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#17362f]">Product catalog</h1>
        </div>
        <Button asChild variant="primary">
          <Link href="/admin/products/new">New product</Link>
        </Button>
      </div>

      <ContentListTable<ProductRecord>
        rows={products}
        emptyMessage="No products have been created yet."
        columns={[
          {
            header: "Title",
            render: (row) => (
              <div>
                <p className="font-semibold text-[#17362f]">{row.title_en ?? row.slug}</p>
                <p className="text-xs text-[#658276]">{row.slug}</p>
              </div>
            ),
          },
          {
            header: "Status",
            render: (row) => <StatusBadge status={getProductAdminStatus(row)} />,
          },
          {
            header: "Category",
            render: (row) => (
              <span className="text-[#658276]">
                {row.category_id ? categoryLabelById.get(row.category_id) ?? "Unassigned" : "Unassigned"}
              </span>
            ),
          },
          {
            header: "Updated",
            render: (row) => (
              <span className="text-[#658276]">{row.updated_at ?? row.created_at ?? "-"}</span>
            ),
          },
          {
            header: "Action",
            render: (row) => (
              <Button asChild variant="ghost">
                <Link href={`/admin/products/${row.id}`}>Edit</Link>
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
}
