import Image from "next/image";
import {
  ArrowRight,
  Check,
  BriefcaseBusiness,
  Globe,
  Shield,
  Workflow,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/section-heading";
import type {
  Certificate,
  IndustryCard,
  ProductCategory,
  SiteCtaButton,
} from "@/types/cms";

const PRODUCT_MATRIX_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
] as const;

const ARCHITECTURE_CARD_ITEMS = [
  {
    icon: Workflow,
    titleKey: "architectureCard1Title",
    summaryKey: "architectureCard1Summary",
  },
  {
    icon: BriefcaseBusiness,
    titleKey: "architectureCard2Title",
    summaryKey: "architectureCard2Summary",
  },
  {
    icon: Shield,
    titleKey: "architectureCard3Title",
    summaryKey: "architectureCard3Summary",
  },
  {
    icon: Globe,
    titleKey: "architectureCard4Title",
    summaryKey: "architectureCard4Summary",
  },
] as const;

const WHY_US_PROCESS_ITEMS = [
  "advantageModuleProcessList1",
  "advantageModuleProcessList2",
  "advantageModuleProcessList3",
] as const;
const WHY_US_ICON_IMAGES = {
  metric1: "/why-us-icons/image1.jpg",
  metric2: "/why-us-icons/image2.jpg",
  metric3: "/why-us-icons/image3.jpg",
  support1: "/why-us-icons/image4.jpg",
  support2: "/why-us-icons/image5.jpg",
  support3: "/why-us-icons/image6.jpg",
} as const;
const WHY_US_OVERVIEW_IMAGE = "/why-us-overview-v2.jpg";
const WHY_US_PROCESS_IMAGE = "/why-us-process.jpg";
const WHY_US_QUALITY_IMAGE = "/why-us-quality.jpg";
const ARCHITECTURE_IMAGE = "/architecture-overview.jpg";

const WHY_US_METRICS = [
  {
    image: WHY_US_ICON_IMAGES.metric1,
    zoom: 2.85,
    titleKey: "advantageModuleMetric1Title",
    summaryKey: "advantageModuleMetric1Summary",
  },
  {
    image: WHY_US_ICON_IMAGES.metric2,
    zoom: 2.55,
    titleKey: "advantageModuleMetric2Title",
    summaryKey: "advantageModuleMetric2Summary",
  },
  {
    image: WHY_US_ICON_IMAGES.metric3,
    zoom: 2.4,
    titleKey: "advantageModuleMetric3Title",
    summaryKey: "advantageModuleMetric3Summary",
  },
] as const;

const WHY_US_SUPPORT_CARDS = [
  {
    image: WHY_US_ICON_IMAGES.support1,
    zoom: 2.6,
    titleKey: "advantageModuleCard1Title",
    summaryKey: "advantageModuleCard1Summary",
  },
  {
    image: WHY_US_ICON_IMAGES.support2,
    zoom: 2.6,
    titleKey: "advantageModuleCard2Title",
    summaryKey: "advantageModuleCard2Summary",
  },
  {
    image: WHY_US_ICON_IMAGES.support3,
    zoom: 2.6,
    titleKey: "advantageModuleCard3Title",
    summaryKey: "advantageModuleCard3Summary",
  },
] as const;

function IconArtwork({
  src,
  alt,
  className,
  zoom = 1,
}: {
  src: string;
  alt: string;
  className?: string;
  zoom?: number;
}) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="64px"
        className="object-contain"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
      />
    </div>
  );
}

