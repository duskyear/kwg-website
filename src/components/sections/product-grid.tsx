 "use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ProductCard } from "@/types/cms";

export function ProductGrid({
  products,
  kicker,
  title,
  description,
  sectionId = "products",
  showHeading = true,
}: {
  products: ProductCard[];
  kicker?: string;
  title?: string;
  description?: string;
  sectionId?: string;
  showHeading?: boolean;
}) {
  const t = useTranslations("homepage");
  const tc = useTranslations("common");
  const popularDescription = description ?? t("popularDescription");

  return (
    <section id={sectionId} className="space-y-8 md:space-y-10">
      {showHeading ? (
        <SectionHeading
          kicker={kicker ?? t("popularKicker")}
          title={title ?? t("popularTitle")}
          description={popularDescription || null}
        />
      ) : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product, index) => (
          <Reveal key={product.id} delay={index * 0.05}>
            <Link href={`/products/${product.slug}`} className="group block h-full" aria-label={product.title ?? tc("learnMore")}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#d6e1db] bg-white shadow-[0_22px_48px_rgba(39,74,60,0.08)] transition group-hover:-translate-y-1">
                <ProductCardImage
                  src={product.cover_image_url}
                  alt={product.title ?? "Product image"}
                  placeholderLabel={tc("imagePlaceholder")}
                />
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProductCardImage({
  src,
  alt,
  placeholderLabel,
}: {
  src: string | null;
  alt: string;
  placeholderLabel: string;
}) {
  const [failed, setFailed] = useState(false);
  const fallback =
    "/window.svg";

  return (
    <div className="relative h-44 overflow-hidden bg-[linear-gradient(135deg,#dfe8e2_0%,#eff5f0_45%,#d7e3db_100%)] sm:h-52 md:h-56">
      <Image
        src={failed ? fallback : src ?? fallback}
        alt={alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
        className="object-cover transition duration-500 group-hover:scale-105"
        onError={() => setFailed(true)}
      />
      {failed || !src ? (
        <div className="absolute inset-0 flex items-end bg-[linear-gradient(180deg,rgba(23,54,47,0.06)_0%,rgba(23,54,47,0.16)_100%)] p-4">
          <span className="rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-[#4d673c] backdrop-blur-sm">
            {placeholderLabel}
          </span>
        </div>
      ) : null}
    </div>
  );
}
