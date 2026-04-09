"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { locales } from "@/lib/i18n/config";
import {
  buildCasePayload,
  buildSiteCtaButtonPayload,
  buildSitePagePayload,
  buildNewsPayload,
  buildProductCategoryPayload,
  buildProductPayload,
  buildSiteSettingsPayload,
} from "@/lib/admin/mutations";
import { getFriendlyProductSlugError } from "@/lib/admin/errors";
import {
  buildProductDetailPagePayloads,
  parseProductDetailPagesFormData,
} from "@/lib/admin/product-detail-pages";
import { getSupabaseAdminServerClient } from "@/lib/supabase/admin-server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { siteCtaButtonSlots } from "@/types/cms";

export type ProductSaveState =
  | {
      status: "idle";
    }
  | {
      status: "error";
      error: string;
    };

async function getCategorySlugsByIds(
  supabase: ReturnType<typeof getSupabaseAdminServerClient>,
  ids: Set<string>,
) {
  if (!supabase || ids.size === 0) {
    return [];
  }

  const response = await supabase
    .from("product_categories")
    .select("id,slug")
    .in("id", Array.from(ids));

  if (response.error) {
    return [];
  }

  return (response.data ?? [])
    .map((row) => row.slug)
    .filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
}

async function getProductSlugsByCategoryId(
  supabase: ReturnType<typeof getSupabaseAdminServerClient>,
  categoryId: string,
) {
  if (!supabase) {
    return [];
  }

  const response = await supabase
    .from("products")
    .select("slug")
    .eq("category_id", categoryId);

  if (response.error) {
    return [];
  }

  return (response.data ?? [])
    .map((row) => row.slug)
    .filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
}

function readTextField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function readNumberField(formData: FormData, key: string) {
  const value = readTextField(formData, key);
  if (value === null) return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function readBooleanIntent(formData: FormData) {
  return formData.get("intent") === "publish";
}

function readProductFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `title_${locale}`),
        summary: readTextField(formData, `summary_${locale}`),
        content: readTextField(formData, `content_${locale}`),
        spec_label: readTextField(formData, `spec_label_${locale}`),
        spec_value: readTextField(formData, `spec_value_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    slug: readTextField(formData, "slug") ?? "",
    sort_order: readNumberField(formData, "sort_order"),
    is_published: readBooleanIntent(formData),
    cover_image_url: readTextField(formData, "cover_image_url"),
    category_id: readTextField(formData, "category_id"),
    localeValues: localeValues as Parameters<typeof buildProductPayload>[0]["localeValues"],
  };
}

function readCaseFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `title_${locale}`),
        summary: readTextField(formData, `summary_${locale}`),
        content: readTextField(formData, `content_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    slug: readTextField(formData, "slug") ?? "",
    sort_order: readNumberField(formData, "sort_order"),
    is_published: readBooleanIntent(formData),
    cover_image_url: readTextField(formData, "cover_image_url"),
    localeValues: localeValues as Parameters<typeof buildCasePayload>[0]["localeValues"],
  };
}

function readNewsFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `title_${locale}`),
        summary: readTextField(formData, `summary_${locale}`),
        content: readTextField(formData, `content_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    slug: readTextField(formData, "slug") ?? "",
    sort_order: readNumberField(formData, "sort_order"),
    is_published: readBooleanIntent(formData),
    cover_image_url: readTextField(formData, "cover_image_url"),
    published_at: readTextField(formData, "published_at"),
    localeValues: localeValues as Parameters<typeof buildNewsPayload>[0]["localeValues"],
  };
}

function readSitePageFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `title_${locale}`),
        summary: readTextField(formData, `summary_${locale}`),
        content: readTextField(formData, `content_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    slug: readTextField(formData, "slug") ?? "",
    sort_order: readNumberField(formData, "sort_order"),
    is_published: readBooleanIntent(formData),
    cover_image_url: readTextField(formData, "cover_image_url"),
    localeValues: localeValues as Parameters<typeof buildSitePagePayload>[0]["localeValues"],
  };
}

function readSiteCtaButtonsFormData(formData: FormData) {
  return siteCtaButtonSlots.map((slot, index) => ({
    slot,
    sort_order: index,
    target_page_id: readTextField(formData, `target_page_id_${slot}`),
    localeValues: Object.fromEntries(
      locales.map((locale) => [
        locale,
        {
          label: readTextField(formData, `label_${slot}_${locale}`),
        },
      ]),
    ) as Parameters<typeof buildSiteCtaButtonPayload>[0]["localeValues"],
  }));
}

function readProductCategoryFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `title_${locale}`),
        description: readTextField(formData, `description_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    slug: readTextField(formData, "slug") ?? "",
    sort_order: readNumberField(formData, "sort_order"),
    is_published: readBooleanIntent(formData),
    is_archived: formData.get("is_archived") === "true",
    cover_image_url: readTextField(formData, "cover_image_url"),
    localeValues: localeValues as Parameters<typeof buildProductCategoryPayload>[0]["localeValues"],
  };
}

function readSiteSettingsFormData(formData: FormData) {
  const localeValues = Object.fromEntries(
    locales.map((locale) => [
      locale,
      {
        title: readTextField(formData, `seo_title_${locale}`),
        description: readTextField(formData, `seo_description_${locale}`),
        kicker: readTextField(formData, `hero_kicker_${locale}`),
        summary: readTextField(formData, `hero_summary_${locale}`),
        secondary_cta: readTextField(formData, `hero_secondary_cta_${locale}`),
        architecture_summary: readTextField(formData, `architecture_summary_${locale}`),
        process_title: readTextField(formData, `process_title_${locale}`),
        process_summary: readTextField(formData, `process_summary_${locale}`),
        quality_title: readTextField(formData, `quality_title_${locale}`),
        quality_summary: readTextField(formData, `quality_summary_${locale}`),
        quality_note: readTextField(formData, `quality_note_${locale}`),
        footer_about: readTextField(formData, `footer_about_${locale}`),
        deployment_summary: readTextField(formData, `deployment_summary_${locale}`),
        contact_cta: readTextField(formData, `contact_cta_${locale}`),
        hero_stat_1_label: readTextField(formData, `hero_stat_1_label_${locale}`),
        hero_stat_2_label: readTextField(formData, `hero_stat_2_label_${locale}`),
        matrix_panel_badge: readTextField(formData, `matrix_panel_badge_${locale}`),
        matrix_panel_title: readTextField(formData, `matrix_panel_title_${locale}`),
        matrix_panel_summary: readTextField(formData, `matrix_panel_summary_${locale}`),
      },
    ]),
  );

  return {
    id: readTextField(formData, "id"),
    company_name: readTextField(formData, "company_name"),
    logo_url: readTextField(formData, "logo_url"),
    matrix_panel_image_url: readTextField(formData, "matrix_panel_image_url"),
    address: readTextField(formData, "address"),
    email: readTextField(formData, "email"),
    phone: readTextField(formData, "phone"),
    linkedin_url: readTextField(formData, "linkedin_url"),
    youtube_url: readTextField(formData, "youtube_url"),
    hero_stat_1_value: readTextField(formData, "hero_stat_1_value"),
    hero_stat_2_value: readTextField(formData, "hero_stat_2_value"),
    localeValues: localeValues as Parameters<typeof buildSiteSettingsPayload>[0]["localeValues"],
  };
}

function readAdminLoginFormData(formData: FormData) {
  return {
    email: readTextField(formData, "email") ?? "",
    password: readTextField(formData, "password") ?? "",
  };
}

function productSaveError(message: string): ProductSaveState {
  return {
    status: "error",
    error: message,
  };
}

export async function saveProductAction(
  _previousState: ProductSaveState,
  formData: FormData,
): Promise<ProductSaveState> {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    return productSaveError("Supabase admin client is not configured.");
  }

  const payloadInput = readProductFormData(formData);
  const detailPageInputs = parseProductDetailPagesFormData(formData);
  const id = payloadInput.id;
  let previous: { slug: string; category_id: string | null } | null = null;

  if (id) {
    const { data, error } = await supabase
      .from("products")
      .select("slug,category_id")
      .eq("id", id)
      .maybeSingle<{ slug: string; category_id: string | null }>();

    if (error) {
      return productSaveError(error.message);
    }

    if (data) {
      previous = data;
    }
  }
  let payload;
  try {
    payload = buildProductPayload(payloadInput);
  } catch (error) {
    return productSaveError(error instanceof Error ? error.message : "Failed to save product.");
  }

  if (!payload.slug) {
    return productSaveError("Product slug is required.");
  }

  const { data: existingProduct, error: slugCheckError } = await supabase
    .from("products")
    .select("id")
    .eq("slug", payload.slug as string)
    .maybeSingle<{ id: string }>();

  if (slugCheckError) {
    return productSaveError(slugCheckError.message);
  }

  if (existingProduct && existingProduct.id !== id) {
    return productSaveError(
      `Product slug "${payload.slug}" already exists. Please choose a different slug.`,
    );
  }

  let resolvedId = id;
  if (id) {
    const { error } = await supabase.from("products").update(payload).eq("id", id);
    if (error) {
      return productSaveError(getFriendlyProductSlugError(error.message) ?? error.message);
    }
  } else {
    const { data, error } = await supabase.from("products").insert(payload).select("id").single();
    if (error) {
      return productSaveError(getFriendlyProductSlugError(error.message) ?? error.message);
    }
    resolvedId = data.id as string;
  }

  revalidatePath("/admin/products");
  if (resolvedId) {
    revalidatePath(`/admin/products/${resolvedId}`);
    const detailPagesPayload = buildProductDetailPagePayloads(resolvedId, detailPageInputs).map(
      ({ id: _id, ...page }) => page,
    );

    const { error: deleteError } = await supabase
      .from("product_detail_pages")
      .delete()
      .eq("product_id", resolvedId);

    if (deleteError) {
      throw new Error(deleteError.message);
    }

    if (detailPagesPayload.length > 0) {
      const { error: insertError } = await supabase.from("product_detail_pages").insert(
        detailPagesPayload,
      );

      if (insertError) {
        throw new Error(insertError.message);
      }
    }
  }

  const productSlugs = new Set<string>();
  const nextSlug = payload.slug as string;
  if (nextSlug) {
    productSlugs.add(nextSlug);
  }
  if (previous?.slug && previous.slug !== nextSlug) {
    productSlugs.add(previous.slug);
  }

  const categoryIds = new Set<string>();
  if (previous?.category_id) {
    categoryIds.add(previous.category_id);
  }
  if (payloadInput.category_id) {
    categoryIds.add(payloadInput.category_id);
  }

  const categorySlugs = await getCategorySlugsByIds(supabase, categoryIds);

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    for (const slug of productSlugs) {
      revalidatePath(`/${locale}/products/${slug}`);
    }
    for (const slug of categorySlugs) {
      revalidatePath(`/${locale}/products/category/${slug}`);
    }
  }

  if (resolvedId) {
    redirect(`/admin/products/${resolvedId}`);
  }

  return {
    status: "idle",
  };
}

export async function saveProductCategoryAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloadInput = readProductCategoryFormData(formData);
  const id = payloadInput.id;
  let previousSlug: string | null = null;
  const payload = buildProductCategoryPayload(payloadInput);

  if (!payload.slug) {
    throw new Error("Product category slug is required.");
  }

  if (id) {
    const { data: record, error: readError } = await supabase
      .from("product_categories")
      .select("slug")
      .eq("id", id)
      .maybeSingle<{ slug: string }>();

    if (readError) {
      throw new Error(readError.message);
    }

    previousSlug = record?.slug ?? null;
    const { error } = await supabase.from("product_categories").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePath("/admin/product-categories");
    revalidatePath(`/admin/product-categories/${id}`);
    for (const locale of locales) {
      revalidatePath(`/${locale}`);
    }

    const productSlugs = await getProductSlugsByCategoryId(supabase, id);
    const categorySlugs = new Set<string>();
    if (previousSlug) {
      categorySlugs.add(previousSlug);
    }
    categorySlugs.add(payload.slug as string);

    for (const locale of locales) {
      for (const slug of categorySlugs) {
        revalidatePath(`/${locale}/products/category/${slug}`);
      }
      for (const slug of productSlugs) {
        revalidatePath(`/${locale}/products/${slug}`);
      }
    }
    redirect(`/admin/product-categories/${id}`);
  }

  const { data, error } = await supabase
    .from("product_categories")
    .insert(payload)
    .select("id")
    .single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin/product-categories");
  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/products/category/${payload.slug as string}`);
  }
  redirect(`/admin/product-categories/${data.id as string}`);
}

