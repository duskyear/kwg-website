import { ProductForm } from "@/components/admin/product-form";
import { saveProductAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import { getAdminProductCategories } from "@/lib/admin/queries";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);
  const categories = await getAdminProductCategories();

  return (
    <ProductForm
      action={saveProductAction}
      categories={categories}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
