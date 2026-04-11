import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DetailPageHeader } from "@/components/site/detail-page-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductGrid } from "@/components/sections/product-grid";
import { CaseStudies } from "@/components/sections/case-studies";
import { NewsSection } from "@/components/sections/news-section";
import {
  ArchitectureSection,
  CertificatesSection,
  EmptyStateSection,
  IndustriesSection,
  ProductMatrixSection,
  WhyUsProcessSection,
} from "@/components/sections/home-sections";
import { getHomepageData } from "@/data/cms";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";
import { siteCtaButtonSlots } from "@/types/cms";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const data = await getHomepageData(locale);

  return buildMetadata({
    title: data.settings?.seo_title ?? data.banner?.title,
    description: data.settings?.seo_description ?? data.banner?.summary,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [data, common, messages] = await Promise.all([
    getHomepageData(locale),
    getTranslations("common"),
    import(`@/messages/${locale}.json`).then((module) => module.default),
  ]);

  const hasContent =
    Boolean(data.banner) ||
    data.products.length > 0 ||
    data.categories.length > 0 ||
    data.cases.length > 0 ||
    data.news.length > 0;
  const ctaButtonsBySlot = new Map(data.ctaButtons.map((button) => [button.slot, button]));
  const getCtaButton = (slot: (typeof siteCtaButtonSlots)[number]) =>
    ctaButtonsBySlot.get(slot) ?? null;

  return (
    <main className="pb-10 md:pb-14">
      <DetailPageHeader
        homeHref="/"
        requestQuoteHref="/pages/request-quote"
        contactHref="/#footer"
        labels={messages.nav}
      />
      <div className="relative overflow-hidden bg-[#f3f7f4]">
        <HeroSection
          banner={data.banner}
          settings={data.settings}
          aboutUsButton={getCtaButton("hero_about_us")}
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-8 pt-6 md:gap-11 md:px-6 md:pb-12 md:pt-10 lg:gap-12">
          {data.error ? (
            <div className="flex items-start gap-3 rounded-[1.5rem] border border-[#eed8aa] bg-[#fff7df] p-5 text-sm text-[#6b5930]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{data.error}</span>
            </div>
          ) : null}
          {hasContent ? (
            <>
              <ArchitectureSection aboutUsButton={getCtaButton("product_matrix_about_us")} />
              <ProductMatrixSection
                categories={data.categories}
              />
              <CertificatesSection items={data.certificates} />
              <ProductGrid products={data.products} />
              <IndustriesSection
                items={data.industries}
                moreButton={getCtaButton("who_we_serve_more")}
              />
              <WhyUsProcessSection
                aboutUsButton={getCtaButton("why_us_about_us")}
                processButton={getCtaButton("process_more")}
                qualityButton={getCtaButton("quality_more")}
              />
              <CaseStudies items={data.cases} />
              <NewsSection items={data.news} />
            </>
          ) : (
            <EmptyStateSection
              title={common("notConfigured")}
              description={common("emptyStateDescription")}
            />
          )}
        </div>
      </div>
      <SiteFooter
        settings={data.settings}
        labels={{
          about: messages.nav.about,
          solutions: messages.footer.solutions,
          howItWorks: messages.footer.howItWorks,
          blog: messages.footer.blog,
          addressHeading: messages.footer.addressHeading,
          contactHeading: messages.footer.contactHeading,
          newsletterHeading: messages.footer.newsletterHeading,
          newsletterPlaceholder: messages.footer.newsletterPlaceholder,
          copyrightFallback: messages.footer.copyrightFallback,
          accessibility: messages.footer.accessibility,
          terms: messages.footer.terms,
          partnerAgreement: messages.footer.partnerAgreement,
          summaryFallback: messages.footer.summaryFallback,
          addressFallback: messages.footer.addressFallback,
        }}
      />
    </main>
  );
}
