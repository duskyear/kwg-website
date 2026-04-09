import { notFound } from "next/navigation";

import { ProductCategoryForm } from "@/components/admin/product-category-form";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import {
  archiveProductCategoryAction,
  deleteArchivedProductCategoryAction,
  restoreProductCategoryAction,
  saveProductCategoryAction,
} from "@/app/admin/actions";
import { getAdminProductCategoryById } from "@/lib/admin/queries";

export default async function EditProductCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { id } = await params;
  const productCategory = await getAdminProductCategoryById(id);
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  if (!productCategory) {
    notFound();
  }

  return (
    <ProductCategoryForm
      action={saveProductCategoryAction}
      archiveAction={archiveProductCategoryAction}
      deleteAction={deleteArchivedProductCategoryAction}
      productCategory={productCategory}
      restoreAction={restoreProductCategoryAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
