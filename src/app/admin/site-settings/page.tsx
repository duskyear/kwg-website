import { SiteSettingsForm } from "@/components/admin/site-settings-form";
import { saveSiteSettingsAction } from "@/app/admin/actions";
import { readAdminMediaSearchParams } from "@/lib/admin/media-params";
import { getAdminSiteSettings } from "@/lib/admin/queries";

export default async function AdminSiteSettingsPage({
  searchParams,
}: {
  searchParams?: Promise<{ mediaUrl?: string; target?: string }>;
}) {
  const record = await getAdminSiteSettings();
  const { mediaUrl, target } = await readAdminMediaSearchParams(searchParams);

  return (
    <SiteSettingsForm
      action={saveSiteSettingsAction}
      record={record}
      initialLogoUrl={target === "matrix-panel" ? null : mediaUrl}
      initialMatrixPanelImageUrl={target === "matrix-panel" ? mediaUrl : null}
    />
  );
}
