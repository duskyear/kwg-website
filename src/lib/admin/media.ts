import { buildAdminImagePath } from "@/lib/admin/storage";

export const ADMIN_MEDIA_BUCKET = "admin-uploads";

export const ADMIN_MEDIA_UPLOAD_SECTIONS = [
  { value: "products", label: "Products" },
  { value: "cases", label: "Cases" },
  { value: "news", label: "News" },
  { value: "product-matrix", label: "Product Matrix" },
  { value: "site-settings", label: "Site settings" },
  { value: "homepage", label: "Homepage" },
] as const;

export function buildAdminMediaTargetLinks(mediaUrl: string) {
  const encoded = encodeURIComponent(mediaUrl);

  return [
    {
      label: "Product cover",
      href: `/admin/products/new?mediaUrl=${encoded}`,
    },
    {
      label: "Case cover",
      href: `/admin/cases/new?mediaUrl=${encoded}`,
    },
    {
      label: "News cover",
      href: `/admin/news/new?mediaUrl=${encoded}`,
    },
    {
      label: "Product Matrix",
      href: `/admin/product-categories/new?mediaUrl=${encoded}`,
    },
    {
      label: "Site logo",
      href: `/admin/site-settings?target=logo&mediaUrl=${encoded}`,
    },
    {
      label: "Homepage matrix image",
      href: `/admin/site-settings?target=matrix-panel&mediaUrl=${encoded}`,
    },
  ];
}

export function resolveAdminMediaUrl(
  existingValue: string | null | undefined,
  mediaUrl: string | null | undefined,
) {
  return mediaUrl ?? existingValue ?? null;
}

export function buildAdminMediaStoragePath(section: string, fileName: string) {
  return buildAdminImagePath(section, fileName);
}
