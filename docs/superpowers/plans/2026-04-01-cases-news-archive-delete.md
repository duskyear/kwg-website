# Cases and News Archive/Delete Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the CMS soft-delete workflow to case studies and news articles so editors can archive, restore, and permanently delete obsolete records while keeping archived content out of the public site.

**Architecture:** Reuse the product archive pattern already in place, but scope it only to `cases` and `news`. Add one `is_archived` boolean to each table, keep archived rows visible in admin, filter them from public queries, and expose archive/restore/permanent-delete server actions from the admin detail pages. Permanent delete should be restricted to already archived records so active content cannot be removed accidentally.

**Tech Stack:** Next.js App Router, React Server Actions, Supabase PostgREST, TypeScript, Vitest, existing admin UI components

---

## File Map

**Create**

- `D:\kwg_new_website\src\lib\admin\content-status.ts`
- `D:\kwg_new_website\src\lib\admin\content-status.test.ts`

**Modify**

- `D:\kwg_new_website\supabase\schema.sql`
- `D:\kwg_new_website\src\types\cms.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- `D:\kwg_new_website\src\components\admin\case-form.tsx`
- `D:\kwg_new_website\src\app\admin\news\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- `D:\kwg_new_website\src\components\admin\news-form.tsx`
- `D:\kwg_new_website\src\data\cms.ts`
- `D:\kwg_new_website\src\data\cms.test.ts`

## Task 1: Add the archived-state contract for cases and news

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\content-status.test.ts`
- Create: `D:\kwg_new_website\src\lib\admin\content-status.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`
- Modify: `D:\kwg_new_website\supabase\schema.sql`

- [ ] **Step 1: Write the failing helper test**

```ts
import { describe, expect, it } from "vitest";

import {
  getAdminContentStatus,
  type AdminContentStatus,
} from "./content-status";

describe("getAdminContentStatus", () => {
  it("shows archived before published state", () => {
    expect(
      getAdminContentStatus({ is_published: true, is_archived: true }),
    ).toBe<AdminContentStatus>("archived");
  });

  it("shows published for active published content", () => {
    expect(
      getAdminContentStatus({ is_published: true, is_archived: false }),
    ).toBe<AdminContentStatus>("published");
  });

  it("shows draft for active unpublished content", () => {
    expect(
      getAdminContentStatus({ is_published: false, is_archived: false }),
    ).toBe<AdminContentStatus>("draft");
  });
});
```

- [ ] **Step 2: Run the targeted test and confirm it fails**

Run:

```bash
pnpm.cmd test src/lib/admin/content-status.test.ts
```

Expected: FAIL because `getAdminContentStatus` does not exist yet.

- [ ] **Step 3: Implement the minimal shared admin status helper and schema field**

```ts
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
```

```ts
export interface CaseRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
}

export interface NewsRecord extends CMSListItem {
  is_archived: boolean;
  title_en: string | null;
  title_zh: string | null;
  title_de: string | null;
  title_pl: string | null;
  summary_en: string | null;
  summary_zh: string | null;
  summary_de: string | null;
  summary_pl: string | null;
  content_en: string | null;
  content_zh: string | null;
  content_de: string | null;
  content_pl: string | null;
  published_at: string | null;
}
```

```sql
alter table if exists cases
  add column if not exists is_archived boolean not null default false;

alter table if exists news
  add column if not exists is_archived boolean not null default false;
```

- [ ] **Step 4: Run the targeted test again**

Run:

```bash
pnpm.cmd test src/lib/admin/content-status.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/content-status.test.ts src/lib/admin/content-status.ts src/types/cms.ts supabase/schema.sql
git commit -m "feat: add cases and news archive state"
```

## Task 2: Wire archive, restore, and permanent delete into admin case/news editing

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\case-form.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\news-form.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\page.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`

- [ ] **Step 1: Add the archive/restore/delete server-action helpers**

