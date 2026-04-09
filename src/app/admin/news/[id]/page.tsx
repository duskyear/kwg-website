import { notFound } from "next/navigation";

import {
  archiveNewsAction,
  deleteArchivedNewsAction,
  restoreNewsAction,
  saveNewsAction,
} from "@/app/admin/actions";
import { NewsForm } from "@/components/admin/news-form";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import { getAdminNewsById } from "@/lib/admin/queries";

export default async function EditNewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { id } = await params;
  const record = await getAdminNewsById(id);
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  if (!record) {
    notFound();
  }

  return (
    <NewsForm
      action={saveNewsAction}
      archiveAction={archiveNewsAction}
      deleteAction={deleteArchivedNewsAction}
      record={record}
      restoreAction={restoreNewsAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
