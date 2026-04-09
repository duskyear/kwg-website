import type { Locale } from "@/lib/i18n/config";
import type { SiteSettingsSection } from "@/types/cms";

export function getLocalizedFieldName(base: string, locale: Locale) {
  return `${base}_${locale}`;
}

export function toPublishState(action: "draft" | "publish") {
  return action === "publish";
}

export function getSiteSettingsSections(): SiteSettingsSection[] {
  return ["general", "seo", "hero", "homepage", "footer"];
}
