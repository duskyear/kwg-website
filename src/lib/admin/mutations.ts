import { locales, type Locale } from "@/lib/i18n/config";
import type { SiteCtaButtonSlot } from "@/types/cms";

export interface ProductLocaleValues {
  title?: string | null;
  summary?: string | null;
  content?: string | null;
  spec_label?: string | null;
  spec_value?: string | null;
}

export interface ProductFormInput {
  slug: string;
  sort_order: number;
  is_published: boolean;
  cover_image_url?: string | null;
  category_id?: string | null;
  localeValues: Partial<Record<Locale, ProductLocaleValues>>;
}

export interface ProductCategoryLocaleValues {
  title?: string | null;
  description?: string | null;
}

export interface ProductCategoryFormInput {
  slug: string;
  sort_order: number;
  is_published: boolean;
  is_archived: boolean;
  cover_image_url?: string | null;
  localeValues: Partial<Record<Locale, ProductCategoryLocaleValues>>;
}

export interface CaseLocaleValues {
  title?: string | null;
  summary?: string | null;
  content?: string | null;
}

export interface CaseFormInput {
  slug: string;
  sort_order: number;
  is_published: boolean;
  cover_image_url?: string | null;
  localeValues: Partial<Record<Locale, CaseLocaleValues>>;
}

export interface NewsLocaleValues {
  title?: string | null;
  summary?: string | null;
  content?: string | null;
}

export interface NewsFormInput {
  slug: string;
  sort_order: number;
  is_published: boolean;
  cover_image_url?: string | null;
  published_at?: string | null;
  localeValues: Partial<Record<Locale, NewsLocaleValues>>;
}

export interface SitePageLocaleValues {
  title?: string | null;
  summary?: string | null;
  content?: string | null;
}

export interface SitePageFormInput {
  slug: string;
  sort_order: number;
  is_published: boolean;
  cover_image_url?: string | null;
  localeValues: Partial<Record<Locale, SitePageLocaleValues>>;
}

export interface SiteCtaButtonLocaleValues {
  label?: string | null;
}

export interface SiteCtaButtonFormInput {
  slot: SiteCtaButtonSlot;
  sort_order: number;
  target_page_id?: string | null;
  localeValues: Partial<Record<Locale, SiteCtaButtonLocaleValues>>;
}

export interface SiteSettingsLocaleValues {
  title?: string | null;
  description?: string | null;
  kicker?: string | null;
  summary?: string | null;
  secondary_cta?: string | null;
  architecture_summary?: string | null;
  matrix_panel_badge?: string | null;
  matrix_panel_title?: string | null;
  matrix_panel_summary?: string | null;
  process_title?: string | null;
  process_summary?: string | null;
  quality_title?: string | null;
  quality_summary?: string | null;
  quality_note?: string | null;
  footer_about?: string | null;
  deployment_summary?: string | null;
  contact_cta?: string | null;
  hero_stat_1_label?: string | null;
  hero_stat_2_label?: string | null;
}

export interface SiteSettingsFormInput {
  company_name?: string | null;
  logo_url?: string | null;
  matrix_panel_image_url?: string | null;
  address?: string | null;
  email?: string | null;
  phone?: string | null;
  linkedin_url?: string | null;
  youtube_url?: string | null;
  hero_stat_1_value?: string | null;
  hero_stat_2_value?: string | null;
  localeValues: Partial<Record<Locale, SiteSettingsLocaleValues>>;
}

export function buildProductPayload(input: ProductFormInput) {
  if (input.is_published && !input.category_id) {
    throw new Error("Category is required");
  }

  const payload: Record<string, string | number | boolean | null> = {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url ?? null,
    category_id: input.category_id ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`title_${locale}`] = values.title ?? null;
    payload[`summary_${locale}`] = values.summary ?? null;
    payload[`content_${locale}`] = values.content ?? null;
    payload[`spec_label_${locale}`] = values.spec_label ?? null;
    payload[`spec_value_${locale}`] = values.spec_value ?? null;
  }

  return payload;
}

