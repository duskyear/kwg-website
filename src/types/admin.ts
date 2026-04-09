import type { ReactNode } from "react";

import type { Locale } from "@/lib/i18n/config";

export type AdminPublishAction = "draft" | "publish";

export interface AdminLocalizedValues {
  title?: string | null;
  summary?: string | null;
  content?: string | null;
}

export type AdminLocaleMap = Record<Locale, AdminLocalizedValues>;

export interface AdminContentRow {
  id: string;
  slug: string;
  title: string | null;
  status: "draft" | "published";
  updatedAt?: string | null;
}

export interface AdminTableColumn<Row> {
  header: string;
  render: (row: Row) => ReactNode;
  className?: string;
}
