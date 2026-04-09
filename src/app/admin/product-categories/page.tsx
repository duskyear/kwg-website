import Link from "next/link";

import { ContentListTable } from "@/components/admin/content-list-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getProductCategoryAdminStatus } from "@/lib/admin/product-categories";
import { getAdminProductCategories } from "@/lib/admin/queries";
import type { ProductCategoryRecord } from "@/types/cms";

export default async function AdminProductCategoriesPage() {
  const categories = await getAdminProductCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Product Matrix</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#17362f]">Product Matrix</h1>
        </div>
        <Button asChild variant="primary">
          <Link href="/admin/product-categories/new">New Product Matrix</Link>
        </Button>
      </div>

      <ContentListTable<ProductCategoryRecord>
        rows={categories}
        emptyMessage="No Product Matrix items have been created yet."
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
            render: (row) => <StatusBadge status={getProductCategoryAdminStatus(row)} />,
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
                <Link href={`/admin/product-categories/${row.id}`}>Edit</Link>
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
}
