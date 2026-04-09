export type ProductDetailPageLocale = "en" | "zh" | "de" | "pl";

export interface ProductDetailPageFormValue {
  id?: string | null;
  locale: ProductDetailPageLocale;
  sort_order: number;
  image_url: string;
  title: string | null;
  caption: string | null;
  alt_text: string | null;
}

export interface ProductDetailPagePayload extends ProductDetailPageFormValue {
  product_id: string;
}

function readTextField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function readNumberField(formData: FormData, key: string) {
  const value = readTextField(formData, key);
  if (value === null) {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeNullableText(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeLocale(value: string | null) {
  if (value === "en" || value === "zh" || value === "de" || value === "pl") {
    return value;
  }

  return null;
}

export function parseProductDetailPagesFormData(
  formData: FormData,
): ProductDetailPageFormValue[] {
  const entries = new Map<
    number,
    Partial<{
      id: string | null;
      locale: ProductDetailPageLocale | null;
      sort_order: number;
      image_url: string | null;
      title: string | null;
      caption: string | null;
      alt_text: string | null;
    }>
  >();

  for (const [key, value] of formData.entries()) {
    const match = key.match(
      /^detail_pages\[(\d+)\]\.(id|locale|sort_order|image_url|title|caption|alt_text)$/,
    );

    if (!match) {
      continue;
    }

    const index = Number(match[1]);
    const field = match[2];
    const row = entries.get(index) ?? {};

    if (field === "id") {
      row.id = normalizeNullableText(value);
    } else if (field === "locale") {
      row.locale = normalizeLocale(normalizeNullableText(value));
    } else if (field === "sort_order") {
      row.sort_order = readNumberField(formData, key);
    } else if (field === "image_url") {
      row.image_url = normalizeNullableText(value);
    } else if (field === "title") {
      row.title = normalizeNullableText(value);
    } else if (field === "caption") {
      row.caption = normalizeNullableText(value);
    } else if (field === "alt_text") {
      row.alt_text = normalizeNullableText(value);
    }

    entries.set(index, row);
  }

  return Array.from(entries.entries())
    .sort(([left], [right]) => left - right)
    .map(([, row], fallbackIndex) => {
      if (!row.locale) {
        throw new Error(`Product detail page locale is required for row ${fallbackIndex + 1}.`);
      }

      if (!row.image_url) {
        throw new Error("Product detail page image URL is required.");
      }

      return {
        id: row.id ?? null,
        locale: row.locale,
        sort_order: row.sort_order ?? fallbackIndex,
        image_url: row.image_url,
        title: row.title ?? null,
        caption: row.caption ?? null,
        alt_text: row.alt_text ?? null,
      };
    });
}

export function buildProductDetailPagePayloads(
  productId: string,
  pages: ProductDetailPageFormValue[],
): ProductDetailPagePayload[] {
  return pages.map((page) => ({
    product_id: productId,
    id: page.id ?? null,
    locale: page.locale,
    sort_order: page.sort_order,
    image_url: page.image_url,
    title: page.title ?? null,
    caption: page.caption ?? null,
    alt_text: page.alt_text ?? null,
  }));
}