async function setProductCategoryArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Product category id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("product_categories")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "Product category slug is required.");
  }

  const { error } = await supabase
    .from("product_categories")
    .update({ is_archived: isArchived })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/product-categories");
  revalidatePath(`/admin/product-categories/${id}`);

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/products/category/${record.slug}`);
  }

  redirect(`/admin/product-categories/${id}`);
}

export async function archiveProductCategoryAction(formData: FormData) {
  return setProductCategoryArchivedState(formData, true);
}

export async function restoreProductCategoryAction(formData: FormData) {
  return setProductCategoryArchivedState(formData, false);
}

async function deleteArchivedProductCategory(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Product category id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("product_categories")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "Product category record is required.");
  }

  if (!record.is_archived) {
    throw new Error("Product category must be archived before permanent deletion.");
  }

  const { count, error: countError } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", id);

  if (countError) {
    throw new Error(countError.message);
  }

  if ((count ?? 0) > 0) {
    throw new Error("Category has associated products. Reassign them before deleting.");
  }

  const { error } = await supabase.from("product_categories").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/product-categories");

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/products/category/${record.slug}`);
  }

  redirect("/admin/product-categories");
}

export async function deleteArchivedProductCategoryAction(formData: FormData) {
  return deleteArchivedProductCategory(formData);
}

