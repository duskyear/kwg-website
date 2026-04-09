"use client";

import type { HTMLAttributes } from "react";
import { useState } from "react";
import { Globe } from "lucide-react";
import { useLocale } from "next-intl";

import { locales, type Locale } from "@/lib/i18n/config";
import { buildLocaleSwitchHref } from "@/lib/i18n/pathnames";

const labels: Record<Locale, string> = {
  en: "EN",
  zh: "\u4e2d\u6587",
  de: "DE",
  pl: "PL",
};

export function LanguageSwitcher({
  className = "",
  ...props
}: {
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  const currentLocale = useLocale() as Locale;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className={`relative inline-flex items-center ${className}`.trim()}
      {...props}
    >
      <div
        className="hidden items-center gap-1 rounded-full border border-[#d8d5cc] bg-white p-1 text-[#23302b] md:flex"
        data-testid="language-switcher-desktop"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f2eb]">
          <Globe className="h-4 w-4" />
        </div>
        {locales.map((locale) => (
          <button
            key={locale}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
              currentLocale === locale
                ? "bg-[#173f35] text-white"
                : "text-[#4d5a54] hover:bg-[#f4f2eb] hover:text-[#173f35]"
            }`}
            onClick={() => {
              const nextHref = buildLocaleSwitchHref(
                window.location.pathname,
                window.location.hash,
                locale,
              );
              window.location.assign(nextHref);
            }}
            type="button"
          >
            {labels[locale]}
          </button>
        ))}
      </div>

      <div className="md:hidden">
        <button
          aria-expanded={mobileMenuOpen}
          aria-label="Language selector"
          className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#d8d5cc] bg-white px-3 text-[#23302b] shadow-[0_8px_18px_rgba(24,32,28,0.05)] transition hover:bg-[#f4f2eb]"
          onClick={() => setMobileMenuOpen((value) => !value)}
          type="button"
        >
          <Globe className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-[0.12em]">
            {currentLocale.toUpperCase()}
          </span>
        </button>

        {mobileMenuOpen ? (
          <div
            className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-32 rounded-2xl border border-[#e5e2d8] bg-white p-2 shadow-[0_16px_36px_rgba(24,32,28,0.16)]"
            data-testid="language-switcher-mobile-panel"
          >
            {locales.map((locale) => (
              <button
                key={locale}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  currentLocale === locale
                    ? "bg-[#f4f2eb] text-[#173f35]"
                    : "text-[#4d5a54] hover:bg-[#f4f2eb] hover:text-[#173f35]"
                }`}
                onClick={() => {
                  const nextHref = buildLocaleSwitchHref(
                    window.location.pathname,
                    window.location.hash,
                    locale,
                  );
                  setMobileMenuOpen(false);
                  window.location.assign(nextHref);
                }}
                type="button"
              >
                <span>{labels[locale]}</span>
                {currentLocale === locale ? (
                  <span className="whitespace-nowrap text-[0.68rem] uppercase tracking-[0.18em] text-[#17866e]">
                    Active
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
