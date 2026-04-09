export type ProductAdminStatus = "draft" | "published" | "archived";

export function getProductAdminStatus(input: {
  is_published: boolean;
  is_archived: boolean;
}): ProductAdminStatus {
  if (input.is_archived) {
    return "archived";
  }

  return input.is_published ? "published" : "draft";
}
