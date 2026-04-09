import Link from "next/link";

import { ContentListTable } from "@/components/admin/content-list-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getAdminContentStatus } from "@/lib/admin/content-status";
import { getAdminCases } from "@/lib/admin/queries";
import type { CaseRecord } from "@/types/cms";

export default async function AdminCasesPage() {
  const cases = await getAdminCases();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Cases</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#17362f]">Case studies</h1>
        </div>
        <Button asChild variant="primary">
          <Link href="/admin/cases/new">New case</Link>
        </Button>
      </div>

      <ContentListTable<CaseRecord>
        rows={cases}
        emptyMessage="No cases have been created yet."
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
            header: "Action",
            render: (row) => (
              <Button asChild variant="ghost">
                <Link href={`/admin/cases/${row.id}`}>Edit</Link>
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
}
