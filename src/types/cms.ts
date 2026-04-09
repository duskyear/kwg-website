import type { Locale } from "@/lib/i18n/config";

export type LocalizedField = Record<Locale, string | null>;
export type CMSPublicationState = "draft" | "published";
export type SiteSettingsSection = "general" | "seo" | "hero" | "homepage" | "footer";
export const siteCtaButtonSlots = [
  "hero_about_us",
  "product_matrix_about_us",
  "why_us_about_us",
  "who_we_serve_more",
  "process_more",
  "quality_more",
] as const;

export type SiteCtaButtonSlot = (typeof siteCtaButtonSlots)[number];

export interface CMSListItem {
  id: string;
  slug: string;
  sort_order: number;
  is_published: boolean;
  cover_image_url: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface BannerRecord extends CMSListItem {
  kicker_en: string | null;
  kicker_zh: string | null;
  kicker_de: string | null;
  kicker_pl: string | null;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  cta_label_en: string | null;
  cta_label_zh: string | null;
  cta_label_de: string | null;
  cta_label_pl: string | null;
  cta_href: string | null;
}

export interface ProductCategoryRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  description_en: string | null;
  description_zh: string | null;
  description_de: string | null;
  description_pl: string | null;
}

export interface ProductRecord extends CMSListItem {
  is_archived: boolean;
  category_id: string | null;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
  spec_label_en: string | null;
  spec_label_zh: string | null;
  spec_label_de: string | null;
  spec_label_pl: string | null;
  spec_value_en: string | null;
  spec_value_zh: string | null;
  spec_value_de: string | null;
  spec_value_pl: string | null;
}

export interface ProductDetailPageRecord {
  id: string;
  product_id: string;
  locale: Locale;
  sort_order: number;
  image_url: string;
  title: string | null;
  caption: string | null;
  alt_text: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CertificateRecord extends CMSListItem {
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
}

export interface IndustryRecord extends CMSListItem {
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
}

export interface AdvantageRecord extends CMSListItem {
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
}

export interface CaseRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
}

export interface NewsRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
  published_at: string | null;
}

export interface SitePageRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
}

