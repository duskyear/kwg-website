import { defaultLocale, type Locale } from "@/lib/i18n/config";

function normalizeLocalizedValue(value: unknown) {
  if (typeof value !== "string") {
    return value ?? null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function getLocalizedValue(
  record: Record<string, unknown>,
  prefix: string,
  locale: Locale,
) {
  const localizedKey = `${prefix}_${locale}`;
  const defaultKey = `${prefix}_${defaultLocale}`;

  return (
    normalizeLocalizedValue(record[localizedKey]) ??
    normalizeLocalizedValue(record[defaultKey])
  );
}

function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return null;
  }

  const normalized = value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);

  return normalized.length > 0 ? normalized : null;
}

export function getLocalizedArrayValue(
  record: Record<string, unknown>,
  prefix: string,
  locale: Locale,
) {
  const localizedKey = `${prefix}_${locale}`;
  const defaultKey = `${prefix}_${defaultLocale}`;

  return (
    normalizeStringArray(record[localizedKey]) ??
    normalizeStringArray(record[defaultKey])
  );
}

export function localizeEntity(
  record: Record<string, unknown>,
  locale: Locale,
  keys: readonly string[],
) {
  const localized = { ...record } as Record<string, unknown>;

  for (const key of keys) {
    localized[key] = getLocalizedValue(record, key, locale);

    for (const localeKey of ["en", "zh", "de", "pl"]) {
      delete localized[`${key}_${localeKey}`];
    }
  }

  return localized;
}
