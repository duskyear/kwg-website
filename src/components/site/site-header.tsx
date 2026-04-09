"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import { KwgLogo } from "@/components/site/kwg-logo";
import { Button } from "@/components/ui/button";

export type SiteHeaderLabels = {
  home: string;
  about: string;
  productMatrix: string;
  compliance: string;
  requestQuote: string;
  contactUs: string;
};

export function SiteHeader({ labels }: { labels: SiteHeaderLabels }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const items = [
    { href: "#top", label: labels.home },
    { href: "#about-us", label: labels.about },
    { href: "#product-matrix", label: labels.productMatrix },
    { href: "#compliance", label: labels.compliance },
    { href: "/pages/request-quote", label: labels.requestQuote },
  ];

  return (
    <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-3 pt-3 md:px-4 md:pt-4">
      <div className="relative flex items-center justify-between gap-3 rounded-[1.5rem] border border-[#e6e4de]/90 bg-white/88 px-4 py-3 shadow-[0_8px_22px_rgba(24,32,28,0.06)] backdrop-blur-md md:px-6 md:py-3.5">
        <Link href="/" className="inline-flex items-center">
          <KwgLogo className="inline-flex h-[38px] w-[76px] items-center" />
        </Link>
        <nav className="hidden items-center gap-6 text-[0.92rem] font-semibold text-[#1f2420] lg:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              className="transition duration-150 hover:text-[#17866e]"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <Button
            asChild
            variant="secondary"
            className="hidden rounded-2xl border-[#1f2420] bg-white px-5 py-2.5 text-[#1f2420] hover:bg-[#f5f4f0] md:inline-flex"
          >
            <a href="#footer">
              {labels.contactUs}
              <span aria-hidden="true">→</span>
            </a>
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
          <div className="absolute inset-x-3 top-[calc(100%+0.75rem)] z-50 rounded-[1.35rem] border border-[#e5e2d8] bg-white p-4 shadow-[0_16px_36px_rgba(24,32,28,0.16)] lg:hidden">
            <nav className="flex flex-col gap-1.5 text-[0.96rem] font-semibold text-[#1f2420]">
              {items.map((item) => (
                <Link
                  key={item.href}
                  className="rounded-2xl px-3 py-3 transition hover:bg-[#f4f2eb] hover:text-[#17866e]"
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                className="mt-2 inline-flex items-center justify-center rounded-2xl border border-[#173f35]/20 bg-white px-4 py-3 font-semibold text-[#173f35] shadow-[0_6px_16px_rgba(24,32,28,0.08)] transition hover:bg-[#f5f4f0]"
                href="#footer"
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
