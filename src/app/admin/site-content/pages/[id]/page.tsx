import { notFound } from "next/navigation";

import {
  archiveSitePageAction,
  deleteArchivedSitePageAction,
  restoreSitePageAction,
  saveSitePageAction,
} from "@/app/admin/actions";
import { SitePageForm } from "@/components/admin/site-page-form";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import { getAdminSitePageById } from "@/lib/admin/queries";

export default async function EditSitePagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { id } = await params;
  const record = await getAdminSitePageById(id);
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  if (!record) {
    notFound();
  }

  return (
    <SitePageForm
      action={saveSitePageAction}
      archiveAction={archiveSitePageAction}
      deleteAction={deleteArchivedSitePageAction}
      record={record}
      restoreAction={restoreSitePageAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
