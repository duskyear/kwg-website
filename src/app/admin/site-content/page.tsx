import Link from "next/link";

import { ContentListTable } from "@/components/admin/content-list-table";
import { SiteCtaButtonsForm } from "@/components/admin/site-cta-buttons-form";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getAdminContentStatus } from "@/lib/admin/content-status";
import { saveSiteCtaButtonsAction } from "@/app/admin/actions";
import { getAdminSiteCtaButtons, getAdminSitePages } from "@/lib/admin/queries";
import type { SitePageRecord } from "@/types/cms";

export default async function AdminSiteContentPage() {
  const [pages, buttons] = await Promise.all([
    getAdminSitePages(),
    getAdminSiteCtaButtons(),
  ]);

  return (
    <div className="space-y-8">
      <SiteCtaButtonsForm buttons={buttons} pages={pages} action={saveSiteCtaButtonsAction} />

      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Pages</p>
            <h2 className="mt-2 text-3xl font-semibold text-[#17362f]">Site pages</h2>
          </div>
          <Button asChild variant="primary">
            <Link href="/admin/site-content/pages/new">New page</Link>
          </Button>
        </div>

        <ContentListTable<SitePageRecord>
          rows={pages}
          emptyMessage="No site pages have been created yet."
          columns={[
            {
              header: "Title",
              render: (row) => (
                <div>
                  <p className="font-semibold text-[#17362f]">{row.title_en ?? row.slug}</p>
                  <p className="text-xs text-[#658276]">{row.slug}</p>
                </div>
              ),
            },
            {
              header: "Status",
              render: (row) => <StatusBadge status={getAdminContentStatus(row)} />,
            },
            {
              header: "Updated",
              render: (row) => (
                <span className="text-[#658276]">{row.updated_at ?? row.created_at ?? "-"}</span>
              ),
            },
            {
              header: "Action",
              render: (row) => (
                <Button asChild variant="ghost">
                  <Link href={`/admin/site-content/pages/${row.id}`}>Edit</Link>
                </Button>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
