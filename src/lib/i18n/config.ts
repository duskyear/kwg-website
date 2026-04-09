export const locales = ["en", "zh", "de", "pl"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localePrefix = "always";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
