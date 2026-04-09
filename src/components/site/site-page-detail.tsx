import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { DetailPageHeader } from "@/components/site/detail-page-header";
import { DetailPageNav } from "@/components/site/detail-page-nav";
import { normalizeHtmlContent } from "@/lib/html-content";
import type { SitePage } from "@/types/cms";

export async function SitePageDetailTemplate({
  item,
}: {
  item: SitePage;
}) {
  const nav = await getTranslations("nav");
  const t = await getTranslations("detail");
  const summary = item.summary?.trim();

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
      <DetailPageNav backHref="/" backLabel={t("backLabel")} />
      <div className="mx-auto mt-5 max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_rgba(34,68,54,0.12)] sm:mt-6">
        <div className="relative h-[22rem] sm:h-72 md:h-[28rem]">
          <Image
            src={
              item.cover_image_url ??
              "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80"
            }
            alt={item.title ?? "Site page cover"}
            fill
            sizes="(max-width: 1023px) 100vw, 80vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2c25]/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8 md:p-10">
            <h1 className="max-w-3xl text-[1.9rem] font-semibold leading-[1.02] sm:text-3xl md:text-5xl">
              {item.title}
            </h1>
            {summary ? (
              <p className="mt-3 max-w-3xl text-[0.92rem] leading-7 text-white/78 sm:mt-4 sm:text-sm md:text-base">
                {summary}
              </p>
            ) : null}
          </div>
        </div>
        <div className="p-5 sm:p-8 md:p-10">
          <article
            className="prose prose-slate max-w-none prose-headings:text-[#16342d] prose-p:text-[#5b7168] prose-li:text-[#5b7168] prose-headings:leading-tight"
            dangerouslySetInnerHTML={{ __html: normalizeHtmlContent(item.content) }}
          />
        </div>
      </div>
    </main>
  );
}
