import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CaseStudy } from "@/types/cms";

export function CaseStudies({ items }: { items: CaseStudy[] }) {
  const t = useTranslations("homepage");
  const tc = useTranslations("common");

  return (
    <section id="cases" className="space-y-8 md:space-y-10">
      <SectionHeading kicker={t("casesKicker")} title={t("casesTitle")} />
      <div className="grid gap-4 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06}>
            <Link href={`/cases/${item.slug}`} className="group block h-full" aria-label={item.title ?? tc("readMore")}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#183f35] text-white shadow-[0_24px_60px_rgba(18,60,48,0.22)]">
                <div className="relative h-48 sm:h-52 md:h-64">
                  <Image
                    src={
                      item.cover_image_url ??
                      "https://images.unsplash.com/photo-1497436072909-f5e4be8a7e9d?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={item.title ?? "Case study image"}
                    fill
                    sizes="(max-width: 1023px) 100vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/14 via-black/4 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-4 sm:p-5 md:p-6">
                  <h3 className="min-h-[2.6em] line-clamp-2 text-[1.02rem] font-semibold leading-tight sm:min-h-[2.4em] sm:text-[1.08rem] md:text-[1.12rem]">
                    {item.title}
                  </h3>
                  {item.summary?.trim() ? (
                    <p className="clamp-3 text-[0.9rem] leading-[1.62] text-white/72 sm:text-sm">
                      {item.summary}
                    </p>
                  ) : null}
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#d2e655]">
                    {tc("readMore")}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
