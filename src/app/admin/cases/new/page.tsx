import { CaseForm } from "@/components/admin/case-form";
import { saveCaseAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";

export default async function NewCasePage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  return <CaseForm action={saveCaseAction} initialCoverImageUrl={mediaUrl} />;
}
