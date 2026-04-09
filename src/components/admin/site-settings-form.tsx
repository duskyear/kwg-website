import { getSiteSettingsSections } from "@/lib/admin/forms";
import { resolveAdminMediaUrl } from "@/lib/admin/media";
import type { SiteSettingsRecord } from "@/types/cms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function readLocaleValue(
  record: SiteSettingsRecord | null | undefined,
  field: string,
  locale: string,
) {
  return record ? (record[`${field}_${locale}` as keyof SiteSettingsRecord] as string | null) : null;
}

export function SiteSettingsForm({
  record,
  action,
  initialLogoUrl,
  initialMatrixPanelImageUrl,
}: {
  record?: SiteSettingsRecord | null;
  action: (formData: FormData) => Promise<void>;
  initialLogoUrl?: string | null;
  initialMatrixPanelImageUrl?: string | null;
}) {
  return (
    <form action={action} className="space-y-6">
      <section className="rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge>Site settings</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
              Singleton settings editor
            </h1>
          </div>
          <Button type="submit" variant="primary">
            Save settings
          </Button>
        </div>
      </section>

      <input type="hidden" name="id" defaultValue={record?.id} />

      <section className="grid gap-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)] md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Company name</span>
          <input
            name="company_name"
            defaultValue={record?.company_name ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Logo URL</span>
          <input
            name="logo_url"
            defaultValue={resolveAdminMediaUrl(record?.logo_url ?? null, initialLogoUrl) ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Homepage matrix image URL</span>
          <input
            name="matrix_panel_image_url"
            defaultValue={
              resolveAdminMediaUrl(record?.matrix_panel_image_url ?? null, initialMatrixPanelImageUrl) ??
              ""
            }
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Address</span>
          <input
            name="address"
            defaultValue={record?.address_en ?? record?.address_zh ?? record?.address_de ?? record?.address_pl ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Email</span>
          <input
            name="email"
            defaultValue={record?.email ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">Phone</span>
          <input
            name="phone"
            defaultValue={record?.phone ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">LinkedIn URL</span>
          <input
            name="linkedin_url"
            defaultValue={record?.linkedin_url ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#17362f]">YouTube URL</span>
          <input
            name="youtube_url"
            defaultValue={record?.youtube_url ?? ""}
            className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
          />
        </label>
      </section>

      {getSiteSettingsSections().map((section) => (
        <section
          key={section}
          className="space-y-4 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">{section}</p>
              <h2 className="mt-2 text-xl font-semibold text-[#17362f]">
                {section === "general" ? "General" : section === "seo" ? "SEO" : section === "hero" ? "Hero" : section === "homepage" ? "Homepage" : "Footer"}
              </h2>
            </div>
          </div>

          {section === "seo" || section === "hero" || section === "homepage" || section === "footer" ? (
            <div className="space-y-4">
              {(["en", "zh", "de", "pl"] as const).map((locale) => (
                <div key={`${section}-${locale}`} className="rounded-[1.25rem] border border-[#e3ece6] bg-[#fbfdfb] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#658276]">
                      {locale.toUpperCase()}
                    </h3>
                  </div>

                  {section === "seo" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[#17362f]">SEO title</span>
                        <input
                          name={`seo_title_${locale}`}
                          defaultValue={readLocaleValue(record, "seo_title", locale) ?? ""}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[#17362f]">SEO description</span>
                        <textarea
                          name={`seo_description_${locale}`}
                          defaultValue={readLocaleValue(record, "seo_description", locale) ?? ""}
                          rows={3}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                    </div>
                  ) : null}

                  {section === "hero" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[#17362f]">Hero kicker</span>
                        <input
                          name={`hero_kicker_${locale}`}
                          defaultValue={readLocaleValue(record, "hero_kicker", locale) ?? ""}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[#17362f]">Hero secondary CTA</span>
                        <input
                          name={`hero_secondary_cta_${locale}`}
                          defaultValue={readLocaleValue(record, "hero_secondary_cta", locale) ?? ""}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                    </div>
                  ) : null}

                  {section === "homepage" ? (
                    <div className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        {locale === "en" ? (
                          <label className="space-y-2 md:col-span-2">
                            <span className="text-sm font-semibold text-[#17362f]">
                              Matrix panel image URL
                            </span>
                            <input
                              name="matrix_panel_image_url"
                              defaultValue={record?.matrix_panel_image_url ?? ""}
                              className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                            />
                          </label>
                        ) : null}
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">
                            Architecture summary
                          </span>
                          <textarea
                            name={`architecture_summary_${locale}`}
                            defaultValue={readLocaleValue(record, "architecture_summary", locale) ?? ""}
                            rows={3}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">Process title</span>
                          <input
                            name={`process_title_${locale}`}
                            defaultValue={readLocaleValue(record, "process_title", locale) ?? ""}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">Process summary</span>
                          <textarea
                            name={`process_summary_${locale}`}
                            defaultValue={readLocaleValue(record, "process_summary", locale) ?? ""}
                            rows={3}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">
                            Deployment summary
                          </span>
                          <textarea
                            name={`deployment_summary_${locale}`}
                            defaultValue={readLocaleValue(record, "deployment_summary", locale) ?? ""}
                            rows={3}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">
                            Matrix panel badge
                          </span>
                          <input
                            name={`matrix_panel_badge_${locale}`}
                            defaultValue={readLocaleValue(record, "matrix_panel_badge", locale) ?? ""}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                        <label className="space-y-2">
                          <span className="text-sm font-semibold text-[#17362f]">
                            Matrix panel title
                          </span>
                          <input
                            name={`matrix_panel_title_${locale}`}
                            defaultValue={readLocaleValue(record, "matrix_panel_title", locale) ?? ""}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                        <label className="space-y-2 md:col-span-2">
                          <span className="text-sm font-semibold text-[#17362f]">
                            Matrix panel summary
                          </span>
                          <textarea
                            name={`matrix_panel_summary_${locale}`}
                            defaultValue={readLocaleValue(record, "matrix_panel_summary", locale) ?? ""}
                            rows={3}
                            className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                          />
                        </label>
                      </div>
                    </div>
                  ) : null}

                  {section === "footer" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="space-y-2 md:col-span-2">
                        <span className="text-sm font-semibold text-[#17362f]">Footer about</span>
                        <textarea
                          name={`footer_about_${locale}`}
                          defaultValue={readLocaleValue(record, "footer_about", locale) ?? ""}
                          rows={3}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[#17362f]">Contact CTA</span>
                        <input
                          name={`contact_cta_${locale}`}
                          defaultValue={readLocaleValue(record, "contact_cta", locale) ?? ""}
                          className="w-full rounded-2xl border border-[#cfded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
                        />
                      </label>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </form>
  );
}
