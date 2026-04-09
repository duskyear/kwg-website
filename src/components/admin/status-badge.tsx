import { cn } from "@/lib/utils";

const statusStyles = {
  draft: "border-[#e5d9b1] bg-[#fff8e5] text-[#826515]",
  published: "border-[#bfdccf] bg-[#edf8f1] text-[#2f6d57]",
  inactive: "border-[#d8dfe4] bg-[#f5f7f8] text-[#5e6d78]",
  archived: "border-[#dfd4d2] bg-[#faf1ef] text-[#8a5f58]",
} as const;

export function StatusBadge({
  status,
}: {
  status: keyof typeof statusStyles;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}
