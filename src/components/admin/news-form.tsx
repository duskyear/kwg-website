import { getLocalizedFieldName } from "@/lib/admin/forms";
import { resolveAdminMediaUrl } from "@/lib/admin/media";
import type { NewsFormInput } from "@/lib/admin/mutations";
import type { NewsRecord } from "@/types/cms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function readLocaleValue(record: NewsRecord | null | undefined, field: string, locale: string) {
  return record ? (record[`${field}_${locale}` as keyof NewsRecord] as string | null) : null;
}

function buildDefaults(
  record?: NewsRecord | null,
  initialCoverImageUrl?: string | null,
): NewsFormInput {
  return {
    slug: record?.slug ?? "",
    sort_order: record?.sort_order ?? 0,
    is_published: record?.is_published ?? false,
    cover_image_url: resolveAdminMediaUrl(record?.cover_image_url ?? null, initialCoverImageUrl),
    published_at: record?.published_at ?? null,
    localeValues: {
      en: {
        title: readLocaleValue(record, "title", "en"),
        summary: readLocaleValue(record, "summary", "en"),
        content: readLocaleValue(record, "content", "en"),
      },
      zh: {
        title: readLocaleValue(record, "title", "zh"),
        summary: readLocaleValue(record, "summary", "zh"),
        content: readLocaleValue(record, "content", "zh"),
      },
      de: {
        title: readLocaleValue(record, "title", "de"),
        summary: readLocaleValue(record, "summary", "de"),
        content: readLocaleValue(record, "content", "de"),
      },
      pl: {
        title: readLocaleValue(record, "title", "pl"),
        summary: readLocaleValue(record, "summary", "pl"),
        content: readLocaleValue(record, "content", "pl"),
      },
    },
  };
}

export function NewsForm({
  record,
  action,
  archiveAction,
  restoreAction,
  deleteAction,
  initialCoverImageUrl,
}: {
  record?: NewsRecord | null;
  action: (formData: FormData) => Promise<void>;
  archiveAction?: (formData: FormData) => Promise<void>;
  restoreAction?: (formData: FormData) => Promise<void>;
  deleteAction?: (formData: FormData) => Promise<void>;
  initialCoverImageUrl?: string | null;
}) {
  const defaults = buildDefaults(record, initialCoverImageUrl);
  const localeValues = defaults.localeValues as Record<
    "en" | "zh" | "de" | "pl",
    NonNullable<typeof defaults.localeValues.en>
  >;

  return (
    <form action={action} className="space-y-6">
      <section className="rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge>{record ? "Edit news" : "New news"}</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
              {record ? record.slug : "Create news"}
            </h1>
          </div>
          <div className="flex gap-3">
            <Button type="submit" name="intent" value="draft" variant="ghost">
              Save draft
            </Button>
            <Button type="submit" name="intent" value="publish" variant="primary">
              Publish
            </Button>
            {record && archiveAction && !record.is_archived ? (
              <Button type="submit" formAction={archiveAction} variant="ghost">
                Archive
              </Button>
            ) : null}
            {record && restoreAction && record.is_archived ? (
              <Button type="submit" formAction={restoreAction} variant="ghost">
                Restore
              </Button>
            ) : null}
            {record && deleteAction && record.is_archived ? (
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

      <input type="hidden" name="id" defaultValue={record?.id} />

      <section className="grid gap-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)] md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Slug</span>
          <input
            name="slug"
            defaultValue={defaults.slug}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Sort order</span>
          <input
            name="sort_order"
            type="number"
            defaultValue={defaults.sort_order}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Cover image URL</span>
          <input
            name="cover_image_url"
            defaultValue={defaults.cover_image_url ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Published at</span>
          <input
            name="published_at"
            defaultValue={defaults.published_at ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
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
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#17362f]">Title</span>
              <input
                name={`title_${locale}`}
                defaultValue={localeValues[locale].title ?? ""}
                className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
              />
            </label>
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
              <span className="text-sm font-semibold text-[#17362f]">Content</span>
              <textarea
                name={`content_${locale}`}
                defaultValue={localeValues[locale].content ?? ""}
                rows={6}
                className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
              />
            </label>
          </div>
        ))}
      </section>
    </form>
  );
}