async function setProductArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");

  if (!id) {
    throw new Error("Product id is required.");
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("slug,category_id")
    .eq("id", id)
    .maybeSingle<{ slug: string; category_id: string | null }>();

  if (productError || !product?.slug) {
    throw new Error(productError?.message ?? "Product slug is required.");
  }

  const { error } = await supabase
    .from("products")
    .update({ is_archived: isArchived })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);

  const formSlug = readTextField(formData, "slug");
  const slugsToRevalidate = new Set([product.slug]);

  if (formSlug && formSlug !== product.slug) {
    slugsToRevalidate.add(formSlug);
  }

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/products`);
    for (const slug of slugsToRevalidate) {
      revalidatePath(`/${locale}/products/${slug}`);
    }
  }

  if (product.category_id) {
    const categorySlugs = await getCategorySlugsByIds(
      supabase,
      new Set([product.category_id]),
    );
    for (const locale of locales) {
      for (const slug of categorySlugs) {
        revalidatePath(`/${locale}/products/category/${slug}`);
      }
    }
  }

  redirect(`/admin/products/${id}`);
}

export async function archiveProductAction(formData: FormData) {
  return setProductArchivedState(formData, true);
}

export async function restoreProductAction(formData: FormData) {
  return setProductArchivedState(formData, false);
}

async function deleteArchivedProduct(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Product id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("products")
    .select("slug,is_archived,category_id")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean; category_id: string | null }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "Product record is required.");
  }

  if (!record.is_archived) {
    throw new Error("Product must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/products");

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/products/${record.slug}`);
  }

  if (record.category_id) {
    const categorySlugs = await getCategorySlugsByIds(
      supabase,
      new Set([record.category_id]),
    );
    for (const locale of locales) {
      for (const slug of categorySlugs) {
        revalidatePath(`/${locale}/products/category/${slug}`);
      }
    }
  }

  redirect("/admin/products");
}

export async function deleteArchivedProductAction(formData: FormData) {
  return deleteArchivedProduct(formData);
}

export async function saveCaseAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloadInput = readCaseFormData(formData);
  const id = payloadInput.id;
  const payload = buildCasePayload(payloadInput);

  if (!payload.slug) {
    throw new Error("Case slug is required.");
  }

  if (id) {
    const { error } = await supabase.from("cases").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePath("/admin/cases");
    revalidatePath(`/admin/cases/${id}`);
    redirect(`/admin/cases/${id}`);
  }

  const { data, error } = await supabase.from("cases").insert(payload).select("id").single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin/cases");
  redirect(`/admin/cases/${data.id as string}`);
}

async function setCaseArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Case id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("cases")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "Case slug is required.");
  }

  const { error } = await supabase.from("cases").update({ is_archived: isArchived }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/cases");
  revalidatePath(`/admin/cases/${id}`);

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/cases/${record.slug}`);
  }

  redirect(`/admin/cases/${id}`);
}

async function deleteArchivedCase(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Case id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("cases")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "Case record is required.");
  }

  if (!record.is_archived) {
    throw new Error("Case must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("cases").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/cases");

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/cases/${record.slug}`);
  }

  redirect("/admin/cases");
}

export async function archiveCaseAction(formData: FormData) {
  return setCaseArchivedState(formData, true);
}

export async function restoreCaseAction(formData: FormData) {
  return setCaseArchivedState(formData, false);
}

export async function deleteArchivedCaseAction(formData: FormData) {
  return deleteArchivedCase(formData);
}

export async function saveNewsAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloadInput = readNewsFormData(formData);
  const id = payloadInput.id;
  const payload = buildNewsPayload(payloadInput);

  if (!payload.slug) {
    throw new Error("News slug is required.");
  }

  if (id) {
    const { error } = await supabase.from("news").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePath("/admin/news");
    revalidatePath(`/admin/news/${id}`);
    redirect(`/admin/news/${id}`);
  }

  const { data, error } = await supabase.from("news").insert(payload).select("id").single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin/news");
  redirect(`/admin/news/${data.id as string}`);
}