function ArchitectureCard({
  icon: Icon,
  titleKey,
  summaryKey,
  isChinese,
}: {
  icon: (typeof ARCHITECTURE_CARD_ITEMS)[number]["icon"];
  titleKey: string;
  summaryKey: string;
  isChinese: boolean;
}) {
  const t = useTranslations("homepage");
  const titleClass = isChinese
    ? "text-[1.03rem] font-semibold leading-[1.18] tracking-tight text-[#17362f] sm:text-[1.1rem] md:text-[1.18rem]"
    : "text-[1rem] font-semibold leading-[1.14] tracking-tight text-[#17362f] sm:text-[1.06rem] md:text-[1.12rem]";
  const summaryClass = isChinese
    ? "text-[0.92rem] leading-[1.7] text-[#5a7068] sm:text-[0.95rem]"
    : "text-[0.9rem] leading-6 text-[#5a7068] sm:text-sm";

  return (
    <article className="flex items-start gap-4 rounded-[1.6rem] border border-[#d8e1db] bg-white px-4 py-4 shadow-[0_14px_34px_rgba(19,68,52,0.06)] md:px-5 md:py-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8f3ee] text-[#18816d]">
        <Icon className="h-6 w-6 stroke-[2.05]" />
      </div>
      <div className="min-w-0 space-y-1">
        <h3 className={titleClass}>
          {t(titleKey)}
        </h3>
        <p className={summaryClass}>
          {t(summaryKey)}
        </p>
      </div>
    </article>
  );
}

