import { SitePageForm } from "@/components/admin/site-page-form";
import { saveSitePageAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";

export default async function NewSitePagePage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string }>;
}) {
  const { mediaUrl } = await readAdminMediaSearchParams(searchParams);

  return <SitePageForm action={saveSitePageAction} initialCoverImageUrl={mediaUrl} />;
}
