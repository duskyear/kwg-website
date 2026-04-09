import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { DetailPageHeader } from "@/components/site/detail-page-header";
import { DetailPageNav } from "@/components/site/detail-page-nav";
import { DetailImageViewer } from "@/components/site/detail-image-viewer";
import { Link } from "@/i18n/navigation";
import type { CaseStudy, NewsArticle, ProductDetail } from "@/types/cms";

type DetailEntity = ProductDetail | CaseStudy | NewsArticle;

export async function DetailPageTemplate({
  item,
  type,
}: {
  item: DetailEntity;
  type: "products" | "cases" | "news";
}) {
  const nav = await getTranslations("nav");
  const t = await getTranslations("detail");
  const typeLabel = t(`type.${type}`);
  const category = type === "products" && "category" in item ? item.category : null;
  const categoryHref =
    type === "products" && category ? `/products/category/${category.slug}` : null;

  return (
    <main className="min-h-screen bg-[#f3f7f4] pb-16 sm:pb-20">
      <DetailPageHeader
        homeHref="/"
        requestQuoteHref="/pages/request-quote"
        contactHref="/#footer"
        labels={{
          home: nav("home"),
          about: nav("about"),
          productMatrix: nav("productMatrix"),
          compliance: nav("compliance"),
          requestQuote: nav("requestQuote"),
          contactUs: nav("contactUs"),
        }}
      />
      <DetailPageNav
        backHref={categoryHref ?? "/"}
        backLabel={t("backLabel")}
        breadcrumbLabel={category?.title ?? (category ? typeLabel : null)}
        breadcrumbHref={null}
        breadcrumbFallbackLabel={null}
      />
      <div className="mx-auto mt-5 max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_rgba(34,68,54,0.12)] sm:mt-6">
        <div className="relative h-[22rem] sm:h-72 md:h-[28rem]">
          <Image
            src={
              item.cover_image_url ??
              "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80"
            }
            alt={item.title ?? "Detail cover"}
            fill
            sizes="(max-width: 1023px) 100vw, 80vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-black/6 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8 md:p-10">
            <div className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/72 sm:text-xs">
              {typeLabel}
            </div>
            <h1 className="mt-3 max-w-3xl text-[1.9rem] font-semibold leading-[1.02] sm:text-3xl md:text-5xl">
              {item.title}
            </h1>
            <p className="mt-3 max-w-3xl text-[0.92rem] leading-7 text-white/78 sm:mt-4 sm:text-sm md:text-base">
              {item.summary}
            </p>
            {"category" in item && item.category ? (
              <div className="mt-5 sm:mt-6">
                {item.category_is_visible ? (
                  <Link
                    href={`/products/category/${item.category.slug}`}
                    className="inline-flex items-center rounded-full border border-white/20 bg-white/12 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/18 sm:text-xs"
                  >
                    {item.category.title ?? t("backLabel")}
                  </Link>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/12 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs">
                    {item.category.title ?? t("backLabel")}
                  </span>
                )}
              </div>
            ) : null}
          </div>
        </div>
        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[0.65fr,1fr] md:p-10">
          <aside className="space-y-5 sm:space-y-6">
            {"published_at" in item ? (
              <div className="rounded-[1.5rem] bg-[#eff5f0] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#72857d] sm:text-xs">
                  <CalendarDays className="h-4 w-4" />
                  {t("publishedOn")}
                </div>
                <div className="mt-3 text-[0.92rem] font-semibold text-[#16342d] sm:text-sm">
                  {item.published_at?.slice(0, 10) ?? "2026-03-31"}
                </div>
              </div>
            ) : null}
            {"spec_label" in item ? (
              <div className="rounded-[1.5rem] bg-[#136E5C] p-4 text-white sm:p-5">
                <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/70 sm:text-xs">
                  {t("specification")}
                </div>
                <div className="mt-3 text-[1rem] font-semibold sm:text-lg">{item.spec_label}</div>
                <div className="mt-2 text-[0.9rem] text-white/78 sm:text-sm">{item.spec_value}</div>
              </div>
            ) : null}
          </aside>
          {"detail_pages" in item && item.detail_pages.length > 0 ? (
            <div className="space-y-6">
              {item.detail_pages.map((page, index) => (
                <DetailImageViewer
                  key={page.id}
                  src={page.image_url}
                  alt={page.alt_text ?? `${item.title ?? "Detail page"} ${index + 1}`}
                  title={page.title}
                  caption={page.caption}
                />
              ))}
            </div>
          ) : (
            <article className="prose prose-slate max-w-none prose-headings:text-[#16342d] prose-p:text-[#5b7168] prose-headings:leading-tight">
              {(item.content ?? "")
                .split("\n")
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={`${item.id}-${index}`}>{paragraph}</p>
                ))}
            </article>
          )}
        </div>
      </div>
    </main>
  );
}
