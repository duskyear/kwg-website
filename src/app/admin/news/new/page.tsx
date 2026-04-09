import { NewsForm } from "@/components/admin/news-form";
import { saveNewsAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";

export default async function NewNewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  return <NewsForm action={saveNewsAction} initialCoverImageUrl={mediaUrl} />;
}