export interface SiteCtaButtonRecord {
  id: string;
  slot: SiteCtaButtonSlot;
  sort_order: number;
  label_en: string | null;
  label_zh: string | null;
  label_de: string | null;
  label_pl: string | null;
  target_page_id: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettingsRecord {
  id: string;
  company_name: string | null;
  logo_url: string | null;
  seo_title_en: string | null;
  seo_title_zh: string | null;
  seo_title_de: string | null;
  seo_title_pl: string | null;
  seo_description_en: string | null;
  seo_description_zh: string | null;
  seo_description_de: string | null;
  seo_description_pl: string | null;
  hero_kicker_en: string | null;
  hero_kicker_zh: string | null;
  hero_kicker_de: string | null;
  hero_kicker_pl: string | null;
  hero_summary_en: string | null;
  hero_summary_zh: string | null;
  hero_summary_de: string | null;
  hero_summary_pl: string | null;
  hero_secondary_cta_en: string | null;
  hero_secondary_cta_zh: string | null;
  hero_secondary_cta_de: string | null;
  hero_secondary_cta_pl: string | null;
  hero_overlay_items_en: string[] | null;
  hero_overlay_items_zh: string[] | null;
  hero_overlay_items_de: string[] | null;
  hero_overlay_items_pl: string[] | null;
  hero_stat_1_value: string | null;
  hero_stat_1_label_en: string | null;
  hero_stat_1_label_zh: string | null;
  hero_stat_1_label_de: string | null;
  hero_stat_1_label_pl: string | null;
  hero_stat_2_value: string | null;
  hero_stat_2_label_en: string | null;
  hero_stat_2_label_zh: string | null;
  hero_stat_2_label_de: string | null;
  hero_stat_2_label_pl: string | null;
  architecture_summary_en: string | null;
  architecture_summary_zh: string | null;
  architecture_summary_de: string | null;
  architecture_summary_pl: string | null;
  architecture_feature_items_en: string[] | null;
  architecture_feature_items_zh: string[] | null;
  architecture_feature_items_de: string[] | null;
  architecture_feature_items_pl: string[] | null;
  architecture_step_titles_en: string[] | null;
  architecture_step_titles_zh: string[] | null;
  architecture_step_titles_de: string[] | null;
  architecture_step_titles_pl: string[] | null;
  architecture_step_summary_en: string | null;
  architecture_step_summary_zh: string | null;
  architecture_step_summary_de: string | null;
  architecture_step_summary_pl: string | null;
  matrix_panel_badge_en: string | null;
  matrix_panel_badge_zh: string | null;
  matrix_panel_badge_de: string | null;
  matrix_panel_badge_pl: string | null;
  matrix_panel_title_en: string | null;
  matrix_panel_title_zh: string | null;
  matrix_panel_title_de: string | null;
  matrix_panel_title_pl: string | null;
  matrix_panel_summary_en: string | null;
  matrix_panel_summary_zh: string | null;
  matrix_panel_summary_de: string | null;
  matrix_panel_summary_pl: string | null;
  matrix_panel_image_url: string | null;
  process_summary_en: string | null;
  process_summary_zh: string | null;
  process_summary_de: string | null;
  process_summary_pl: string | null;
  process_title_en: string | null;
  process_title_zh: string | null;
  process_title_de: string | null;
  process_title_pl: string | null;
  process_items_en: string[] | null;
  process_items_zh: string[] | null;
  process_items_de: string[] | null;
  process_items_pl: string[] | null;
  quality_summary_en: string | null;
  quality_summary_zh: string | null;
  quality_summary_de: string | null;
  quality_summary_pl: string | null;
  quality_title_en: string | null;
  quality_title_zh: string | null;
  quality_title_de: string | null;
  quality_title_pl: string | null;
  quality_note_en: string | null;
  quality_note_zh: string | null;
  quality_note_de: string | null;
  quality_note_pl: string | null;
  footer_about_en: string | null;
  footer_about_zh: string | null;
  footer_about_de: string | null;
  footer_about_pl: string | null;
  address_en: string | null;
  address_zh: string | null;
  address_de: string | null;
  address_pl: string | null;
  email: string | null;
  phone: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  deployment_summary_en: string | null;
  deployment_summary_zh: string | null;
  deployment_summary_de: string | null;
  deployment_summary_pl: string | null;
  contact_cta_en: string | null;
  contact_cta_zh: string | null;
  contact_cta_de: string | null;
  contact_cta_pl: string | null;
}

export interface ProductCategory extends CMSListItem {
  title: string | null;
  description: string | null;
}

export interface ProductCategoryLanding {
  category: ProductCategory;
  products: ProductCard[];
}

export interface ProductCard extends CMSListItem {
  category_id: string | null;
  title: string | null;
  summary: string | null;
  spec_label: string | null;
  spec_value: string | null;
}

export interface ProductDetailPage {
  id: string;
  product_id: string;
  locale: Locale;
  sort_order: number;
  image_url: string;
  title: string | null;
  caption: string | null;
  alt_text: string | null;
}

export interface ProductDetail extends ProductCard {
  content: string | null;
  category: ProductCategory | null;
  category_is_visible: boolean | null;
  detail_pages: ProductDetailPage[];
}

export interface CaseStudy extends CMSListItem {
  title: string | null;
  summary: string | null;
  content: string | null;
}

export interface NewsArticle extends CMSListItem {
  title: string | null;
  summary: string | null;
  content: string | null;
  published_at: string | null;
}

export interface SitePage extends CMSListItem {
  title: string | null;
  summary: string | null;
  content: string | null;
}

export interface SiteCtaButton {
  slot: SiteCtaButtonSlot;
  label: string | null;
  href: string | null;
}

export interface HomepageBanner extends CMSListItem {
  kicker: string | null;
  title: string | null;
  summary: string | null;
  cta_label: string | null;
  cta_href: string | null;
}

export interface IndustryCard extends CMSListItem {
  title: string | null;
  summary: string | null;
}

export interface AdvantageCard extends CMSListItem {
  title: string | null;
  summary: string | null;
}

export interface Certificate extends CMSListItem {
  title: string | null;
}

export interface SiteSettings {
  id: string;
  company_name: string | null;
  logo_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  hero_kicker: string | null;
  hero_summary: string | null;
  hero_secondary_cta: string | null;
  hero_overlay_items: string[] | null;
  hero_stat_1_value: string | null;
  hero_stat_1_label: string | null;
  hero_stat_2_value: string | null;
  hero_stat_2_label: string | null;
  architecture_summary: string | null;
  architecture_feature_items: string[] | null;
  architecture_step_titles: string[] | null;
  architecture_step_summary: string | null;
  matrix_panel_badge: string | null;
  matrix_panel_title: string | null;
  matrix_panel_summary: string | null;
  matrix_panel_image_url: string | null;
  process_summary: string | null;
  process_title: string | null;
  process_items: string[] | null;
  quality_summary: string | null;
  quality_title: string | null;
  quality_note: string | null;
  footer_about: string | null;
  address: string | null;
  email: string | null;
  phone: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  deployment_summary: string | null;
  contact_cta: string | null;
}

export interface HomepageData {
  banner: HomepageBanner | null;
  ctaButtons: SiteCtaButton[];
  categories: ProductCategory[];
  products: ProductCard[];
  certificates: Certificate[];
  industries: IndustryCard[];
  advantages: AdvantageCard[];
  cases: CaseStudy[];
  news: NewsArticle[];
  settings: SiteSettings | null;
  error: string | null;
}