```ts
async function setCaseArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Case id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("cases")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "Case slug is required.");
  }

  const { error } = await supabase.from("cases").update({ is_archived: isArchived }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/cases");
  revalidatePath(`/admin/cases/${id}`);
  for (const locale of locales) {
    revalidatePath(`/${locale}/cases`);
    revalidatePath(`/${locale}/cases/${record.slug}`);
  }
  redirect(`/admin/cases/${id}`);
}

async function deleteArchivedCase(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("Case id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("cases")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "Case record is required.");
  }

  if (!record.is_archived) {
    throw new Error("Case must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("cases").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/cases");
  for (const locale of locales) {
    revalidatePath(`/${locale}/cases`);
    revalidatePath(`/${locale}/cases/${record.slug}`);
  }
  redirect("/admin/cases");
}
```

```ts
async function setNewsArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("News id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("news")
    .select("slug")
    .eq("id", id)
    .maybeSingle<{ slug: string }>();

  if (readError || !record?.slug) {
    throw new Error(readError?.message ?? "News slug is required.");
  }

  const { error } = await supabase.from("news").update({ is_archived: isArchived }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/news");
  revalidatePath(`/admin/news/${id}`);
  for (const locale of locales) {
    revalidatePath(`/${locale}/news`);
    revalidatePath(`/${locale}/news/${record.slug}`);
  }
  redirect(`/admin/news/${id}`);
}

async function deleteArchivedNews(formData: FormData) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  if (!id) {
    throw new Error("News id is required.");
  }

  const { data: record, error: readError } = await supabase
    .from("news")
    .select("slug,is_archived")
    .eq("id", id)
    .maybeSingle<{ slug: string; is_archived: boolean }>();

  if (readError || !record) {
    throw new Error(readError?.message ?? "News record is required.");
  }

  if (!record.is_archived) {
    throw new Error("News must be archived before permanent deletion.");
  }

  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/news");
  for (const locale of locales) {
    revalidatePath(`/${locale}/news`);
    revalidatePath(`/${locale}/news/${record.slug}`);
  }
  redirect("/admin/news");
}
```

- [ ] **Step 2: Add the archive/restore/delete controls to the case editor**

```tsx
<CaseForm
  action={saveCaseAction}
  archiveAction={record.is_archived ? restoreCaseAction : archiveCaseAction}
  deleteAction={record.is_archived ? deleteArchivedCaseAction : undefined}
  record={record}
/>
```

```tsx
{record && archiveAction ? (
  <Button type="submit" formAction={archiveAction} variant="ghost">
    {record.is_archived ? "Restore" : "Archive"}
  </Button>
) : null}
{record && deleteAction && record.is_archived ? (
  <Button type="submit" formAction={deleteAction} variant="destructive">
    Delete permanently
  </Button>
) : null}
```

- [ ] **Step 3: Add the archive/restore/delete controls to the news editor**

```tsx
<NewsForm
  action={saveNewsAction}
  archiveAction={record.is_archived ? restoreNewsAction : archiveNewsAction}
  deleteAction={record.is_archived ? deleteArchivedNewsAction : undefined}
  record={record}
/>
```

```tsx
{record && archiveAction ? (
  <Button type="submit" formAction={archiveAction} variant="ghost">
    {record.is_archived ? "Restore" : "Archive"}
  </Button>
) : null}
{record && deleteAction && record.is_archived ? (
  <Button type="submit" formAction={deleteAction} variant="destructive">
    Delete permanently
  </Button>
) : null}
```

- [ ] **Step 4: Show archived status in the admin lists**

```tsx
<StatusBadge
  status={getAdminContentStatus({
    is_published: row.is_published,
    is_archived: row.is_archived,
  })}
/>
```

- [ ] **Step 5: Add the smallest validation for server-action wiring**

Run:

```bash
pnpm.cmd typecheck
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/actions.ts src/app/admin/cases src/app/admin/news src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/lib/admin/queries.ts
git commit -m "feat: add cases and news archive actions"
```

## Task 3: Hide archived cases and news from public site routes

**Files:**

- Modify: `D:\kwg_new_website\src\data\cms.ts`
- Modify: `D:\kwg_new_website\src\data\cms.test.ts`

- [ ] **Step 1: Write the failing public-visibility tests**

