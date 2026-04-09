export type ProductCategoryAdminStatus = "draft" | "published" | "archived";

export function getProductCategoryAdminStatus(input: {
  is_published: boolean;
  is_archived: boolean;
}): ProductCategoryAdminStatus {
  if (input.is_archived) {
    return "archived";
  }

  return input.is_published ? "published" : "draft";
}
