import { cache } from "react";

import {
  getLocalizedArrayValue,
  getLocalizedValue,
  localizeEntity,
} from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/config";
import {
  getMockCaseBySlug,
  getMockHomepageData,
  getMockSitePageBySlug,
  getMockNewsBySlug,
  getMockProductBySlug,
  getMockProductCategoryBySlug,
} from "@/data/cms-mock";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { isMockCmsPreviewEnabled } from "@/lib/supabase/env";
import { isVisibleContentRecord } from "@/lib/admin/content-status";
import type {
  AdvantageCard,
  AdvantageRecord,
  BannerRecord,
  CaseRecord,
  CaseStudy,
  Certificate,
  CertificateRecord,
  HomepageBanner,
  HomepageData,
  IndustryCard,
  IndustryRecord,
  NewsArticle,
  NewsRecord,
  ProductCategory,
  ProductCategoryRecord,
  ProductCategoryLanding,
  ProductDetail,
  ProductDetailPage,
  ProductDetailPageRecord,
  ProductRecord,
  SiteCtaButton,
  SiteCtaButtonRecord,
  SitePage,
  SitePageRecord,
  SiteSettings,
  SiteSettingsRecord,
} from "@/types/cms";

function asUnknownRecord(value: unknown) {
  return value as Record<string, unknown>;
}

function normalizeRouteSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

function mapBanner(record: BannerRecord, locale: Locale): HomepageBanner {
  return localizeEntity(asUnknownRecord(record), locale, [
    "kicker",
    "title",
    "summary",
    "cta_label",
  ]) as unknown as HomepageBanner;
}

function mapCategory(
  record: ProductCategoryRecord,
  locale: Locale,
): ProductCategory {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "description",
  ]) as unknown as ProductCategory;
}

function mapProduct(
  record: ProductRecord,
  locale: Locale,
  category: ProductCategory | null,
  categoryIsVisible: boolean | null,
  detailPages: ProductDetailPage[],
): ProductDetail {
  const product = localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
    "content",
    "spec_label",
    "spec_value",
  ]) as unknown as ProductDetail;

  return {
    ...product,
    category,
    category_is_visible: categoryIsVisible,
    detail_pages: detailPages,
  };
}

function mapProductDetailPage(record: ProductDetailPageRecord): ProductDetailPage {
  return {
    id: record.id,
    product_id: record.product_id,
    locale: record.locale,
    sort_order: record.sort_order,
    image_url: record.image_url,
    title: record.title,
    caption: record.caption,
    alt_text: record.alt_text,
  };
}

export function isVisibleProductRecord(
  record: Pick<ProductRecord, "is_published" | "is_archived">,
) {
  return isVisibleContentRecord(record);
}

export function isVisibleProductCategoryRecord(
  record: Pick<ProductCategoryRecord, "is_published" | "is_archived">,
) {
  return isVisibleContentRecord(record);
}

function mapCertificate(
  record: CertificateRecord,
  locale: Locale,
): Certificate {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
  ]) as unknown as Certificate;
}

function mapIndustry(record: IndustryRecord, locale: Locale): IndustryCard {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
  ]) as unknown as IndustryCard;
}

function mapAdvantage(record: AdvantageRecord, locale: Locale): AdvantageCard {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
  ]) as unknown as AdvantageCard;
}

function mapCase(record: CaseRecord, locale: Locale): CaseStudy {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
    "content",
  ]) as unknown as CaseStudy;
}

function mapNews(record: NewsRecord, locale: Locale): NewsArticle {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
    "content",
  ]) as unknown as NewsArticle;
}

function mapSitePage(record: SitePageRecord, locale: Locale): SitePage {
  return localizeEntity(asUnknownRecord(record), locale, [
    "title",
    "summary",
    "content",
  ]) as unknown as SitePage;
}

