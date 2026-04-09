import { getSupabaseAdminServerClient } from "@/lib/supabase/admin-server";
import { isVisibleContentRecord } from "@/lib/admin/content-status";
import type {
  CaseRecord,
  NewsRecord,
  ProductCategoryRecord,
  ProductDetailPageRecord,
  ProductRecord,
  SiteCtaButtonRecord,
  SitePageRecord,
  SiteSettingsRecord,
} from "@/types/cms";

export interface DashboardSummaryInput {
  products: number;
  cases: number;
  news: number;
  productMatrix: number;
  drafts: number;
}

export interface DashboardSummaryItem {
  key: keyof DashboardSummaryInput;
  label: string;
  value: number;
}

export function buildDashboardSummary(input: DashboardSummaryInput): DashboardSummaryItem[] {
  return [
    { key: "products", label: "Products", value: input.products },
    { key: "cases", label: "Cases", value: input.cases },
    { key: "news", label: "News", value: input.news },
    { key: "productMatrix", label: "Product Matrix", value: input.productMatrix },
    { key: "drafts", label: "Drafts", value: input.drafts },
  ];
}

export async function getAdminProductCategories(): Promise<ProductCategoryRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("product_categories")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as ProductCategoryRecord[];
}

export async function getAdminProductCategoryById(id: string) {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase
    .from("product_categories")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as ProductCategoryRecord;
}

export async function getAdminProducts(): Promise<ProductRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as ProductRecord[];
}

export async function getAdminProductById(id: string) {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase.from("products").select("*").eq("id", id).maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as ProductRecord;
}

export async function getAdminProductDetailPagesByProductId(
  productId: string,
): Promise<ProductDetailPageRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("product_detail_pages")
    .select("*")
    .eq("product_id", productId)
    .order("locale", { ascending: true })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as ProductDetailPageRecord[];
}

export function isVisibleProductCategoryRecord(
  record: Pick<ProductCategoryRecord, "is_published" | "is_archived">,
) {
  return isVisibleContentRecord(record);
}

export async function getAdminCases(): Promise<CaseRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("cases")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as CaseRecord[];
}

export async function getAdminCaseById(id: string) {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase.from("cases").select("*").eq("id", id).maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as CaseRecord;
}

export async function getAdminNews(): Promise<NewsRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("news")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as NewsRecord[];
}

export async function getAdminNewsById(id: string) {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase.from("news").select("*").eq("id", id).maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as NewsRecord;
}

export async function getAdminSitePages(): Promise<SitePageRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("site_pages")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as SitePageRecord[];
}

export async function getAdminSitePageById(id: string) {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase.from("site_pages").select("*").eq("id", id).maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as SitePageRecord;
}

export async function getAdminSiteCtaButtons(): Promise<SiteCtaButtonRecord[]> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("site_cta_buttons")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (response.error) {
    return [];
  }

  return (response.data ?? []) as SiteCtaButtonRecord[];
}

export async function getAdminSiteSettings(): Promise<SiteSettingsRecord | null> {
  const supabase = getSupabaseAdminServerClient();

  if (!supabase) {
    return null;
  }

  const response = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (response.error || !response.data) {
    return null;
  }

  return response.data as SiteSettingsRecord;
}
