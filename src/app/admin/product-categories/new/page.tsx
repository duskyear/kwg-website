import { ProductCategoryForm } from "@/components/admin/product-category-form";
import { saveProductCategoryAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";

export default async function NewProductCategoryPage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  return (
    <ProductCategoryForm
      action={saveProductCategoryAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
