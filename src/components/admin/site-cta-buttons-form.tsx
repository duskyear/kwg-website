import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteCtaButtonSlots, type SiteCtaButtonRecord, type SitePageRecord } from "@/types/cms";

const slotLabels: Record<(typeof siteCtaButtonSlots)[number], string> = {
  hero_about_us: "Hero About Us",
  product_matrix_about_us: "Architecture Image Link",
  why_us_about_us: "Why Us About Us",
  who_we_serve_more: "Who We Serve More",
  process_more: "Process More",
  quality_more: "Quality More",
};

function getPageLabel(page: SitePageRecord) {
  return page.title_en ?? page.title_zh ?? page.title_de ?? page.title_pl ?? page.slug;
}

export function SiteCtaButtonsForm({
  buttons,
  pages,
  action,
}: {
  buttons: SiteCtaButtonRecord[];
  pages: SitePageRecord[];
  action: (formData: FormData) => Promise<void>;
}) {
  const buttonBySlot = new Map(buttons.map((button) => [button.slot, button]));

  return (
    <form action={action} className="space-y-6">
      <section className="rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge>CTA buttons</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
              Homepage button mappings
            </h1>
          </div>
          <Button type="submit" variant="primary">
            Save buttons
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        {siteCtaButtonSlots.map((slot) => {
          const record = buttonBySlot.get(slot);

          return (
            <div
              key={slot}
              className="space-y-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">{slot}</p>
                  <h2 className="mt-2 text-xl font-semibold text-[#17362f]">{slotLabels[slot]}</h2>
                </div>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-[#17362f]">Target page</span>
                  <select
                    name={`target_page_id_${slot}`}
                    defaultValue={record?.target_page_id ?? ""}
                    className="w-full min-w-[260px] rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
                  >
                    <option value="">Select page</option>
                    {pages.map((page) => (
                      <option key={page.id} value={page.id}>
                        {getPageLabel(page)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {(["en", "zh", "de", "pl"] as const).map((locale) => (
                  <label key={`${slot}-${locale}`} className="space-y-2">
                    <span className="text-sm font-semibold text-[#17362f]">
                      {locale.toUpperCase()} label
                    </span>
                    <input
                      name={`label_${slot}_${locale}`}
                      defaultValue={record ? (record[`label_${locale}` as keyof SiteCtaButtonRecord] as string | null) ?? "" : ""}
                      className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
                    />
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </form>
  );
}
