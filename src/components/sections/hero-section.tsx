import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Reveal } from "@/components/reveal";
import { KwgLogo } from "@/components/site/kwg-logo";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { HomepageBanner, SiteCtaButton, SiteSettings } from "@/types/cms";

const HERO_FEATURE_LEFT_IMAGE =
  "/hero-feature-left.jpg";
const HERO_FEATURE_CENTER_IMAGE =
  "/2.jpg";
const HERO_FEATURE_RIGHT_IMAGE =
  "/hero-feature-right.jpg";
const HERO_BACKGROUND_IMAGE = "/hero-main.jpg";

export function HeroSection({
  banner,
  settings,
  aboutUsButton,
}: {
  banner: HomepageBanner | null;
  settings: SiteSettings | null;
  aboutUsButton?: SiteCtaButton | null;
}) {
  const t = useTranslations("homepage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const heroImage =
    banner?.cover_image_url ??
    HERO_BACKGROUND_IMAGE;
  const heroTitle = banner?.title ?? t("fallbackHeroTitle");
  const heroLines = heroTitle
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const heroSummary = settings?.hero_summary ?? banner?.summary ?? t("fallbackHeroSummary");
  const shouldInsertSummary = heroLines.length === 2 && Boolean(heroSummary);
  const heroSecondaryCta =
    locale !== "en" &&
    settings?.hero_secondary_cta?.trim().toLowerCase() === "view projects"
      ? tc("viewProjects")
      : settings?.hero_secondary_cta ?? tc("viewProjects");

  return (
    <section className="relative overflow-hidden">
      <div className="relative overflow-hidden bg-white text-white">
        <Image
          src={heroImage}
          alt={banner?.title ?? "Industrial overview"}
          width={1800}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover opacity-100"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/42 via-black/18 to-black/24" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/6 via-transparent to-black/18" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(255,255,255,0.14),transparent_28%)]" />
        <div className="relative mx-auto flex min-h-[calc(72svh-72px)] max-w-7xl flex-col px-4 pb-10 pt-8 md:min-h-[760px] md:px-6 md:pb-16 md:pt-14 lg:min-h-[820px] lg:pb-20 lg:pt-16">
          <Reveal>
            <div className="max-w-[860px]">
              <KwgLogo className="mb-4 block h-[56px] w-[94px] md:h-[80px] md:w-[132px] lg:h-[92px] lg:w-[152px]" />
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/74 backdrop-blur-sm">
                {settings?.hero_kicker ?? banner?.kicker ?? t("fallbackHeroKicker")}
              </span>
              <h1 className="mt-3 max-w-[860px] text-[1.6rem] font-semibold leading-[0.96] tracking-tight sm:text-[2rem] md:text-[3rem] md:leading-[0.9] lg:text-[3.55rem] lg:leading-[0.9]">
                {shouldInsertSummary ? (
                  <>
                    <span className="block">{heroLines[0]}</span>
                    <span className="block text-[0.78em] leading-[0.92] tracking-tight text-white/98 md:text-[0.74em]">
                      {heroSummary}
                    </span>
                    <span className="block">{heroLines[1]}</span>
                  </>
                ) : (
                  heroLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))
                )}
              </h1>
              <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href={banner?.cta_href ?? "#products"}>
                    {banner?.cta_label ?? tc("exploreProducts")}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="hidden w-full sm:inline-flex sm:w-auto"
                >
                  <a href="#cases">
                    <PlayCircle className="h-4 w-4" />
                    {heroSecondaryCta}
                  </a>
                </Button>
                {aboutUsButton?.href ? (
                  <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                    <Link href={aboutUsButton.href}>{aboutUsButton.label ?? "About Us"}</Link>
                  </Button>
                ) : null}
              </div>
            </div>
          </Reveal>

          <div className="flex-1" />

          <Reveal delay={0.08}>
            <div
              data-testid="hero-feature-grid"
              className="mx-auto grid w-full max-w-[1120px] grid-cols-2 gap-3 lg:grid-cols-[1.1fr_0.82fr_1.1fr] lg:items-stretch lg:gap-4"
            >
              <article
                data-testid="hero-feature-card-left"
                className="relative order-1 min-h-[132px] overflow-hidden rounded-[2rem] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:order-1 lg:min-h-[240px]"
              >
                <Image
                  src={HERO_FEATURE_LEFT_IMAGE}
                  alt={t("heroFeatureLeftAlt")}
                  fill
                  sizes="(max-width: 1023px) 50vw, 36vw"
                  className="object-cover object-center"
                />
              </article>

              <article
                data-testid="hero-feature-card-center"
                className="relative order-3 col-span-2 -mx-1 -mt-8 sm:mx-0 sm:mt-0 lg:order-2 lg:col-span-1 lg:min-h-[240px]"
              >
                <div className="overflow-hidden rounded-[1.5rem] bg-[#257b62] lg:hidden">
                  <Image
                    src="/hero-feature-center-mobile-card.png"
                    alt=""
                    aria-hidden="true"
                    width={1262}
                    height={271}
                    sizes="(max-width: 1023px) 100vw, 28vw"
                    data-testid="hero-feature-center-mobile-art"
                    className="h-auto w-[100%] max-w-none translate-x-[6%] translate-y-[8%]"
                  />
                </div>
                <div className="absolute inset-0 hidden overflow-hidden rounded-[2rem] bg-[#157c69] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:block">
                  <Image
                    src={HERO_FEATURE_CENTER_IMAGE}
                    alt={t("heroFeatureCenterAlt")}
                    fill
                    sizes="(max-width: 1023px) 100vw, 28vw"
                    className="object-cover object-center"
                  />
                </div>
              </article>

              <article
                data-testid="hero-feature-card-right"
                className="relative order-2 min-h-[132px] overflow-hidden rounded-[2rem] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:order-3 lg:min-h-[240px]"
              >
                <Image
                  src={HERO_FEATURE_RIGHT_IMAGE}
                  alt={t("heroFeatureRightAlt")}
                  fill
                  sizes="(max-width: 1023px) 100vw, 36vw"
                  className="object-cover object-center"
                />
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
