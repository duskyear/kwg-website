import { ArrowLeft } from "lucide-react";

import { Link } from "@/i18n/navigation";

export interface DetailPageNavProps {
  backHref: string;
  backLabel: string;
  breadcrumbLabel?: string | null;
  breadcrumbHref?: string | null;
  breadcrumbFallbackLabel?: string | null;
}

export function DetailPageNav({
  backHref,
  backLabel,
  breadcrumbLabel = null,
  breadcrumbHref = null,
  breadcrumbFallbackLabel = null,
}: DetailPageNavProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 sm:pt-8 md:px-6">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#136E5C] sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>
      {breadcrumbLabel ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
          <span className="rounded-full bg-[#e8f3ee] px-3 py-1 text-[0.7rem] font-semibold text-[#1b3e34] sm:text-xs">
            {breadcrumbLabel}
          </span>
          {breadcrumbHref ? (
            <Link
              href={breadcrumbHref}
              className="text-[0.9rem] font-semibold text-[#136E5C] underline decoration-[#136E5C]/40 underline-offset-4 sm:text-sm"
            >
              {breadcrumbFallbackLabel ?? backLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
