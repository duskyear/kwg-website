import {
  ArrowRight,
  Mail,
  Phone,
} from "lucide-react";

import { KwgLogo } from "@/components/site/kwg-logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/site/social-icons";
import type { SiteSettings } from "@/types/cms";

interface SiteFooterLabels {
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

export function SiteFooter({
  settings,
  labels,
  sectionBaseHref = "",
}: {
  settings: SiteSettings | null;
  labels: SiteFooterLabels;
  sectionBaseHref?: string;
}) {
  const summary = settings?.footer_about ?? labels.summaryFallback;
  const address = settings?.address ?? labels.addressFallback;
  const phone = settings?.phone ?? "0044-7717754371";
  const email = settings?.email ?? "jackwang@kingwood.net";
  const socialLinks = [
    {
      href: null,
      label: "Facebook",
      icon: FacebookIcon,
    },
    {
      href: null,
      label: "X",
      icon: XIcon,
    },
    {
      href: settings?.linkedin_url ?? null,
      label: "LinkedIn",
      icon: LinkedInIcon,
    },
    {
      href: null,
      label: "Instagram",
      icon: InstagramIcon,
    },
  ];

  return (
    <footer
      id="footer"
      className="bg-[#136E5C] text-white"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-5 sm:py-10 md:px-10 lg:px-12 lg:py-11">
        <div className="grid gap-y-7 sm:grid-cols-2 lg:grid-cols-[1.18fr_0.9fr_0.92fr_1.18fr] lg:gap-x-10">
          <div className="space-y-5">
            <KwgLogo className="inline-flex h-10 w-[72px] items-center sm:h-[58px] sm:w-[92px]" />
            <p className="max-w-[18rem] text-[0.9rem] leading-[1.22] text-white/88">
              {summary}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                href ? (
                  <a
                    key={label}
                    aria-label={label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.08] text-white/88 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.3] hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/[0.4] sm:h-9 sm:w-9"
                    href={href}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>
                ) : (
                  <span
                    key={label}
                    aria-label={label}
                    className="inline-flex h-8 w-8 cursor-default items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.08] text-white/88 sm:h-9 sm:w-9"
                    role="img"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                )
              ))}
            </div>
          </div>
          <div className="space-y-6 pt-1 sm:pt-0">
            <nav className="flex flex-col gap-3 text-[0.9rem] text-white/92">
              <a href={`${sectionBaseHref}#about-us`}>{labels.about}</a>
              <a href={`${sectionBaseHref}#product-matrix`}>{labels.solutions}</a>
              <a href={`${sectionBaseHref}#compliance`}>{labels.howItWorks}</a>
              <a href={`${sectionBaseHref}#news`}>{labels.blog}</a>
            </nav>
            <div className="space-y-3 text-[0.9rem] text-white/88">
              <h3 className="text-[0.9rem] font-medium text-white">
                {labels.addressHeading}
              </h3>
              <p className="max-w-[12rem] leading-[1.25]">
                {address}
              </p>
            </div>
          </div>
          <div className="space-y-3 pt-0 text-[0.9rem] text-white/88 lg:pt-[3.35rem]">
            <h3 className="text-[0.9rem] font-medium text-white">
              {labels.contactHeading}
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{email}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{phone}</span>
              </li>
            </ul>
          </div>
          <div className="space-y-7 pt-1 lg:pl-2">
            <h3 className="text-[1rem] font-medium leading-none text-white md:text-[1.2rem]">
              {labels.newsletterHeading}
            </h3>
            <label className="flex items-center gap-4 border-b border-white/35 pb-3">
              <input
                aria-label={labels.newsletterHeading}
                className="w-full bg-transparent text-[0.9rem] text-white placeholder:text-white/82 focus:outline-none"
                placeholder={labels.newsletterPlaceholder}
                type="email"
              />
              <ArrowRight className="h-4 w-4 shrink-0 text-white" />
            </label>
          </div>
        </div>
        <div className="mt-8 border-t border-white/18 pt-4">
          <div className="flex flex-col gap-3 text-[0.8rem] text-white/90 md:flex-row md:items-end md:justify-between md:text-[0.84rem]">
            <div className="space-y-1">
              <div>{phone}</div>
              <div>{labels.copyrightFallback}</div>
            </div>
            <div className="flex flex-col gap-3 text-[0.85rem] md:flex-row md:gap-12 md:text-[0.9rem]">
              <a href="#footer">{labels.accessibility}</a>
              <a href="#footer">{labels.terms}</a>
              <a href="#footer">{labels.partnerAgreement}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
