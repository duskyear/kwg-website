import { notFound } from "next/navigation";

import {
  archiveCaseAction,
  deleteArchivedCaseAction,
  restoreCaseAction,
  saveCaseAction,
} from "@/app/admin/actions";
import { CaseForm } from "@/components/admin/case-form";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import { getAdminCaseById } from "@/lib/admin/queries";

export default async function EditCasePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { id } = await params;
  const record = await getAdminCaseById(id);
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  if (!record) {
    notFound();
  }

  return (
    <CaseForm
      action={saveCaseAction}
      archiveAction={archiveCaseAction}
      deleteAction={deleteArchivedCaseAction}
      record={record}
      restoreAction={restoreCaseAction}
      initialCoverImageUrl={mediaUrl}
    />
  );
}