export function buildCasePayload(input: CaseFormInput) {
  const payload: Record<string, string | number | boolean | null> = {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`title_${locale}`] = values.title ?? null;
    payload[`summary_${locale}`] = values.summary ?? null;
    payload[`content_${locale}`] = values.content ?? null;
  }

  return payload;
}

export function buildNewsPayload(input: NewsFormInput) {
  const payload: Record<string, string | number | boolean | null> = {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url ?? null,
    published_at: input.published_at ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`title_${locale}`] = values.title ?? null;
    payload[`summary_${locale}`] = values.summary ?? null;
    payload[`content_${locale}`] = values.content ?? null;
  }

  return payload;
}

export function buildSitePagePayload(input: SitePageFormInput) {
  const payload: Record<string, string | number | boolean | null> = {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`title_${locale}`] = values.title ?? null;
    payload[`summary_${locale}`] = values.summary ?? null;
    payload[`content_${locale}`] = values.content ?? null;
  }

  return payload;
}

export function buildSiteCtaButtonPayload(input: SiteCtaButtonFormInput) {
  const payload: Record<string, string | number | null> = {
    slot: input.slot,
    sort_order: input.sort_order,
    target_page_id: input.target_page_id ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`label_${locale}`] = values.label ?? null;
  }

  return payload;
}

export function buildProductCategoryPayload(input: ProductCategoryFormInput) {
  const payload: Record<string, string | number | boolean | null> = {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    is_archived: input.is_archived,
    cover_image_url: input.cover_image_url ?? null,
  };

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};

    payload[`title_${locale}`] = values.title ?? null;
    payload[`description_${locale}`] = values.description ?? null;
  }

  return payload;
}

export function buildSiteSettingsPayload(input: SiteSettingsFormInput) {
  const payload: Record<string, string | null> = {};

  const assign = (key: string, value: string | null | undefined) => {
    if (value !== undefined) {
      payload[key] = value;
    }
  };

  assign("company_name", input.company_name);
  assign("logo_url", input.logo_url);
  assign("matrix_panel_image_url", input.matrix_panel_image_url);
  assign("email", input.email);
  assign("phone", input.phone);
  assign("linkedin_url", input.linkedin_url);
  assign("youtube_url", input.youtube_url);
  assign("hero_stat_1_value", input.hero_stat_1_value);
  assign("hero_stat_2_value", input.hero_stat_2_value);

  for (const locale of locales) {
    const values = input.localeValues[locale] ?? {};
    const address = input.address;

    assign(`seo_title_${locale}`, values.title);
    assign(`seo_description_${locale}`, values.description);
    assign(`hero_kicker_${locale}`, values.kicker);
    assign(`hero_summary_${locale}`, values.summary);
    assign(`hero_secondary_cta_${locale}`, values.secondary_cta);
    assign(`hero_stat_1_label_${locale}`, values.hero_stat_1_label);
    assign(`hero_stat_2_label_${locale}`, values.hero_stat_2_label);
    assign(`architecture_summary_${locale}`, values.architecture_summary);
    assign(`matrix_panel_badge_${locale}`, values.matrix_panel_badge);
    assign(`matrix_panel_title_${locale}`, values.matrix_panel_title);
    assign(`matrix_panel_summary_${locale}`, values.matrix_panel_summary);
    assign(`process_title_${locale}`, values.process_title);
    assign(`process_summary_${locale}`, values.process_summary);
    assign(`quality_title_${locale}`, values.quality_title);
    assign(`quality_summary_${locale}`, values.quality_summary);
    assign(`quality_note_${locale}`, values.quality_note);
    assign(`footer_about_${locale}`, values.footer_about);
    assign(`address_${locale}`, address);
    assign(`deployment_summary_${locale}`, values.deployment_summary);
    assign(`contact_cta_${locale}`, values.contact_cta);
  }

  return payload;
}
