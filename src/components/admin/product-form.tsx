"use client";

import { useActionState } from "react";

import { getLocalizedFieldName } from "@/lib/admin/forms";
import { resolveAdminMediaUrl } from "@/lib/admin/media";
import type { ProductFormInput } from "@/lib/admin/mutations";
import type { ProductSaveState } from "@/app/admin/actions";
import type { ProductCategoryRecord, ProductDetailPageRecord, ProductRecord } from "@/types/cms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCategorySelect } from "@/components/admin/product-category-select";
import { ProductDetailPagesField } from "@/components/admin/product-detail-pages-field";

function readLocaleValue(record: ProductRecord | null | undefined, field: string, locale: string) {
  return record ? (record[`${field}_${locale}` as keyof ProductRecord] as string | null) : null;
}

function buildDefaults(
  product?: ProductRecord | null,
  initialCoverImageUrl?: string | null,
): ProductFormInput {
  return {
    slug: product?.slug ?? "",
    sort_order: product?.sort_order ?? 0,
    is_published: product?.is_published ?? false,
    cover_image_url: resolveAdminMediaUrl(product?.cover_image_url ?? null, initialCoverImageUrl),
    category_id: product?.category_id ?? null,
    localeValues: {
      en: {
        title: readLocaleValue(product, "title", "en"),
        summary: readLocaleValue(product, "summary", "en"),
        content: readLocaleValue(product, "content", "en"),
        spec_label: readLocaleValue(product, "spec_label", "en"),
        spec_value: readLocaleValue(product, "spec_value", "en"),
      },
      zh: {
        title: readLocaleValue(product, "title", "zh"),
        summary: readLocaleValue(product, "summary", "zh"),
        content: readLocaleValue(product, "content", "zh"),
        spec_label: readLocaleValue(product, "spec_label", "zh"),
        spec_value: readLocaleValue(product, "spec_value", "zh"),
      },
      de: {
        title: readLocaleValue(product, "title", "de"),
        summary: readLocaleValue(product, "summary", "de"),
        content: readLocaleValue(product, "content", "de"),
        spec_label: readLocaleValue(product, "spec_label", "de"),
        spec_value: readLocaleValue(product, "spec_value", "de"),
      },
      pl: {
        title: readLocaleValue(product, "title", "pl"),
        summary: readLocaleValue(product, "summary", "pl"),
        content: readLocaleValue(product, "content", "pl"),
        spec_label: readLocaleValue(product, "spec_label", "pl"),
        spec_value: readLocaleValue(product, "spec_value", "pl"),
      },
    },
  };
}

export function ProductForm({
  product,
  categories = [],
  detailPages = [],
  action,
  archiveAction,
  restoreAction,
  deleteAction,
  initialCoverImageUrl,
}: {
  product?: ProductRecord | null;
  categories?: ProductCategoryRecord[];
  detailPages?: ProductDetailPageRecord[];
  action: (previousState: ProductSaveState, formData: FormData) => Promise<ProductSaveState>;
  archiveAction?: (formData: FormData) => Promise<void>;
  restoreAction?: (formData: FormData) => Promise<void>;
  deleteAction?: (formData: FormData) => Promise<void>;
  initialCoverImageUrl?: string | null;
}) {
  const defaults = buildDefaults(product, initialCoverImageUrl);
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as ProductSaveState);
  const localeValues = defaults.localeValues as Record<
    "en" | "zh" | "de" | "pl",
    NonNullable<typeof defaults.localeValues.en>
  >;

  return (
    <form action={formAction} className="space-y-6">
      <section className="rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge>{product ? "Edit product" : "New product"}</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
              {product ? product.slug : "Create product"}
            </h1>
          </div>
          <div className="flex gap-3">
            <Button
              type="submit"
              name="intent"
              value="draft"
              variant="ghost"
              formNoValidate
              disabled={pending}
            >
              Save draft
            </Button>
            <Button type="submit" name="intent" value="publish" variant="primary" disabled={pending}>
              Publish
            </Button>
            {product && archiveAction && !product.is_archived ? (
              <Button type="submit" formAction={archiveAction} variant="ghost">
                Archive
              </Button>
            ) : null}
            {product && restoreAction && product.is_archived ? (
              <Button type="submit" formAction={restoreAction} variant="ghost">
                Restore
              </Button>
            ) : null}
            {product && deleteAction && product.is_archived ? (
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

      {state.status === "error" ? (
        <p className="rounded-[1.25rem] border border-[#e7b7b3] bg-[#fbefed] px-4 py-3 text-sm text-[#a0514a]">
          {state.error}
        </p>
      ) : null}

      <input type="hidden" name="id" defaultValue={product?.id} />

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
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Cover image URL</span>
          <input
            name="cover_image_url"
            defaultValue={defaults.cover_image_url ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 placeholder:text-[#9bb1a5] focus:border-[#8cb09c]"
          />
        </label>
        <ProductCategorySelect
          categories={categories}
          value={defaults.category_id}
          required
        />
      </section>

      <ProductDetailPagesField
        initialPagesByLocale={{
          en: detailPages.filter((page) => page.locale === "en"),
          zh: detailPages.filter((page) => page.locale === "zh"),
          de: detailPages.filter((page) => page.locale === "de"),
          pl: detailPages.filter((page) => page.locale === "pl"),
        }}
      />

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
                <span className="text-sm font-semibold text-[#17362f]">Spec label</span>
                <input
                  name={`spec_label_${locale}`}
                  defaultValue={localeValues[locale].spec_label ?? ""}
                  className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
                />
              </label>
            </div>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#17362f]">Summary</span>
              <textarea
                name={`summary_${locale}`}
                defaultValue={localeValues[locale].summary ?? ""}
                rows={3}
                className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#17362f]">Legacy fallback content</span>
              <textarea
                name={`content_${locale}`}
                defaultValue={localeValues[locale].content ?? ""}
                rows={6}
                className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#17362f]">Spec value</span>
              <input
                name={`spec_value_${locale}`}
                defaultValue={localeValues[locale].spec_value ?? ""}
                className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
              />
            </label>
          </div>
        ))}
      </section>
    </form>
  );
}
