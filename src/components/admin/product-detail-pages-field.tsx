"use client";

import { useMemo, useState } from "react";

import { locales, type Locale } from "@/lib/i18n/config";
import type { ProductDetailPageRecord } from "@/types/cms";
import { Button } from "@/components/ui/button";
import { LanguageTabs } from "@/components/admin/language-tabs";

type ProductDetailPageDraft = {
  clientId: string;
  id: string | null;
  locale: Locale;
  sort_order: number;
  image_url: string;
  title: string;
  caption: string;
  alt_text: string;
};

function createDraftPage(
  locale: Locale,
  page?: Partial<ProductDetailPageRecord> & { sort_order?: number },
): ProductDetailPageDraft {
  return {
    clientId: `${locale}-${page?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
    id: page?.id ?? null,
    locale,
    sort_order: page?.sort_order ?? 0,
    image_url: page?.image_url ?? "",
    title: page?.title ?? "",
    caption: page?.caption ?? "",
    alt_text: page?.alt_text ?? "",
  };
}

function groupInitialPages(
  initialPagesByLocale?: Partial<Record<Locale, ProductDetailPageRecord[]>>,
) {
  return Object.fromEntries(
    locales.map((locale) => [
      locale,
      (initialPagesByLocale?.[locale] ?? []).map((page) =>
        createDraftPage(locale, page),
      ),
    ]),
  ) as Record<Locale, ProductDetailPageDraft[]>;
}

function flattenPages(pagesByLocale: Record<Locale, ProductDetailPageDraft[]>) {
  return locales.flatMap((locale) =>
    pagesByLocale[locale].map((page, index) => ({
      ...page,
      locale,
      sort_order: index,
    })),
  );
}

export function ProductDetailPagesField({
  initialPagesByLocale,
}: {
  initialPagesByLocale?: Partial<Record<Locale, ProductDetailPageRecord[]>>;
}) {
  const [activeLocale, setActiveLocale] = useState<Locale>("en");
  const [pagesByLocale, setPagesByLocale] = useState<Record<Locale, ProductDetailPageDraft[]>>(
    () => groupInitialPages(initialPagesByLocale),
  );

  const flattenedPages = useMemo(() => flattenPages(pagesByLocale), [pagesByLocale]);
  const activePages = pagesByLocale[activeLocale];

  function updatePage(locale: Locale, clientId: string, next: Partial<ProductDetailPageDraft>) {
    setPagesByLocale((current) => ({
      ...current,
      [locale]: current[locale].map((page) =>
        page.clientId === clientId ? { ...page, ...next } : page,
      ),
    }));
  }

  function addPage(locale: Locale) {
    setPagesByLocale((current) => ({
      ...current,
      [locale]: [
        ...current[locale],
        createDraftPage(locale, {
          sort_order: current[locale].length,
        }),
      ],
    }));
  }

  function removePage(locale: Locale, clientId: string) {
    setPagesByLocale((current) => ({
      ...current,
      [locale]: current[locale].filter((page) => page.clientId !== clientId),
    }));
  }

  function movePage(locale: Locale, clientId: string, direction: "up" | "down") {
    setPagesByLocale((current) => {
      const nextPages = [...current[locale]];
      const index = nextPages.findIndex((page) => page.clientId === clientId);

      if (index < 0) {
        return current;
      }

      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= nextPages.length) {
        return current;
      }

      const [item] = nextPages.splice(index, 1);
      nextPages.splice(targetIndex, 0, item);

      return {
        ...current,
        [locale]: nextPages,
      };
    });
  }

  return (
    <section className="space-y-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Detail pages</p>
          <h2 className="mt-2 text-xl font-semibold text-[#17362f]">
            Brochure page list
          </h2>
        </div>
        <LanguageTabs value={activeLocale} onValueChange={setActiveLocale} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-[#e3ece6] bg-[#fbfdfb] p-4">
        <div>
          <p className="text-sm font-semibold text-[#17362f]">{activeLocale.toUpperCase()}</p>
          <p className="text-xs text-[#658276]">Upload pages in reading order for this locale.</p>
        </div>
        <Button type="button" variant="primary" onClick={() => addPage(activeLocale)}>
          Add page
        </Button>
      </div>

      <div className="space-y-4">
        {activePages.length === 0 ? (
          <div className="rounded-[1.25rem] border border-dashed border-[#cfded5] bg-[#fbfdfb] px-4 py-8 text-sm text-[#658276]">
            No detail pages yet. Add brochure pages for this locale.
          </div>
        ) : (
          activePages.map((page, index) => (
            <div
              key={page.clientId}
              className="space-y-4 rounded-[1.5rem] border border-[#d7e4dd] bg-[#fbfdfb] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#17362f]">
                    Page {index + 1}
                  </p>
                  <p className="text-xs text-[#658276]">
                    {page.locale.toUpperCase()} - order {index + 1}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => movePage(activeLocale, page.clientId, "up")}
                    disabled={index === 0}
                  >
                    Move up
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => movePage(activeLocale, page.clientId, "down")}
                    disabled={index === activePages.length - 1}
                  >
                    Move down
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="border border-[#e7b7b3] bg-white text-[#a0514a] hover:bg-[#fbefed]"
                    onClick={() => removePage(activeLocale, page.clientId)}
                  >
                    Delete page
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-semibold text-[#17362f]">Image URL</span>
                  <input
                    value={page.image_url}
                    onChange={(event) =>
                      updatePage(activeLocale, page.clientId, { image_url: event.target.value })
                    }
                    className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-[#17362f]">Page title</span>
                  <input
                    value={page.title}
                    onChange={(event) =>
                      updatePage(activeLocale, page.clientId, { title: event.target.value })
                    }
                    className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-[#17362f]">Caption</span>
                  <input
                    value={page.caption}
                    onChange={(event) =>
                      updatePage(activeLocale, page.clientId, { caption: event.target.value })
                    }
                    className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                  />
                </label>
                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-semibold text-[#17362f]">Alt text</span>
                  <input
                    value={page.alt_text}
                    onChange={(event) =>
                      updatePage(activeLocale, page.clientId, { alt_text: event.target.value })
                    }
                    className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                  />
                </label>
              </div>
            </div>
          ))
        )}
      </div>

      <div aria-hidden="true" className="hidden">
        {flattenedPages.map((page, index) => (
          <div key={page.clientId}>
            <input name={`detail_pages[${index}].id`} value={page.id ?? ""} readOnly />
            <input name={`detail_pages[${index}].locale`} value={page.locale} readOnly />
            <input
              name={`detail_pages[${index}].sort_order`}
              value={String(page.sort_order)}
              readOnly
            />
            <input name={`detail_pages[${index}].image_url`} value={page.image_url} readOnly />
            <input name={`detail_pages[${index}].title`} value={page.title} readOnly />
            <input name={`detail_pages[${index}].caption`} value={page.caption} readOnly />
            <input name={`detail_pages[${index}].alt_text`} value={page.alt_text} readOnly />
          </div>
        ))}
      </div>
    </section>
  );
}