export async function saveSitePageAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloadInput = readSitePageFormData(formData);
  const id = payloadInput.id;
  const payload = buildSitePagePayload(payloadInput);

  if (!payload.slug) {
    throw new Error("Site page slug is required.");
  }

  const pagePathSlugs = new Set<string>();
  let redirectId = id;

  if (id) {
    const { data: record, error: readError } = await supabase
      .from("site_pages")
      .select("slug")
      .eq("id", id)
      .maybeSingle<{ slug: string }>();

    if (readError || !record?.slug) {
      throw new Error(readError?.message ?? "Site page slug is required.");
    }

    pagePathSlugs.add(record.slug);

    const { error } = await supabase.from("site_pages").update(payload).eq("id", id);
    if (error) throw new Error(error.message);

    const nextSlug = payload.slug as string;
    if (record.slug !== nextSlug) {
      pagePathSlugs.add(nextSlug);
    }

    revalidatePath("/admin/site-content");
    revalidatePath(`/admin/site-content/pages/${id}`);
  } else {
    const { data, error } = await supabase
      .from("site_pages")
      .insert(payload)
      .select("id,slug")
      .single<{ id: string; slug: string }>();

    if (error) throw new Error(error.message);

    if (data?.slug) {
      pagePathSlugs.add(data.slug);
    }

    revalidatePath("/admin/site-content");
    redirectId = data.id as string;
  }

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    for (const slug of pagePathSlugs) {
      revalidatePath(`/${locale}/pages/${slug}`);
    }
  }

  if (redirectId) {
    redirect(`/admin/site-content/pages/${redirectId}`);
  }
}

export async function saveSiteCtaButtonsAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloads = readSiteCtaButtonsFormData(formData).map((input) =>
    buildSiteCtaButtonPayload(input),
  );

  const { error } = await supabase.from("site_cta_buttons").upsert(payloads, {
    onConflict: "slot",
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/site-content");
  for (const locale of locales) {
    revalidatePath(`/${locale}`);
  }

  redirect("/admin/site-content");
}

async function setSitePageArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Site page id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("site_pages")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "Site page slug is required.");
  }

  const { error } = await supabase.from("site_pages").update({ is_archived: isArchived }).eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/site-content");
  revalidatePath(`/admin/site-content/pages/${id}`);

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/pages/${record.slug}`);
  }

  redirect(`/admin/site-content/pages/${id}`);
}

export async function archiveSitePageAction(formData: FormData) {
  return setSitePageArchivedState(formData, true);
}

export async function restoreSitePageAction(formData: FormData) {
  return setSitePageArchivedState(formData, false);
}

async function deleteArchivedSitePage(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Site page id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("site_pages")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "Site page record is required.");
  }

  if (!record.is_archived) {
    throw new Error("Site page must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("site_pages").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/site-content");

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/pages/${record.slug}`);
  }

  redirect("/admin/site-content");
}

export async function deleteArchivedSitePageAction(formData: FormData) {
  return deleteArchivedSitePage(formData);
}

async function setNewsArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("News id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("news")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "News slug is required.");
  }

  const { error } = await supabase.from("news").update({ is_archived: isArchived }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/news");
  revalidatePath(`/admin/news/${id}`);

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/news/${record.slug}`);
  }

  redirect(`/admin/news/${id}`);
}

async function deleteArchivedNews(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("News id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("news")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "News record is required.");
  }

  if (!record.is_archived) {
    throw new Error("News must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/news");

  for (const locale of locales) {
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/news/${record.slug}`);
  }

  redirect("/admin/news");
}

export async function archiveNewsAction(formData: FormData) {
  return setNewsArchivedState(formData, true);
}

export async function restoreNewsAction(formData: FormData) {
  return setNewsArchivedState(formData, false);
}

export async function deleteArchivedNewsAction(formData: FormData) {
  return deleteArchivedNews(formData);
}

export async function saveSiteSettingsAction(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const payloadInput = readSiteSettingsFormData(formData);
  const id = payloadInput.id;
  const payload = buildSiteSettingsPayload(payloadInput);

  if (id) {
    const { error } = await supabase.from("site_settings").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePath("/admin/site-settings");
    redirect("/admin/site-settings");
  }

  const { error } = await supabase.from("site_settings").insert(payload).select("id").single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin/site-settings");
  redirect("/admin/site-settings");
}

export async function signInAdminAction(formData: FormData) {
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    throw new Error("Supabase auth client is not configured.");
  }

  const { email, password } = readAdminLoginFormData(formData);

  if (!email || !password) {
    throw new Error("Email and password are required.");
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  redirect("/admin");
}
