import { getLocalizedFieldName } from "@/lib/admin/forms";
import { resolveAdminMediaUrl } from "@/lib/admin/media";
import type { ProductCategoryFormInput } from "@/lib/admin/mutations";
import type { ProductCategoryRecord } from "@/types/cms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function readLocaleValue(
  record: ProductCategoryRecord | null | undefined,
  field: string,
  locale: string,
) {
  return record ? (record[`${field}_${locale}` as keyof ProductCategoryRecord] as string | null) : null;
}

function buildDefaults(
  productCategory?: ProductCategoryRecord | null,
  initialCoverImageUrl?: string | null,
): ProductCategoryFormInput {
  return {
    slug: productCategory?.slug ?? "",
    sort_order: productCategory?.sort_order ?? 0,
    is_published: productCategory?.is_published ?? false,
    is_archived: productCategory?.is_archived ?? false,
    cover_image_url: resolveAdminMediaUrl(
      productCategory?.cover_image_url ?? null,
      initialCoverImageUrl,
    ),
    localeValues: {
      en: {
        title: readLocaleValue(productCategory, "title", "en"),
        description: readLocaleValue(productCategory, "description", "en"),
      },
      zh: {
        title: readLocaleValue(productCategory, "title", "zh"),
        description: readLocaleValue(productCategory, "description", "zh"),
      },
      de: {
        title: readLocaleValue(productCategory, "title", "de"),
        description: readLocaleValue(productCategory, "description", "de"),
      },
      pl: {
        title: readLocaleValue(productCategory, "title", "pl"),
        description: readLocaleValue(productCategory, "description", "pl"),
      },
    },
  };
}

export function ProductCategoryForm({
  productCategory,
  action,
  archiveAction,
  restoreAction,
  deleteAction,
  initialCoverImageUrl,
}: {
  productCategory?: ProductCategoryRecord | null;
  action: (formData: FormData) => Promise<void>;
  archiveAction?: (formData: FormData) => Promise<void>;
  restoreAction?: (formData: FormData) => Promise<void>;
  deleteAction?: (formData: FormData) => Promise<void>;
  initialCoverImageUrl?: string | null;
}) {
  const defaults = buildDefaults(productCategory, initialCoverImageUrl);
  const localeValues = defaults.localeValues as Record<
    "en" | "zh" | "de" | "pl",
    NonNullable<typeof defaults.localeValues.en>
  >;

  return (
    <form action={action} className="space-y-6">
      <section className="rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge>{productCategory ? "Edit Product Matrix" : "New Product Matrix"}</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
              {productCategory ? productCategory.slug : "Create Product Matrix"}
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" name="intent" value="draft" variant="ghost">
              Save draft
            </Button>
            <Button type="submit" name="intent" value="publish" variant="primary">
              Publish
            </Button>
            {productCategory && archiveAction && !productCategory.is_archived ? (
              <Button type="submit" formAction={archiveAction} variant="ghost">
                Archive
              </Button>
            ) : null}
            {productCategory && restoreAction && productCategory.is_archived ? (
              <Button type="submit" formAction={restoreAction} variant="ghost">
                Restore
              </Button>
            ) : null}
            {productCategory && deleteAction && productCategory.is_archived ? (
              <Button
                type="submit"
                formAction={deleteAction}
                variant="ghost"
                className="border border-[#e7b7b3] bg-white text-[#a0514a] hover:bg-[#fbefed]"
              >
                Delete permanently
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <input type="hidden" name="id" defaultValue={productCategory?.id} />
      <input
        type="hidden"
        name="is_archived"
        defaultValue={productCategory?.is_archived ? "true" : "false"}
      />

      <section className="grid gap-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)] md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Slug</span>
          <input
            name="slug"
            defaultValue={defaults.slug}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 placeholder:text-[#9bb1a5] focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Sort order</span>
          <input
            name="sort_order"
            type="number"
            defaultValue={defaults.sort_order}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 placeholder:text-[#9bb1a5] focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-[#17362f]">Cover image URL</span>
          <input
            name="cover_image_url"
            defaultValue={defaults.cover_image_url ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 placeholder:text-[#9bb1a5] focus:border-[#8cb09c]"
          />
        </label>
      </section>

      <section className="space-y-4">
        {(["en", "zh", "de", "pl"] as const).map((locale) => (
          <div
            key={locale}
            className="space-y-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#17362f]">
                {locale.toUpperCase()} content
              </h2>
              <span className="text-xs uppercase tracking-[0.2em] text-[#658276]">
                {getLocalizedFieldName("title", locale)}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-[#17362f]">Title</span>
                <input
                  name={`title_${locale}`}
                  defaultValue={localeValues[locale].title ?? ""}
                  className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-[#17362f]">Description</span>
                <textarea
                  name={`description_${locale}`}
                  defaultValue={localeValues[locale].description ?? ""}
                  rows={3}
                  className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
                />
              </label>
            </div>
          </div>
        ))}
      </section>
    </form>
  );
}
