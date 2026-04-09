import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { NewsArticle } from "@/types/cms";

const FEATURED_NEWS_IMAGE = "/news-main.jpg";
const FALLBACK_NEWS_IMAGE =
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80";

export function NewsSection({ items }: { items: NewsArticle[] }) {
  const t = useTranslations("homepage");
  const tc = useTranslations("common");
  const featuredItems = items.slice(0, 2);

  return (
    <section id="news" className="space-y-8 md:space-y-10">
      <SectionHeading kicker={t("newsKicker")} title={t("newsTitle")} />
      <div className="space-y-4 sm:space-y-5">
        <Reveal>
          <article className="overflow-hidden rounded-[2rem] border border-[#d6e1db] bg-white shadow-[0_20px_50px_rgba(40,72,60,0.08)]">
            <div className="relative aspect-[16/8.2] min-h-[240px] bg-[#d8e6e1] sm:min-h-[320px]">
              <Image
                src={FEATURED_NEWS_IMAGE}
                alt="Wind turbines over green fields"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </article>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <Link href={`/news/${item.slug}`} className="group block h-full" aria-label={item.title ?? tc("readMore")}>
                <article className="overflow-hidden rounded-[1.5rem] border border-[#dbe3df] bg-[#f6f8f6] shadow-[0_14px_34px_rgba(40,72,60,0.05)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_40px_rgba(40,72,60,0.09)]">
                  <div className="relative aspect-[16/9] bg-[#d8e6e1]">
                    <Image
                      src={item.cover_image_url ?? FALLBACK_NEWS_IMAGE}
                      alt={item.title ?? "News image"}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-3 p-4 sm:p-5">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7a8f86]">
                      <CalendarDays className="h-4 w-4" />
                      <span>{item.published_at?.slice(0, 10) ?? "2026-03-31"}</span>
                    </div>
                    <h3 className="text-[1.02rem] font-semibold leading-[1.18] text-[#15342c] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="clamp-3 text-[0.9rem] leading-[1.62] text-[#5b7168] sm:text-sm">
                      {item.summary}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#136E5C]">
                      {tc("readMore")}
                    </span>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