function mapSettings(record: SiteSettingsRecord, locale: Locale): SiteSettings {
  return {
    id: record.id,
    company_name: record.company_name,
    logo_url: record.logo_url,
    seo_title: getLocalizedValue(asUnknownRecord(record), "seo_title", locale) as
      | string
      | null,
    seo_description: getLocalizedValue(
      asUnknownRecord(record),
      "seo_description",
      locale,
    ) as string | null,
    hero_kicker: getLocalizedValue(asUnknownRecord(record), "hero_kicker", locale) as
      | string
      | null,
    hero_summary: getLocalizedValue(
      asUnknownRecord(record),
      "hero_summary",
      locale,
    ) as string | null,
    hero_secondary_cta: getLocalizedValue(
      asUnknownRecord(record),
      "hero_secondary_cta",
      locale,
    ) as string | null,
    hero_overlay_items: getLocalizedArrayValue(
      asUnknownRecord(record),
      "hero_overlay_items",
      locale,
    ),
    hero_stat_1_value: record.hero_stat_1_value,
    hero_stat_1_label: getLocalizedValue(
      asUnknownRecord(record),
      "hero_stat_1_label",
      locale,
    ) as string | null,
    hero_stat_2_value: record.hero_stat_2_value,
    hero_stat_2_label: getLocalizedValue(
      asUnknownRecord(record),
      "hero_stat_2_label",
      locale,
    ) as string | null,
    architecture_summary: getLocalizedValue(
      asUnknownRecord(record),
      "architecture_summary",
      locale,
    ) as string | null,
    architecture_feature_items: getLocalizedArrayValue(
      asUnknownRecord(record),
      "architecture_feature_items",
      locale,
    ),
    architecture_step_titles: getLocalizedArrayValue(
      asUnknownRecord(record),
      "architecture_step_titles",
      locale,
    ),
    architecture_step_summary: getLocalizedValue(
      asUnknownRecord(record),
      "architecture_step_summary",
      locale,
    ) as string | null,
    matrix_panel_badge: getLocalizedValue(
      asUnknownRecord(record),
      "matrix_panel_badge",
      locale,
    ) as string | null,
    matrix_panel_title: getLocalizedValue(
      asUnknownRecord(record),
      "matrix_panel_title",
      locale,
    ) as string | null,
    matrix_panel_summary: getLocalizedValue(
      asUnknownRecord(record),
      "matrix_panel_summary",
      locale,
    ) as string | null,
    matrix_panel_image_url: record.matrix_panel_image_url,
    process_summary: getLocalizedValue(
      asUnknownRecord(record),
      "process_summary",
      locale,
    ) as string | null,
    process_title: getLocalizedValue(
      asUnknownRecord(record),
      "process_title",
      locale,
    ) as string | null,
    process_items: getLocalizedArrayValue(
      asUnknownRecord(record),
      "process_items",
      locale,
    ),
    quality_summary: getLocalizedValue(
      asUnknownRecord(record),
      "quality_summary",
      locale,
    ) as string | null,
    quality_title: getLocalizedValue(
      asUnknownRecord(record),
      "quality_title",
      locale,
    ) as string | null,
    quality_note: getLocalizedValue(
      asUnknownRecord(record),
      "quality_note",
      locale,
    ) as string | null,
    footer_about: getLocalizedValue(
      asUnknownRecord(record),
      "footer_about",
      locale,
    ) as string | null,
    address: getLocalizedValue(asUnknownRecord(record), "address", locale) as
      | string
      | null,
    email: record.email,
    phone: record.phone,
    linkedin_url: record.linkedin_url,
    youtube_url: record.youtube_url,
    deployment_summary: getLocalizedValue(
      asUnknownRecord(record),
      "deployment_summary",
      locale,
    ) as string | null,
    contact_cta: getLocalizedValue(
      asUnknownRecord(record),
      "contact_cta",
      locale,
    ) as string | null,
  };
}

function isVisibleSitePageRecord(
  record: Pick<SitePageRecord, "is_published" | "is_archived">,
) {
  return isVisibleContentRecord(record);
}

function isMissingCmsTableError(errorMessage: string | null | undefined) {
  if (!errorMessage) {
    return false;
  }

  return /Could not find the table|schema cache|does not exist/i.test(errorMessage);
}

function getMockHomepageCtaButtons(locale: Locale): SiteCtaButton[] {
  const mockHomepage = getMockHomepageData(locale) as unknown as {
    ctaButtons: SiteCtaButtonRecord[];
    sitePages: SitePage[];
  };
  const pageSlugById = new Map(mockHomepage.sitePages.map((page) => [page.id, page.slug]));

  return mockHomepage.ctaButtons.map((button) => mapSiteCtaButton(button, locale, pageSlugById));
}

function mapSiteCtaButton(
  record: SiteCtaButtonRecord,
  locale: Locale,
  pageSlugById: Map<string, string>,
): SiteCtaButton {
  const label = getLocalizedValue(asUnknownRecord(record), "label", locale) as string | null;
  const targetSlug = record.target_page_id ? pageSlugById.get(record.target_page_id) : null;

  return {
    slot: record.slot,
    label,
    href: targetSlug ? `/pages/${targetSlug}` : null,
  };
}