export function ArchitectureSection({
  aboutUsButton,
}: {
  aboutUsButton?: SiteCtaButton | null;
}) {
  const t = useTranslations("homepage");
  const locale = useLocale();
  const isChinese = locale === "zh";
  const titleClass = isChinese
    ? "text-[1.8rem] font-semibold leading-[1.06] tracking-tight text-[#111c18] sm:text-[2.05rem] md:text-[3rem] md:leading-[1.02] lg:text-[3.85rem]"
    : "text-[1.65rem] font-semibold leading-[1.06] tracking-tight text-[#111c18] sm:text-[1.9rem] md:text-[2.85rem] md:leading-[1.02] lg:text-[3.55rem]";
  const descriptionClass = isChinese
    ? "mx-auto max-w-3xl text-[0.98rem] leading-[1.78] text-[#111c18]/78 sm:text-[1.02rem] md:text-[1.08rem] lg:text-[1.14rem]"
    : "mx-auto max-w-3xl text-[0.92rem] leading-7 text-[#111c18]/78 sm:text-sm md:text-base lg:text-[1.08rem]";

  return (
    <section id="about-us" className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <Reveal>
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <h2 className={titleClass}>
            {t("architectureTitle")}
          </h2>
          <p className={descriptionClass}>
            {t("architectureDescription")}
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-stretch">
            {aboutUsButton?.href ? (
              <Link
                href={aboutUsButton.href}
                aria-label={aboutUsButton.label ?? "About Us"}
                className="group block overflow-hidden rounded-[2.5rem] bg-white shadow-[0_24px_60px_rgba(19,68,52,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_28px_66px_rgba(19,68,52,0.12)]"
              >
                <article>
                  <div className="relative aspect-[5/4] min-h-[240px] bg-[#d8e6e1] sm:min-h-[320px]">
                    <Image
                      src={ARCHITECTURE_IMAGE}
                      alt="Global logistics network"
                      fill
                      sizes="(max-width: 1023px) 100vw, 58vw"
                      className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/16 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 rounded-full bg-white/88 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-[#17362f] backdrop-blur-sm transition group-hover:bg-white">
                      {t("architectureOverlayCta")}
                    </div>
                  </div>
                </article>
              </Link>
            ) : (
              <article className="overflow-hidden rounded-[2.5rem] bg-white shadow-[0_24px_60px_rgba(19,68,52,0.08)]">
                <div className="relative aspect-[5/4] min-h-[240px] bg-[#d8e6e1] sm:min-h-[320px]">
                  <Image
                    src={ARCHITECTURE_IMAGE}
                    alt="Global logistics network"
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
              </article>
            )}
            <div className="grid gap-3 sm:gap-4">
              {ARCHITECTURE_CARD_ITEMS.map((item) => (
                <ArchitectureCard key={item.titleKey} {...item} isChinese={isChinese} />
              ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function CertificatesSection({ items }: { items: Certificate[] }) {
  const t = useTranslations("homepage");

  return (
    <section id="compliance" className="space-y-8">
      <SectionHeading
        kicker={t("certificatesKicker")}
        title={t("certificatesTitle")}
      />
      <div className="grid gap-3 md:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article className="overflow-hidden">
              <div className="relative aspect-[3/4]">
                <Image
                  src={
                    item.cover_image_url ??
                    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt={item.title ?? "Certificate image"}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-contain object-top"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProductMatrixSection({
  categories,
}: {
  categories: ProductCategory[];
}) {
  const t = useTranslations("homepage");
  const matrixDescription = t("matrixDescription");
  const cards = categories.map((category, index) => ({
    key: category.id,
    slug: category.slug,
    title: category.title ?? "",
    description: category.description ?? "",
    image: category.cover_image_url ?? PRODUCT_MATRIX_FALLBACK_IMAGES[index] ?? PRODUCT_MATRIX_FALLBACK_IMAGES[0],
    alt: category.title ?? t("matrixKicker"),
  }));

  return (
    <section id="product-matrix" className="rounded-[2.5rem] bg-[#157c69] px-4 py-5 text-white shadow-[0_32px_80px_rgba(18,77,64,0.16)] sm:px-5 sm:py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
            {t("matrixKicker")}
          </div>
          <div className="space-y-3">
            <h2 className="text-[1.9rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-[2.1rem] md:text-[3.2rem]">
              {t("matrixTitle")}
            </h2>
            {matrixDescription ? (
              <p className="max-w-4xl text-[0.92rem] leading-7 text-white/82 sm:text-sm md:text-base">
                {matrixDescription}
              </p>
            ) : null}
          </div>
        </div>
      </div>
      <div
        className="mt-6 grid gap-4 sm:mt-8"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
      >
        {cards.map((card, index) => (
          <Reveal key={card.key} delay={index * 0.05}>
            <Link
              href={`/products/category/${card.slug}`}
              className="group flex h-full rounded-[2rem] outline-none transition focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#157c69]"
            >
              <article className="flex h-full w-full flex-col overflow-hidden rounded-[2rem] bg-white text-[#17362f] shadow-[0_18px_42px_rgba(13,56,46,0.14)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_20px_46px_rgba(13,56,46,0.18)]">
                <div className="relative h-[220px] bg-[#d9e5df] sm:h-[280px] md:h-[330px]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 items-start px-4 py-4 md:px-5 md:py-5">
                  <div className="space-y-2">
                    <h3 className="text-[1rem] font-semibold leading-[1.12] tracking-tight text-[#111c18] sm:text-[1.08rem]">
                      {card.title}
                    </h3>
                    <p className="text-[0.9rem] leading-6 text-[#5b7168] sm:text-sm">
                      {card.description}
                    </p>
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

export function IndustriesSection({
  items,
  moreButton,
}: {
  items: IndustryCard[];
  moreButton?: SiteCtaButton | null;
}) {
  const t = useTranslations("homepage");

  return (
    <section id="request-quote" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <SectionHeading kicker={t("industriesKicker")} title={t("industriesTitle")} />
        {moreButton?.href ? (
          <Link
            href={moreButton.href}
            className="inline-flex self-start rounded-full border border-[#d8d5cc] bg-white px-4 py-2 text-sm font-semibold text-[#17362f] transition hover:border-[#b9cfc1] hover:bg-[#f4f8f5]"
          >
            {moreButton.label ?? t("viewAll")}
          </Link>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-[#d7e2dc] bg-white p-4 shadow-[0_14px_32px_rgba(19,68,52,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-[#b7cec3] hover:shadow-[0_18px_40px_rgba(19,68,52,0.1)] sm:p-5">
              <div className="mb-4 h-1 w-12 rounded-full bg-[#167764]" />
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9d95]">
                {t("industryLabel")}
              </div>
              <div className="mt-3 flex flex-1 flex-col">
                <h3 className="min-h-[2.9rem] text-[1.12rem] font-semibold leading-[1.15] text-[#17362f] sm:min-h-[3.2rem] sm:text-[1.2rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.65] text-[#5b7168] sm:text-sm">
                  {item.summary}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function WhyUsProcessSection({
  aboutUsButton,
  processButton,
  qualityButton,
}: {
  aboutUsButton?: SiteCtaButton | null;
  processButton?: SiteCtaButton | null;
  qualityButton?: SiteCtaButton | null;
}) {
  const t = useTranslations("homepage");

  return (
    <section id="why-us" className="space-y-5 md:space-y-6">
      <div className="overflow-hidden rounded-[3rem] border border-[#d9e4de] bg-white shadow-[0_28px_64px_rgba(35,68,54,0.08)]">
        <div className="bg-[#eef5f1] p-4 sm:p-5 md:p-6">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <article className="overflow-hidden rounded-[2.5rem] bg-[#167764] px-5 py-6 text-white shadow-[0_28px_64px_rgba(19,110,92,0.18)] sm:px-6 sm:py-7 md:px-8 md:py-9 lg:px-10 lg:py-10">
                <div className="max-w-2xl space-y-4">
                  <div className="inline-flex rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur-sm">
                    {t("advantageModuleKicker")}
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-[1.95rem] font-semibold leading-[1.03] tracking-tight text-white sm:text-[2.25rem] md:text-[3.4rem] lg:text-[4rem]">
                      {t("advantageModuleTitle")}
                    </h2>
                    <p className="max-w-3xl text-[0.92rem] leading-7 text-white/82 sm:text-sm md:text-base">
                      {t("advantageModuleSummary")}
                    </p>
                  </div>
                  {aboutUsButton?.href ? (
                    <Link
                      href={aboutUsButton.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#dce95f] px-4 py-2.5 text-sm font-semibold text-[#18352f] transition hover:translate-y-[-1px] hover:bg-[#ecf572]"
                    >
                      {aboutUsButton.label ?? t("advantageModuleCta")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </div>

                <div className="mt-5 grid gap-3 rounded-[1.75rem] bg-white p-4 text-[#17362f] shadow-[0_18px_40px_rgba(18,77,64,0.12)] md:mt-6 md:grid-cols-3 md:p-5">
                  {WHY_US_METRICS.map((metric, index) => (
                    <Reveal key={metric.titleKey} delay={index * 0.04}>
                      <div className="flex h-full flex-col items-start gap-2 rounded-[1.25rem] bg-[#f7faf8] px-4 py-4">
                        <IconArtwork
                          src={metric.image}
                          alt={t(metric.titleKey)}
                          zoom={metric.zoom}
                        className="relative h-12 w-12 overflow-hidden rounded-full border border-[#cfd8d3] bg-white shadow-[0_1px_2px_rgba(17,28,24,0.04)]"
                        />
                        <div className="space-y-1">
                          <h3 className="text-sm font-semibold leading-5 text-[#17362f]">
                            {t(metric.titleKey)}
                          </h3>
                          <p className="text-xs leading-5 text-[#5b7168]">
                            {t(metric.summaryKey)}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </article>

              <article className="overflow-hidden rounded-[2.5rem] bg-[#d9e4df] shadow-[0_24px_52px_rgba(30,62,52,0.12)]">
                <div className="relative min-h-[300px] aspect-[4/5] sm:min-h-[360px] lg:min-h-full">
                  <Image
                    src={WHY_US_OVERVIEW_IMAGE}
                    alt="KWG overview"
                    fill
                    sizes="(max-width: 1023px) 100vw, 46vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/12 via-transparent to-white/8" />
                </div>
              </article>
            </div>
          </Reveal>

          <div className="mt-4 rounded-[2.25rem] border border-[#dbe5df] bg-white/70 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] sm:px-5 sm:py-5">
            <Reveal delay={0.06}>
              <div className="grid gap-4 md:grid-cols-3 md:gap-5">
                {WHY_US_SUPPORT_CARDS.map((card) => {
                  return (
                    <article
                      key={card.titleKey}
                      className="rounded-[1.5rem] border border-[#d7e2dc] bg-white/90 p-4 shadow-none sm:p-5"
                    >
                      <IconArtwork
                        src={card.image}
                        alt={t(card.titleKey)}
                        zoom={card.zoom}
                        className="relative h-10 w-10 overflow-hidden rounded-full border border-[#cfd8d3] bg-white shadow-[0_1px_2px_rgba(17,28,24,0.04)]"
                      />
                      <h3 className="mt-4 text-[1.05rem] font-semibold text-[#17362f] sm:text-xl">
                        {t(card.titleKey)}
                      </h3>
                      <p className="clamp-2 mt-3 text-sm leading-[1.6] text-[#5b7168]">
                        {t(card.summaryKey)}
                      </p>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
          </div>
      </div>

      <div className="space-y-5">
        <Reveal delay={0.08}>
          <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_rgba(35,68,54,0.08)] lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative min-h-[220px] bg-[#dfe7e2] sm:min-h-[250px] lg:min-h-[300px]">
              <Image
                src={WHY_US_PROCESS_IMAGE}
                alt="KWG process overview"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0e3d34]/12 via-transparent to-white/10" />
            </div>
            <div className="flex flex-col justify-center gap-4 p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7f938a]">
                <Workflow className="h-4 w-4 text-[#167764]" />
                <span>{t("advantageModuleProcessBadge")}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-[1.55rem] font-semibold tracking-tight text-[#111c18] sm:text-[1.9rem] md:text-[2.3rem]">
                  {t("advantageModuleProcessTitle")}
                </h3>
                <p className="max-w-xl text-[0.92rem] leading-7 text-[#5b7168] sm:text-sm md:text-base">
                  {t("advantageModuleProcessSummary")}
                </p>
              </div>
              <ul className="space-y-3 text-sm text-[#17362f]">
                {WHY_US_PROCESS_ITEMS.map((itemKey) => (
                  <li key={itemKey} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#167764]" />
                    <span>{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
              {processButton?.href ? (
                <Link
                  href={processButton.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#167764] underline decoration-[#167764]/30 underline-offset-4 transition hover:text-[#0f5d4d]"
                >
                  {processButton.label ?? t("advantageModuleMoreLabel")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href="#request-quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#167764] underline decoration-[#167764]/30 underline-offset-4 transition hover:text-[#0f5d4d]"
                >
                  {t("advantageModuleMoreLabel")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.12}>
          <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_rgba(35,68,54,0.08)] lg:grid-cols-[0.98fr_1.02fr]">
            <div className="flex flex-col justify-center gap-4 p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7f938a]">
                <Shield className="h-4 w-4 text-[#167764]" />
                <span>{t("advantageModuleQualityBadge")}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-[1.55rem] font-semibold tracking-tight text-[#111c18] sm:text-[1.9rem] md:text-[2.3rem]">
                  {t("advantageModuleQualityTitle")}
                </h3>
                <p className="max-w-xl text-[0.92rem] leading-7 text-[#5b7168] sm:text-sm md:text-base">
                  {t("advantageModuleQualitySummary")}
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-[#eff5f0] px-5 py-4 text-sm leading-7 text-[#36594d]">
                {t("advantageModuleQualityNote")}
              </div>
              {qualityButton?.href ? (
                <Link
                  href={qualityButton.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#167764] underline decoration-[#167764]/30 underline-offset-4 transition hover:text-[#0f5d4d]"
                >
                  {qualityButton.label ?? t("advantageModuleMoreLabel")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href="#request-quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#167764] underline decoration-[#167764]/30 underline-offset-4 transition hover:text-[#0f5d4d]"
                >
                  {t("advantageModuleMoreLabel")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
            <div className="relative min-h-[250px] bg-[#dfe7e2] lg:min-h-[300px]">
              <Image
                src={WHY_US_QUALITY_IMAGE}
                alt={t("advantageModuleQualityTitle")}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10" />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function EmptyStateSection({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const t = useTranslations("common");

  return (
    <section className="rounded-[2rem] border border-dashed border-[#c7d5cd] bg-[#f6faf7] p-10 text-center">
      <h2 className="text-2xl font-semibold text-[#17362f]">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#5b7168]">
        {description}
      </p>
      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#214f41]">
        {t("configureSupabase")}
        <ArrowRight className="h-4 w-4" />
      </div>
    </section>
  );
}

