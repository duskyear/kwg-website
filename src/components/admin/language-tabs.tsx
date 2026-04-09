import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageTabs({
  value,
  onValueChange,
}: {
  value: Locale;
  onValueChange: (value: Locale) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-[#d7e4dd] bg-white p-1 shadow-[0_10px_24px_rgba(18,47,40,0.04)]">
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => onValueChange(locale)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold transition",
            value === locale
              ? "bg-[#17362f] text-white"
              : "text-[#658276] hover:bg-[#eef4ef]",
          )}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
