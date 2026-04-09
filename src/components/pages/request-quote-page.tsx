import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";

import { DetailPageHeader } from "@/components/site/detail-page-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types/cms";

export interface RequestQuoteNavigationLabels {
  home: string;
  about: string;
  productMatrix: string;
  compliance: string;
  requestQuote: string;
  contactUs: string;
}

export interface RequestQuoteFooterLabels {
  about: string;
  solutions: string;
  howItWorks: string;
  blog: string;
  addressHeading: string;
  contactHeading: string;
  newsletterHeading: string;
  newsletterPlaceholder: string;
  copyrightFallback: string;
  accessibility: string;
  terms: string;
  partnerAgreement: string;
  summaryFallback: string;
  addressFallback: string;
}

export interface RequestQuotePageProps {
  homeHref: string;
  contactHref: string;
  nav: RequestQuoteNavigationLabels;
  footer: RequestQuoteFooterLabels;
  heroTitle: string;
  heroSummary: string;
  settings?: SiteSettings | null;
}

export function RequestQuotePage({
  homeHref,
  contactHref,
  nav,
  footer,
  heroTitle,
  heroSummary,
  settings = null,
}: RequestQuotePageProps) {
  const address = settings?.address ?? "ul. Marii Skłodowskiej 51, A5305-552 Mrówkow";

  return (
    <main className="pb-10 md:pb-14">
      <div className="relative overflow-hidden bg-[#f3f7f4]">
        <DetailPageHeader
          homeHref={homeHref}
          requestQuoteHref="/pages/request-quote"
          contactHref={contactHref}
          labels={nav}
        />

        <section className="bg-[#136E5C] px-4 pb-14 pt-16 text-white md:px-6 md:pb-16 md:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">
              Request a Quote
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              {heroTitle}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/82 md:text-lg">
              {heroSummary}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[1.12fr_0.88fr]">
          <article className="rounded-[2rem] bg-white p-6 shadow-[0_24px_60px_rgba(31,68,54,0.08)] md:p-8">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl font-semibold text-[#17362f] md:text-[2rem]">
                Send us a Message
              </h2>
              <p className="text-sm leading-7 text-[#5b7168] md:text-base">
                Share the project details you already have. We&apos;ll use this
                structure to wire email delivery next.
              </p>
            </div>

            <form action="/api/request-quote" method="post" className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-[#17362f]">
                  <span>Name</span>
                  <input
                    className="w-full rounded-xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
                    name="name"
                    placeholder="Your name"
                    type="text"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-[#17362f]">
                  <span>Email</span>
                  <input
                    className="w-full rounded-xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-[#17362f]">
                  <span>Phone</span>
                  <input
                    className="w-full rounded-xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
                    name="phone"
                    placeholder="+44..."
                    type="tel"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-[#17362f]">
                  <span>Company</span>
                  <input
                    className="w-full rounded-xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
                    name="company"
                    placeholder="Company name"
                    type="text"
                  />
                </label>
              </div>

              <label className="block space-y-2 text-sm font-medium text-[#17362f]">
                <span>Message</span>
                <textarea
                  className="min-h-[160px] w-full rounded-xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
                  name="message"
                  placeholder="Tell us about your requirements..."
                />
              </label>

              <div className="space-y-3">
                <Button
                  className="w-full rounded-xl bg-[#d8f133] px-6 py-3 text-[#10342c] hover:bg-[#cbe525]"
                  type="submit"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-sm leading-6 text-[#6a7c74]">
                  Endpoint placeholder: POST <code>/api/request-quote</code> will
                  be connected to email delivery later.
                </p>
              </div>
            </form>
          </article>

          <aside className="space-y-5">
            <article className="rounded-[2rem] bg-white p-6 shadow-[0_24px_60px_rgba(31,68,54,0.08)] md:p-8">
              <h2 className="text-2xl font-semibold text-[#17362f] md:text-[2rem]">
                Contact Information
              </h2>
              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eff5f0] text-[#136E5C]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#17362f]">Address</p>
                    <p className="text-sm leading-6 text-[#5b7168]">
                      {address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eff5f0] text-[#136E5C]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#17362f]">Email</p>
                    <p className="text-sm leading-6 text-[#5b7168]">
                      jackwang@kingwood.net
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eff5f0] text-[#136E5C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#17362f]">Phone</p>
                    <p className="text-sm leading-6 text-[#5b7168]">
                      0044-7717754371
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] bg-[#eff5f0] p-6 shadow-[0_24px_60px_rgba(31,68,54,0.04)] md:p-8">
              <div className="flex items-center gap-3 text-[#136E5C]">
                <Clock3 className="h-5 w-5" />
                <h3 className="text-lg font-semibold text-[#17362f]">
                  Business Hours
                </h3>
              </div>
              <div className="mt-4 space-y-2 text-sm leading-6 text-[#5b7168]">
                <p>Monday - Friday: 9:00 AM - 6:00 PM (CET)</p>
                <p>Saturday - Sunday: Closed</p>
              </div>
            </article>
          </aside>
        </section>
      </div>

      <SiteFooter
        settings={settings}
        labels={footer}
      />
    </main>
  );
}