async function queryPublished<T>(table: string) {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return { data: [] as T[], error: "Supabase environment variables are missing." };
  }

  const response = await supabase
    .from(table)
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (response.error) {
    return { data: [] as T[], error: response.error.message };
  }

  return { data: (response.data ?? []) as T[], error: null };
}

async function queryProductDetailPages(productId: string, locale: Locale) {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return { data: [] as ProductDetailPageRecord[], error: "Supabase environment variables are missing." };
  }

  const response = await supabase
    .from("product_detail_pages")
    .select("*")
    .eq("product_id", productId)
    .eq("locale", locale)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (response.error) {
    return { data: [] as ProductDetailPageRecord[], error: response.error.message };
  }

  return { data: (response.data ?? []) as ProductDetailPageRecord[], error: null };
}

async function loadHomepageCtaButtons(locale: Locale): Promise<SiteCtaButton[]> {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return isMockCmsPreviewEnabled() ? getMockHomepageCtaButtons(locale) : [];
  }

  const [buttonsResponse, pagesResponse] = await Promise.all([
    supabase
      .from("site_cta_buttons")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("site_pages")
      .select("id,slug,is_published,is_archived")
      .eq("is_published", true),
  ]);

  if (buttonsResponse.error) {
    if (isMissingCmsTableError(buttonsResponse.error.message)) {
      return getMockHomepageCtaButtons(locale);
    }

    return [];
  }

  const visiblePageSlugsById = new Map(
    (pagesResponse.data ?? [])
      .filter(isVisibleSitePageRecord)
      .map((page) => [page.id, page.slug]),
  );

  return (buttonsResponse.data ?? []).map((button) => mapSiteCtaButton(button, locale, visiblePageSlugsById));
}

export const getHomepageData = cache(async (locale: Locale): Promise<HomepageData> => {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    if (isMockCmsPreviewEnabled()) {
      return getMockHomepageData(locale);
    }

    return {
      banner: null,
      ctaButtons: [],
      categories: [],
      products: [],
      certificates: [],
      industries: [],
      advantages: [],
      cases: [],
      news: [],
      settings: null,
      error: "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to continue.",
    };
  }

  const [
    banners,
    ctaButtons,
    categories,
    products,
    certificates,
    industries,
    advantages,
    cases,
    news,
    settings,
  ] = await Promise.all([
    queryPublished<BannerRecord>("banners"),
    loadHomepageCtaButtons(locale),
    queryPublished<ProductCategoryRecord>("product_categories"),
    queryPublished<ProductRecord>("products"),
    queryPublished<CertificateRecord>("certificates"),
    queryPublished<IndustryRecord>("industries"),
    queryPublished<AdvantageRecord>("advantages"),
    queryPublished<CaseRecord>("cases"),
    queryPublished<NewsRecord>("news"),
    supabase.from("site_settings").select("*").limit(1).single<SiteSettingsRecord>(),
  ]);

  const visibleCategories = categories.data.filter(isVisibleProductCategoryRecord);
  const visibleCategoryIds = new Set(visibleCategories.map((category) => category.id));
  const visibleProducts = products.data.filter(
    (product) =>
      isVisibleProductRecord(product) &&
      Boolean(product.category_id) &&
      visibleCategoryIds.has(product.category_id ?? ""),
  );

  return {
    banner: banners.data[0] ? mapBanner(banners.data[0], locale) : null,
    ctaButtons,
    categories: visibleCategories.map((item) => mapCategory(item, locale)),
    products: visibleProducts.map((item) => mapProduct(item, locale, null, null, [])),
    certificates: certificates.data.map((item) => mapCertificate(item, locale)),
    industries: industries.data.map((item) => mapIndustry(item, locale)),
    advantages: advantages.data.map((item) => mapAdvantage(item, locale)),
    cases: cases.data
      .filter(isVisibleContentRecord)
      .map((item) => mapCase(item, locale)),
    news: news.data
      .filter(isVisibleContentRecord)
      .map((item) => mapNews(item, locale)),
    settings: settings.data ? mapSettings(settings.data, locale) : null,
    error:
      banners.error ||
      categories.error ||
    products.error ||
      certificates.error ||
      industries.error ||
      advantages.error ||
      cases.error ||
      news.error ||
      settings.error?.message ||
      null,
  };
});

