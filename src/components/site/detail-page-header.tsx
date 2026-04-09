"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { LanguageSwitcher } from "@/components/site/language-switcher";
import { KwgLogo } from "@/components/site/kwg-logo";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export interface DetailPageHeaderLabels {
  home: string;
  about: string;
  productMatrix: string;
  compliance: string;
  requestQuote: string;
  contactUs: string;
}

export interface DetailPageHeaderProps {
  homeHref: string;
  requestQuoteHref: string;
  contactHref: string;
  labels: DetailPageHeaderLabels;
}

export function DetailPageHeader({
  homeHref,
  requestQuoteHref,
  contactHref,
  labels,
}: DetailPageHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_10px_24px_rgba(24,32,28,0.08)]">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-6 md:py-5">
        <Link href={homeHref} className="inline-flex items-center">
          <KwgLogo className="inline-flex h-[44px] w-[86px] items-center" />
        </Link>
        <nav className="hidden items-center gap-8 text-[0.95rem] font-semibold text-[#1f2420] lg:flex">
          <Link className="transition hover:text-[#17866e]" href={homeHref}>
            {labels.home}
          </Link>
          <Link className="transition hover:text-[#17866e]" href={`${homeHref}#about-us`}>
            {labels.about}
          </Link>
          <Link className="transition hover:text-[#17866e]" href={`${homeHref}#product-matrix`}>
            {labels.productMatrix}
          </Link>
          <Link className="transition hover:text-[#17866e]" href={`${homeHref}#compliance`}>
            {labels.compliance}
          </Link>
          <Link className="transition hover:text-[#17866e]" href={requestQuoteHref}>
            {labels.requestQuote}
          </Link>
        </nav>
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <Button
            asChild
            variant="secondary"
            className="hidden rounded-2xl border-[#1f2420] bg-white px-5 py-2.5 text-[#1f2420] hover:bg-[#f5f4f0] md:inline-flex"
          >
            <Link href={contactHref}>
              {labels.contactUs}
              <span aria-hidden="true">↗</span>
            </Link>
          </Button>
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d7ddd8] bg-white text-[#17362f] shadow-[0_8px_18px_rgba(24,32,28,0.05)] transition hover:bg-[#f5f4f0] lg:hidden"
            onClick={() => setMobileMenuOpen((value) => !value)}
            type="button"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
        {mobileMenuOpen ? (
          <div className="absolute inset-x-4 top-[calc(100%+0.75rem)] z-50 rounded-[1.35rem] border border-[#e5e2d8] bg-white p-4 shadow-[0_16px_36px_rgba(24,32,28,0.16)] lg:hidden">
            <nav className="flex flex-col gap-1.5 text-[0.96rem] font-semibold text-[#1f2420]">
              <Link
                className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                href={homeHref}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.home}
              </Link>
              <Link
                className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                href={`${homeHref}#about-us`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.about}
              </Link>
              <Link
                className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                href={`${homeHref}#product-matrix`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.productMatrix}
              </Link>
              <Link
                className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                href={`${homeHref}#compliance`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.compliance}
              </Link>
              <Link
                className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                href={requestQuoteHref}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.requestQuote}
              </Link>
              <Link
                className="mt-2 inline-flex items-center justify-center rounded-2xl border border-[#173f35]/20 bg-white px-4 py-3 font-semibold text-[#173f35] shadow-[0_6px_16px_rgba(24,32,28,0.08)] transition hover:bg-[#f5f4f0]"
                href={contactHref}
                onClick={() => setMobileMenuOpen(false)}
              >
                {labels.contactUs}
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
