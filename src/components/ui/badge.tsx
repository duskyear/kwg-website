import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border border-[#9fc6b4] bg-[#edf5ef] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#2d5c4e]",
        className,
      )}
    >
      {children}
    </span>
  );
}
