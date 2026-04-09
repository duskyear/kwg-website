import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { DetailPageHeader } from "@/components/site/detail-page-header";
import { DetailPageNav } from "@/components/site/detail-page-nav";
import { Link } from "@/i18n/navigation";
import type { ProductCard, ProductCategory } from "@/types/cms";

const PRODUCT_CARD_FALLBACK =
  "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80";

export async function ProductCategoryPage({
  category,
  products,
}: {
  category: ProductCategory;
  products: ProductCard[];
}) {
  const nav = await getTranslations("nav");
  const t = await getTranslations("detail");
  const tc = await getTranslations("common");

  return (
    <main className="min-h-screen bg-[#f3f7f4] pb-16">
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
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10 md:px-6">
        <div className="rounded-[2rem] bg-white p-5 shadow-[0_24px_60px_rgba(19,68,52,0.12)] sm:p-8 md:p-10">
          <h1 className="text-[1.9rem] font-semibold leading-[1.05] text-[#17362f] sm:text-3xl md:text-4xl">
            {category.title ?? category.slug}
          </h1>
          {category.description ? (
            <p className="mt-3 max-w-3xl text-[0.92rem] leading-7 text-[#5b7168] sm:text-sm md:text-base">
              {category.description}
            </p>
          ) : null}
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-6xl px-4 md:mt-10 md:px-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              aria-label={product.title ?? tc("learnMore")}
              className="group block h-full rounded-[1.75rem] outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-[#136E5C]/25"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#d6e1db] bg-white shadow-[0_22px_48px_rgba(39,74,60,0.08)] transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_28px_56px_rgba(39,74,60,0.12)]">
                <div className="relative h-44 bg-[#e2ece7] sm:h-52 md:h-56">
                  <Image
                    src={product.cover_image_url ?? PRODUCT_CARD_FALLBACK}
                    alt={product.title ?? "Product image"}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-4 sm:p-5 md:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-[1.02rem] font-semibold text-[#16342d] sm:text-lg">
                      {product.title}
                    </h3>
                    <span className="rounded-full bg-[#eef6cf] px-3 py-1 text-xs font-semibold text-[#4c683b]">
                      {product.spec_value}
                    </span>
                  </div>
                  <p className="clamp-3 flex-1 text-[0.9rem] leading-[1.62] text-[#5b7168] sm:text-sm">
                    {product.summary}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#ebf0ec] pt-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a8f86]">
                      {product.spec_label}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#136E5C]">
                      {tc("learnMore")}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
