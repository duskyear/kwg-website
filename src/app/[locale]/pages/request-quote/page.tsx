import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { RequestQuotePage } from "@/components/pages/request-quote-page";
import { getHomepageData } from "@/data/cms";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await import(`@/messages/${locale}.json`).then(
    (module) => module.default,
  );

  return buildMetadata({
    title: messages.requestQuotePage.heroTitle,
    description: messages.requestQuotePage.heroSummary,
  });
}

export default async function RequestQuoteRoute({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [messages, data] = await Promise.all([
    import(`@/messages/${locale}.json`).then((module) => module.default),
    getHomepageData(locale),
  ]);

  return (
    <RequestQuotePage
      homeHref="/"
      contactHref="/#footer"
      heroTitle={messages.requestQuotePage.heroTitle}
      heroSummary={messages.requestQuotePage.heroSummary}
      settings={data.settings}
      nav={{
        home: messages.nav.home,
        about: messages.nav.about,
        productMatrix: messages.nav.productMatrix,
        compliance: messages.nav.compliance,
        requestQuote: messages.nav.requestQuote,
        contactUs: messages.nav.contactUs,
      }}
      footer={{
        about: messages.footer.about,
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
  );
}
