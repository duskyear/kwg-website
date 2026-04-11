create extension if not exists "pgcrypto";

create table if not exists banners (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  cover_image_url text,
  kicker_en text,
  kicker_zh text,
  kicker_de text,
  kicker_pl text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  cta_label_en text,
  cta_label_zh text,
  cta_label_de text,
  cta_label_pl text,
  cta_href text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  is_archived boolean not null default false,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  description_en text,
  description_zh text,
  description_de text,
  description_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists product_categories
  add column if not exists is_archived boolean not null default false;

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category_id uuid references product_categories(id) on delete set null,
  sort_order int not null default 0,
  is_published boolean not null default true,
  is_archived boolean not null default false,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  content_en text,
  content_zh text,
  content_de text,
  content_pl text,
  spec_label_en text,
  spec_label_zh text,
  spec_label_de text,
  spec_label_pl text,
  spec_value_en text,
  spec_value_zh text,
  spec_value_de text,
  spec_value_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists products
  add column if not exists is_archived boolean not null default false;

create index if not exists products_category_id_idx on products(category_id);

create table if not exists product_detail_pages (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  locale text not null,
  sort_order int not null default 0,
  image_url text not null,
  title text,
  caption text,
  alt_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists product_detail_pages_product_locale_order_idx
  on product_detail_pages(product_id, locale, sort_order);

create index if not exists product_detail_pages_product_id_idx
  on product_detail_pages(product_id);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists industries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists advantages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists cases (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  is_archived boolean not null default false,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  content_en text,
  content_zh text,
  content_de text,
  content_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists cases
  add column if not exists is_archived boolean not null default false;

create table if not exists news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  is_archived boolean not null default false,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  content_en text,
  content_zh text,
  content_de text,
  content_pl text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists news
  add column if not exists is_archived boolean not null default false;

create table if not exists site_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  is_published boolean not null default true,
  is_archived boolean not null default false,
  cover_image_url text,
  title_en text,
  title_zh text,
  title_de text,
  title_pl text,
  summary_en text,
  summary_zh text,
  summary_de text,
  summary_pl text,
  content_en text,
  content_zh text,
  content_de text,
  content_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists site_pages
  add column if not exists is_archived boolean not null default false;

create table if not exists site_cta_buttons (
  id uuid primary key default gen_random_uuid(),
  slot text not null unique,
  sort_order int not null default 0,
  label_en text,
  label_zh text,
  label_de text,
  label_pl text,
  target_page_id uuid references site_pages(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text,
  logo_url text,
  seo_title_en text,
  seo_title_zh text,
  seo_title_de text,
  seo_title_pl text,
  seo_description_en text,
  seo_description_zh text,
  seo_description_de text,
  seo_description_pl text,
  hero_kicker_en text,
  hero_kicker_zh text,
  hero_kicker_de text,
  hero_kicker_pl text,
  hero_summary_en text,
  hero_summary_zh text,
  hero_summary_de text,
  hero_summary_pl text,
  hero_secondary_cta_en text,
  hero_secondary_cta_zh text,
  hero_secondary_cta_de text,
  hero_secondary_cta_pl text,
  hero_overlay_items_en jsonb,
  hero_overlay_items_zh jsonb,
  hero_overlay_items_de jsonb,
  hero_overlay_items_pl jsonb,
  hero_stat_1_value text,
  hero_stat_1_label_en text,
  hero_stat_1_label_zh text,
  hero_stat_1_label_de text,
  hero_stat_1_label_pl text,
  hero_stat_2_value text,
  hero_stat_2_label_en text,
  hero_stat_2_label_zh text,
  hero_stat_2_label_de text,
  hero_stat_2_label_pl text,
  architecture_summary_en text,
  architecture_summary_zh text,
  architecture_summary_de text,
  architecture_summary_pl text,
  architecture_feature_items_en jsonb,
  architecture_feature_items_zh jsonb,
  architecture_feature_items_de jsonb,
  architecture_feature_items_pl jsonb,
  architecture_step_titles_en jsonb,
  architecture_step_titles_zh jsonb,
  architecture_step_titles_de jsonb,
  architecture_step_titles_pl jsonb,
  architecture_step_summary_en text,
  architecture_step_summary_zh text,
  architecture_step_summary_de text,
  architecture_step_summary_pl text,
  matrix_panel_badge_en text,
  matrix_panel_badge_zh text,
  matrix_panel_badge_de text,
  matrix_panel_badge_pl text,
  matrix_panel_title_en text,
  matrix_panel_title_zh text,
  matrix_panel_title_de text,
  matrix_panel_title_pl text,
  matrix_panel_summary_en text,
  matrix_panel_summary_zh text,
  matrix_panel_summary_de text,
  matrix_panel_summary_pl text,
  matrix_panel_image_url text,
  process_summary_en text,
  process_summary_zh text,
  process_summary_de text,
  process_summary_pl text,
  process_title_en text,
  process_title_zh text,
  process_title_de text,
  process_title_pl text,
  process_items_en jsonb,
  process_items_zh jsonb,
  process_items_de jsonb,
  process_items_pl jsonb,
  quality_summary_en text,
  quality_summary_zh text,
  quality_summary_de text,
  quality_summary_pl text,
  quality_title_en text,
  quality_title_zh text,
  quality_title_de text,
  quality_title_pl text,
  quality_note_en text,
  quality_note_zh text,
  quality_note_de text,
  quality_note_pl text,
  footer_about_en text,
  footer_about_zh text,
  footer_about_de text,
  footer_about_pl text,
  address_en text,
  address_zh text,
  address_de text,
  address_pl text,
  email text,
  phone text,
  linkedin_url text,
  youtube_url text,
  deployment_summary_en text,
  deployment_summary_zh text,
  deployment_summary_de text,
  deployment_summary_pl text,
  contact_cta_en text,
  contact_cta_zh text,
  contact_cta_de text,
  contact_cta_pl text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists chat_sessions (
  id uuid primary key default gen_random_uuid(),
  locale text not null,
  entry_page_url text,
  entry_page_type text,
  current_page_url text,
  current_page_type text,
  current_product_slug text,
  dify_conversation_id text,
  last_dify_message_id text,
  lead_submitted boolean not null default false,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists chat_sessions_status_idx on chat_sessions(status);

create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references chat_sessions(id) on delete cascade,
  role text not null,
  content text not null,
  detected_intent text,
  risk_level text,
  page_url text,
  page_type text,
  product_slug text,
  dify_message_id text,
  raw_provider_payload jsonb,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_session_id_idx on chat_messages(session_id);
create index if not exists chat_messages_dify_message_id_idx on chat_messages(dify_message_id);

create table if not exists chat_leads (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references chat_sessions(id) on delete set null,
  locale text not null,
  name text,
  email text not null,
  company text,
  phone text,
  country text,
  inquiry_type text,
  requirement text not null,
  page_url text,
  source text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists chat_leads_session_id_idx on chat_leads(session_id);
create index if not exists chat_leads_email_idx on chat_leads(email);

create table if not exists chat_feedback (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references chat_sessions(id) on delete cascade,
  dify_message_id text not null,
  rating text not null,
  comment text,
  created_at timestamptz not null default now()
);

create index if not exists chat_feedback_session_id_idx on chat_feedback(session_id);
create index if not exists chat_feedback_dify_message_id_idx on chat_feedback(dify_message_id);
