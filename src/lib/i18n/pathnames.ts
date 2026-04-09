import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";

function trimTrailingSlash(pathname: string) {
  if (pathname !== "/" && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

export function replaceLocaleInPathname(pathname: string, locale: Locale) {
  const normalized = trimTrailingSlash(pathname || "/");
  const segments = normalized.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `/${locale}`;
  }

  if (isLocale(segments[0])) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }

  const result = `/${segments.join("/")}`;
  return result === `/${defaultLocale}` || result === "/en" ? `/${locale}` : result;
}

export function buildLocaleSwitchHref(
  pathname: string,
  hash: string,
  locale: Locale,
) {
  return `${replaceLocaleInPathname(pathname, locale)}${hash || ""}`;
}