```ts
import { describe, expect, it } from "vitest";

import {
  isVisibleCaseRecord,
  isVisibleNewsRecord,
} from "./cms";

describe("isVisibleCaseRecord", () => {
  it("rejects archived case studies even when published", () => {
    expect(
      isVisibleCaseRecord({ is_published: true, is_archived: true }),
    ).toBe(false);
  });

  it("accepts published active case studies", () => {
    expect(
      isVisibleCaseRecord({ is_published: true, is_archived: false }),
    ).toBe(true);
  });
});

describe("isVisibleNewsRecord", () => {
  it("rejects archived news items even when published", () => {
    expect(
      isVisibleNewsRecord({ is_published: true, is_archived: true }),
    ).toBe(false);
  });

  it("accepts published active news items", () => {
    expect(
      isVisibleNewsRecord({ is_published: true, is_archived: false }),
    ).toBe(true);
  });
});
```

- [ ] **Step 2: Run the targeted test and confirm it fails**

Run:

```bash
pnpm.cmd test src/data/cms.test.ts
```

Expected: FAIL because the visibility helpers do not exist yet.

- [ ] **Step 3: Implement the minimal visibility helpers and apply them**

```ts
export function isVisibleCaseRecord(
  record: Pick<CaseRecord, "is_published" | "is_archived">,
) {
  return record.is_published && !record.is_archived;
}

export function isVisibleNewsRecord(
  record: Pick<NewsRecord, "is_published" | "is_archived">,
) {
  return record.is_published && !record.is_archived;
}
```

```ts
const visibleCases = cases.data.filter(isVisibleCaseRecord);
const visibleNews = news.data.filter(isVisibleNewsRecord);

return {
  // ...
  cases: visibleCases.map((item) => mapCase(item, locale)),
  news: visibleNews.map((item) => mapNews(item, locale)),
  // ...
};
```

```ts
if (!data || !isVisibleCaseRecord(data)) {
  return null;
}

return mapCase(data, locale);
```

```ts
if (!data || !isVisibleNewsRecord(data)) {
  return null;
}

return mapNews(data, locale);
```

- [ ] **Step 4: Run the targeted test again**

Run:

```bash
pnpm.cmd test src/data/cms.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/cms.test.ts src/data/cms.ts
git commit -m "feat: hide archived cases and news from public site"
```

## Task 4: Verify the full cases/news archive/delete flow

**Files:**

- Modify as needed: `D:\kwg_new_website\src\app\admin\actions.ts`, `D:\kwg_new_website\src\components\admin\case-form.tsx`, `D:\kwg_new_website\src\components\admin\news-form.tsx`, `D:\kwg_new_website\src\data\cms.ts`, `D:\kwg_new_website\src\lib\admin\content-status.ts`

- [ ] **Step 1: Run repository validation**

Run:

```bash
pnpm.cmd test
pnpm.cmd typecheck
pnpm.cmd lint
pnpm.cmd build
```

Expected: PASS.

- [ ] **Step 2: Run a browser smoke test**

Check this exact flow for one case record and one news record:

1. Create a temporary case/news item in `/admin/cases/new` or `/admin/news/new`
2. Open the saved record in `/admin/cases/[id]` or `/admin/news/[id]`
3. Click `Archive`
4. Confirm the record still exists in admin with archived status
5. Confirm the record no longer appears on the public case/news page
6. Click `Restore`
7. Confirm the record is visible again on the public page
8. Archive again and click `Delete permanently`
9. Confirm the record is gone from admin and from the public page

Expected: cases and news support archive/restore/permanent delete with the permanent delete guard applied only to archived records.

- [ ] **Step 3: Apply the matching remote Supabase schema changes**

Run the same `ALTER TABLE ... ADD COLUMN ... is_archived ...` statements in the Supabase SQL editor if they have not already been applied to the remote database for `cases` and `news`.

- [ ] **Step 4: Commit**

```bash
git add src/app/admin/actions.ts src/app/admin/cases src/app/admin/news src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/data/cms.ts src/lib/admin/content-status.ts supabase/schema.sql
git commit -m "feat: add cases and news archive workflow"
```

