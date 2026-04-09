import { notFound } from "next/navigation";

import { ProductForm } from "@/components/admin/product-form";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import {
  archiveProductAction,
  deleteArchivedProductAction,
  restoreProductAction,
  saveProductAction,
} from "@/app/admin/actions";
import {
  getAdminProductById,
  getAdminProductCategories,
  getAdminProductDetailPagesByProductId,
} from "@/lib/admin/queries";

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { id } = await params;
  const product = await getAdminProductById(id);
  const categories = await getAdminProductCategories();
  const detailPages = await getAdminProductDetailPagesByProductId(id);
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      action={saveProductAction}
      archiveAction={archiveProductAction}
      deleteAction={deleteArchivedProductAction}
      categories={categories}
      detailPages={detailPages}
      product={product}
      restoreAction={restoreProductAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