export async function getProductBySlug(
  locale: Locale,
  slug: string,
): Promise<ProductDetail | null> {
  const normalizedSlug = normalizeRouteSlug(slug);
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return isMockCmsPreviewEnabled() ? getMockProductBySlug(locale, normalizedSlug) : null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", normalizedSlug)
    .single<ProductRecord>();

  if (!data || !isVisibleProductRecord(data)) {
    return null;
  }

  const { data: detailPages } = await queryProductDetailPages(data.id, locale);

  let category: ProductCategory | null = null;
  let categoryIsVisible: boolean | null = null;

  if (data.category_id) {
    const { data: categoryRecord } = await supabase
      .from("product_categories")
      .select("*")
      .eq("id", data.category_id)
      .maybeSingle<ProductCategoryRecord>();

    if (categoryRecord) {
      category = mapCategory(categoryRecord, locale);
      categoryIsVisible = isVisibleProductCategoryRecord(categoryRecord);
    }
  }

  return mapProduct(
    data,
    locale,
    category,
    categoryIsVisible,
    detailPages.map(mapProductDetailPage),
  );
}

export const getProductCategoryBySlug = cache(
  async (locale: Locale, slug: string): Promise<ProductCategoryLanding | null> => {
    const normalizedSlug = normalizeRouteSlug(slug);
    const supabase = await getSupabaseServerClient();

    if (!supabase) {
      return isMockCmsPreviewEnabled() ? getMockProductCategoryBySlug(locale, normalizedSlug) : null;
    }

    const { data: categoryRecord } = await supabase
      .from("product_categories")
      .select("*")
      .eq("slug", normalizedSlug)
      .maybeSingle<ProductCategoryRecord>();

    if (!categoryRecord || !isVisibleProductCategoryRecord(categoryRecord)) {
      return null;
    }

    const { data: productRecords } = await supabase
      .from("products")
      .select("*")
      .eq("category_id", categoryRecord.id)
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    const products = (productRecords ?? [])
      .filter(isVisibleProductRecord)
      .map((record) => mapProduct(record as ProductRecord, locale, null, null, []));

    return {
      category: mapCategory(categoryRecord, locale),
      products,
    };
  },
);

export const getProductCategoryPageBySlug = getProductCategoryBySlug;

export async function getCaseBySlug(
  locale: Locale,
  slug: string,
): Promise<CaseStudy | null> {
  const normalizedSlug = normalizeRouteSlug(slug);
  const supabase = await getSupabaseServerClient();
  if (!supabase) return isMockCmsPreviewEnabled() ? getMockCaseBySlug(locale, normalizedSlug) : null;

  const { data, error } = await supabase
    .from("cases")
    .select("*")
    .eq("slug", normalizedSlug)
    .eq("is_published", true)
    .single<CaseRecord>();

  return data && isVisibleContentRecord(data) ? mapCase(data, locale) : null;
}

export const getNewsBySlug = cache(
  async (locale: Locale, slug: string): Promise<NewsArticle | null> => {
  const normalizedSlug = normalizeRouteSlug(slug);
  const supabase = await getSupabaseServerClient();
  if (!supabase) return isMockCmsPreviewEnabled() ? getMockNewsBySlug(locale, normalizedSlug) : null;

  const { data } = await supabase
    .from("news")
    .select("*")
    .eq("slug", normalizedSlug)
    .eq("is_published", true)
    .single<NewsRecord>();

  return data && isVisibleContentRecord(data) ? mapNews(data, locale) : null;
  },
);

export const getSitePageBySlug = cache(
  async (locale: Locale, slug: string): Promise<SitePage | null> => {
    const normalizedSlug = normalizeRouteSlug(slug);
    const supabase = await getSupabaseServerClient();
    if (!supabase) {
      return isMockCmsPreviewEnabled() ? getMockSitePageBySlug(locale, normalizedSlug) : null;
    }

    const { data, error } = await supabase
      .from("site_pages")
      .select("*")
      .eq("slug", normalizedSlug)
      .eq("is_published", true)
      .single<SitePageRecord>();

    if (error && isMissingCmsTableError(error.message)) {
      return getMockSitePageBySlug(locale, slug);
    }

    return data && isVisibleSitePageRecord(data) ? mapSitePage(data, locale) : null;
  },
);
