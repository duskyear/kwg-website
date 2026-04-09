create extension if not exists "pgcrypto";

create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  email text not null unique,
  display_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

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
