import { Badge } from "@/components/ui/badge";
import type { DashboardSummaryItem } from "@/lib/admin/queries";

export function DashboardCards({ items }: { items: DashboardSummaryItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <section
          key={item.key}
          className="rounded-[1.5rem] border border-[#d7e4dd] bg-white p-5 shadow-[0_14px_30px_rgba(18,47,40,0.05)]"
        >
          <Badge>{item.label}</Badge>
          <p className="mt-4 text-3xl font-semibold text-[#17362f]">{item.value}</p>
          <p className="mt-2 text-sm text-[#658276]">Live count from admin queries</p>
        </section>
      ))}
    </div>
  );
}
