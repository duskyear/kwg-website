import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { getProductCategoryBySlug } from "@/data/cms";
import { ProductCategoryPage } from "@/components/product-category-page";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = await getProductCategoryBySlug(locale, slug);

  return buildMetadata({
    title: data?.category.title ?? null,
    description: data?.category.description ?? null,
  });
}

export default async function ProductCategoryLandingPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = await getProductCategoryBySlug(locale, slug);

  if (!data) {
    notFound();
  }

  return <ProductCategoryPage category={data.category} products={data.products} />;
}
