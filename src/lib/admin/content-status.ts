export type AdminContentStatus = "draft" | "published" | "archived";

export function getAdminContentStatus(input: {
  is_published: boolean;
  is_archived: boolean;
}): AdminContentStatus {
  if (input.is_archived) {
    return "archived";
  }

  return input.is_published ? "published" : "draft";
}

export function isVisibleContentRecord(input: {
  is_published: boolean;
  is_archived: boolean;
}) {
  return getAdminContentStatus(input) === "published";
}

