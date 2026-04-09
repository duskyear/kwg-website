import Link from "next/link";

import { ContentListTable } from "@/components/admin/content-list-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getAdminContentStatus } from "@/lib/admin/content-status";
import { getAdminNews } from "@/lib/admin/queries";
import type { NewsRecord } from "@/types/cms";

export default async function AdminNewsPage() {
  const news = await getAdminNews();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">News</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#17362f]">News articles</h1>
        </div>
        <Button asChild variant="primary">
          <Link href="/admin/news/new">New article</Link>
        </Button>
      </div>

      <ContentListTable<NewsRecord>
        rows={news}
        emptyMessage="No news articles have been created yet."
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
            header: "Published",
            render: (row) => (
              <span className="text-[#658276]">{row.published_at ?? row.created_at ?? "-"}</span>
            ),
          },
          {
            header: "Action",
            render: (row) => (
              <Button asChild variant="ghost">
                <Link href={`/admin/news/${row.id}`}>Edit</Link>
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
}
