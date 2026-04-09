import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { DetailPageTemplate } from "@/components/detail-page";
import { getCaseBySlug } from "@/data/cms";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = await getCaseBySlug(locale, slug);

  return buildMetadata({
    title: item?.title,
    description: item?.summary,
  });
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const item = await getCaseBySlug(locale, slug);

  if (!item) {
    notFound();
  }

  return <DetailPageTemplate item={item} type="cases" />;
}
