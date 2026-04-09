# CMS Admin Backend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a first-version internal CMS admin inside the existing Next.js project for managing site settings, products, cases, and news against Supabase.

**Architecture:** Add a protected `/admin` route tree to the current App Router application, backed by Supabase Auth plus an internal-user whitelist table. Reuse shared CMS data types and create small admin-specific server actions, queries, forms, and layout primitives instead of building a second application.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Supabase Auth, Supabase PostgREST/Storage, existing project UI components, Vitest, ESLint

---

## File Map

**Create**

- `D:\kwg_new_website\src\app\admin\layout.tsx`
- `D:\kwg_new_website\src\app\admin\page.tsx`
- `D:\kwg_new_website\src\app\admin\login\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- `D:\kwg_new_website\src\app\admin\media\page.tsx`
- `D:\kwg_new_website\src\components\admin\admin-shell.tsx`
- `D:\kwg_new_website\src\components\admin\admin-sidebar.tsx`
- `D:\kwg_new_website\src\components\admin\admin-header.tsx`
- `D:\kwg_new_website\src\components\admin\dashboard-cards.tsx`
- `D:\kwg_new_website\src\components\admin\content-list-table.tsx`
- `D:\kwg_new_website\src\components\admin\editor-toolbar.tsx`
- `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- `D:\kwg_new_website\src\components\admin\image-field.tsx`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\components\admin\case-form.tsx`
- `D:\kwg_new_website\src\components\admin\news-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- `D:\kwg_new_website\src\components\admin\status-badge.tsx`
- `D:\kwg_new_website\src\lib\supabase\admin-server.ts`
- `D:\kwg_new_website\src\lib\admin\auth.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\lib\admin\mutations.ts`
- `D:\kwg_new_website\src\lib\admin\forms.ts`
- `D:\kwg_new_website\src\lib\admin\storage.ts`
- `D:\kwg_new_website\src\types\admin.ts`
- `D:\kwg_new_website\src/app/admin/actions.ts`
- `D:\kwg_new_website\src/lib/admin/auth.test.ts`
- `D:\kwg_new_website\src/lib/admin/forms.test.ts`
- `D:\kwg_new_website\supabase\admin-schema.sql`

**Modify**

- `D:\kwg_new_website\middleware.ts`
- `D:\kwg_new_website\src\lib\supabase\env.ts`
- `D:\kwg_new_website\src\types\cms.ts`
- `D:\kwg_new_website\README.md`
- `D:\kwg_new_website\.env.example`

## Task 1: Define Backend Auth Contract

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\auth.test.ts`
- Create: `D:\kwg_new_website\src\lib\admin\auth.ts`
- Create: `D:\kwg_new_website\src\lib\supabase\admin-server.ts`
- Create: `D:\kwg_new_website\supabase\admin-schema.sql`
- Modify: `D:\kwg_new_website\src\lib\supabase\env.ts`

- [ ] **Step 1: Write the failing auth contract tests**

```ts
import { describe, expect, it } from "vitest";

import { isAdminEmailAllowed } from "./auth";

describe("isAdminEmailAllowed", () => {
  it("accepts a whitelisted internal email", () => {
    expect(
      isAdminEmailAllowed("editor@kingwood.asia", [
        { email: "editor@kingwood.asia", is_active: true },
      ]),
    ).toBe(true);
  });

  it("rejects a missing whitelist entry", () => {
    expect(isAdminEmailAllowed("unknown@kingwood.asia", [])).toBe(false);
  });

  it("rejects inactive whitelist entries", () => {
    expect(
      isAdminEmailAllowed("editor@kingwood.asia", [
        { email: "editor@kingwood.asia", is_active: false },
      ]),
    ).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
pnpm.cmd test src/lib/admin/auth.test.ts
```

Expected: FAIL because `isAdminEmailAllowed` and auth helpers do not exist yet.

- [ ] **Step 3: Write minimal auth helpers and schema**

```ts
export interface AdminUserRecord {
  email: string;
  is_active: boolean;
}

export function isAdminEmailAllowed(
  email: string | null | undefined,
  users: AdminUserRecord[],
) {
  if (!email) return false;
  return users.some(
    (user) => user.is_active && user.email.toLowerCase() === email.toLowerCase(),
  );
}
```

```sql
create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  email text not null unique,
  display_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

- [ ] **Step 4: Run test to verify it passes**

Run:

```bash
pnpm.cmd test src/lib/admin/auth.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/auth.test.ts src/lib/admin/auth.ts src/lib/supabase/admin-server.ts src/lib/supabase/env.ts supabase/admin-schema.sql
git commit -m "feat: add admin auth contract"
```

## Task 2: Add Protected Admin Route Skeleton

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\layout.tsx`
- Create: `D:\kwg_new_website\src\app\admin\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\login\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\admin-shell.tsx`
- Create: `D:\kwg_new_website\src\components\admin\admin-sidebar.tsx`
- Create: `D:\kwg_new_website\src\components\admin\admin-header.tsx`
- Modify: `D:\kwg_new_website\middleware.ts`

- [ ] **Step 1: Write a failing route-level test for admin access utilities**

```ts
import { describe, expect, it } from "vitest";
import { getAdminRedirectPath } from "./auth";

describe("getAdminRedirectPath", () => {
  it("redirects anonymous users to login", () => {
    expect(getAdminRedirectPath({ hasSession: false, isAllowed: false })).toBe(
      "/admin/login",
    );
  });

  it("keeps allowed users inside admin", () => {
    expect(getAdminRedirectPath({ hasSession: true, isAllowed: true })).toBeNull();
  });
});
```

- [ ] **Step 2: Run the targeted test**

Run:

```bash
pnpm.cmd test src/lib/admin/auth.test.ts
```

Expected: FAIL because `getAdminRedirectPath` does not exist yet.

- [ ] **Step 3: Implement minimal admin route shell**

```ts
export function getAdminRedirectPath(input: {
  hasSession: boolean;
  isAllowed: boolean;
}) {
  if (!input.hasSession) return "/admin/login";
  if (!input.isAllowed) return "/";
  return null;
}
```

Create `admin-shell.tsx` with:

```tsx
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <aside>{/* sidebar */}</aside>
      <main>{children}</main>
    </div>
  );
}
```

- [ ] **Step 4: Re-run the auth test**

Run:

```bash
pnpm.cmd test src/lib/admin/auth.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin src/components/admin src/lib/admin/auth.ts middleware.ts
git commit -m "feat: add admin route skeleton"
```

## Task 3: Build Shared Form and List Primitives

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\forms.test.ts`
- Create: `D:\kwg_new_website\src\lib\admin\forms.ts`
- Create: `D:\kwg_new_website\src\components\admin\content-list-table.tsx`
- Create: `D:\kwg_new_website\src\components\admin\editor-toolbar.tsx`
- Create: `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- Create: `D:\kwg_new_website\src\components\admin\status-badge.tsx`
- Create: `D:\kwg_new_website\src\types\admin.ts`

- [ ] **Step 1: Write failing tests for multilingual field helpers**

```ts
import { describe, expect, it } from "vitest";
import { getLocalizedFieldName, toPublishState } from "./forms";

describe("admin form helpers", () => {
  it("builds localized field names", () => {
    expect(getLocalizedFieldName("title", "zh")).toBe("title_zh");
  });

  it("maps publish actions", () => {
    expect(toPublishState("publish")).toBe(true);
    expect(toPublishState("draft")).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify failure**

Run:

```bash
pnpm.cmd test src/lib/admin/forms.test.ts
```

Expected: FAIL because helpers do not exist yet.

- [ ] **Step 3: Implement minimal form helpers**

```ts
import type { Locale } from "@/lib/i18n/config";

export function getLocalizedFieldName(base: string, locale: Locale) {
  return `${base}_${locale}`;
}

export function toPublishState(action: "draft" | "publish") {
  return action === "publish";
}
```

- [ ] **Step 4: Re-run the helper tests**

Run:

```bash
pnpm.cmd test src/lib/admin/forms.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/forms.test.ts src/lib/admin/forms.ts src/components/admin/content-list-table.tsx src/components/admin/editor-toolbar.tsx src/components/admin/language-tabs.tsx src/components/admin/status-badge.tsx src/types/admin.ts
git commit -m "feat: add admin form primitives"
```

## Task 4: Add Supabase Storage Upload Support

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\image-field.tsx`
- Create: `D:\kwg_new_website\src\lib\admin\storage.ts`
- Modify: `D:\kwg_new_website\.env.example`
- Modify: `D:\kwg_new_website\README.md`

- [ ] **Step 1: Write a failing test for storage path generation**

```ts
import { describe, expect, it } from "vitest";
import { buildAdminImagePath } from "./storage";

describe("buildAdminImagePath", () => {
  it("creates stable folder paths for products", () => {
    expect(buildAdminImagePath("products", "demo.png")).toMatch(
      /^products\/\d{4}\/.+-demo\.png$/,
    );
  });
});
```

- [ ] **Step 2: Run the storage test**

Run:

```bash
pnpm.cmd test src/lib/admin/storage.test.ts
```

Expected: FAIL because storage helper file/test do not exist yet.

- [ ] **Step 3: Implement minimal storage helper**

```ts
export function buildAdminImagePath(section: string, fileName: string) {
  const year = new Date().getUTCFullYear();
  const safe = fileName.replace(/\s+/g, "-").toLowerCase();
  return `${section}/${year}/${Date.now()}-${safe}`;
}
```

- [ ] **Step 4: Re-run the storage test**

Run:

```bash
pnpm.cmd test src/lib/admin/storage.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/admin/image-field.tsx src/lib/admin/storage.ts .env.example README.md
git commit -m "feat: add admin media upload support"
```

## Task 5: Implement Products Admin End-to-End

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\products\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\products\new\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Create: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Create: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Create: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`

- [ ] **Step 1: Write failing integration-oriented tests for product mutation shaping**

```ts
import { describe, expect, it } from "vitest";
import { buildProductPayload } from "./mutations";

describe("buildProductPayload", () => {
  it("maps localized and common product fields", () => {
    expect(
      buildProductPayload({
        slug: "demo-product",
        sort_order: 1,
        is_published: true,
        localeValues: { en: { title: "Demo title" } },
      }).title_en,
    ).toBe("Demo title");
  });
});
```

- [ ] **Step 2: Run the product helper test**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: FAIL because product mutation helpers do not exist yet.

- [ ] **Step 3: Implement minimal product list/create/edit flow**

Key code shape:

```ts
export function buildProductPayload(input: ProductFormInput) {
  return {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url,
    title_en: input.localeValues.en.title ?? null,
    title_zh: input.localeValues.zh.title ?? null,
    title_de: input.localeValues.de.title ?? null,
    title_pl: input.localeValues.pl.title ?? null,
  };
}
```

Use the same pattern for summary/content/spec fields and wire pages to server actions.

- [ ] **Step 4: Verify targeted tests**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: PASS.

- [ ] **Step 5: Verify end-to-end product admin slice**

Run:

```bash
pnpm.cmd typecheck
pnpm.cmd lint
```

Expected: PASS with product admin routes included.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/products src/components/admin/product-form.tsx src/lib/admin/queries.ts src/lib/admin/mutations.ts src/app/admin/actions.ts src/types/cms.ts
git commit -m "feat: add product admin workflow"
```

## Task 6: Implement Cases Admin Using Shared Pattern

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\cases\new\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\case-form.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`

- [ ] **Step 1: Write the failing case payload test**

```ts
import { describe, expect, it } from "vitest";
import { buildCasePayload } from "./mutations";

describe("buildCasePayload", () => {
  it("maps localized case fields", () => {
    expect(
      buildCasePayload({
        slug: "factory-retrofit",
        sort_order: 2,
        is_published: false,
        localeValues: { en: { title: "Factory retrofit" } },
      }).title_en,
    ).toBe("Factory retrofit");
  });
});
```

- [ ] **Step 2: Run targeted case test**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: FAIL for the missing case helper.

- [ ] **Step 3: Implement minimal case flow**

Reuse product patterns, but only map case fields:

```ts
export function buildCasePayload(input: CaseFormInput) {
  return {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url,
    title_en: input.localeValues.en.title ?? null,
    summary_en: input.localeValues.en.summary ?? null,
    content_en: input.localeValues.en.content ?? null,
  };
}
```

- [ ] **Step 4: Re-run targeted tests**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/cases src/components/admin/case-form.tsx src/lib/admin/queries.ts src/lib/admin/mutations.ts
git commit -m "feat: add case admin workflow"
```

## Task 7: Implement News Admin Using Shared Pattern

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\news\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\news\new\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\news-form.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`

- [ ] **Step 1: Write the failing news payload test**

```ts
import { describe, expect, it } from "vitest";
import { buildNewsPayload } from "./mutations";

describe("buildNewsPayload", () => {
  it("preserves published_at values", () => {
    expect(
      buildNewsPayload({
        slug: "market-update",
        sort_order: 1,
        is_published: true,
        published_at: "2026-03-31T00:00:00.000Z",
        localeValues: { en: { title: "Market update" } },
      }).published_at,
    ).toBe("2026-03-31T00:00:00.000Z");
  });
});
```

- [ ] **Step 2: Run the news helper test**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: FAIL because the news helper is not implemented yet.

- [ ] **Step 3: Implement minimal news flow**

```ts
export function buildNewsPayload(input: NewsFormInput) {
  return {
    slug: input.slug,
    sort_order: input.sort_order,
    is_published: input.is_published,
    cover_image_url: input.cover_image_url,
    published_at: input.published_at ?? null,
    title_en: input.localeValues.en.title ?? null,
    summary_en: input.localeValues.en.summary ?? null,
    content_en: input.localeValues.en.content ?? null,
  };
}
```

- [ ] **Step 4: Re-run targeted tests**

Run:

```bash
pnpm.cmd test src/lib/admin/mutations.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/news src/components/admin/news-form.tsx src/lib/admin/queries.ts src/lib/admin/mutations.ts
git commit -m "feat: add news admin workflow"
```

## Task 8: Implement Site Settings Singleton Editor

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`

- [ ] **Step 1: Write failing helper test for singleton field grouping**

```ts
import { describe, expect, it } from "vitest";
import { getSiteSettingsSections } from "./forms";

describe("getSiteSettingsSections", () => {
  it("returns stable admin editing groups", () => {
    expect(getSiteSettingsSections()).toEqual([
      "general",
      "seo",
      "hero",
      "homepage",
      "footer",
    ]);
  });
});
```

- [ ] **Step 2: Run test to confirm failure**

Run:

```bash
pnpm.cmd test src/lib/admin/forms.test.ts
```

Expected: FAIL because section helper is missing.

- [ ] **Step 3: Implement minimal site-settings grouping and editor**

```ts
export function getSiteSettingsSections() {
  return ["general", "seo", "hero", "homepage", "footer"] as const;
}
```

Add grouped form sections for:

- company/contact
- SEO localized fields
- Hero localized fields
- Homepage localized fields
- Footer localized fields

- [ ] **Step 4: Re-run helper tests**

Run:

```bash
pnpm.cmd test src/lib/admin/forms.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/site-settings/page.tsx src/components/admin/site-settings-form.tsx src/lib/admin/forms.ts src/lib/admin/queries.ts src/lib/admin/mutations.ts src/types/cms.ts
git commit -m "feat: add site settings admin editor"
```

## Task 9: Add Dashboard and Media Pages

**Files:**

- Create: `D:\kwg_new_website\src\app\admin\page.tsx`
- Create: `D:\kwg_new_website\src\app\admin\media\page.tsx`
- Create: `D:\kwg_new_website\src\components\admin\dashboard-cards.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`

- [ ] **Step 1: Write failing test for dashboard summary mapping**

```ts
import { describe, expect, it } from "vitest";
import { buildDashboardSummary } from "./queries";

describe("buildDashboardSummary", () => {
  it("maps totals into dashboard cards", () => {
    expect(
      buildDashboardSummary({ products: 3, cases: 2, news: 4, drafts: 5 }),
    ).toHaveLength(4);
  });
});
```

- [ ] **Step 2: Run targeted test**

Run:

```bash
pnpm.cmd test src/lib/admin/queries.test.ts
```

Expected: FAIL because dashboard helper does not exist.

- [ ] **Step 3: Implement minimal dashboard mapping**

```ts
export function buildDashboardSummary(input: {
  products: number;
  cases: number;
  news: number;
  drafts: number;
}) {
  return [
    { key: "products", value: input.products },
    { key: "cases", value: input.cases },
    { key: "news", value: input.news },
    { key: "drafts", value: input.drafts },
  ];
}
```

- [ ] **Step 4: Re-run dashboard test**

Run:

```bash
pnpm.cmd test src/lib/admin/queries.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/page.tsx src/app/admin/media/page.tsx src/components/admin/dashboard-cards.tsx src/lib/admin/queries.ts
git commit -m "feat: add admin dashboard and media page"
```

## Task 10: Verify Full Admin Slice

**Files:**

- Modify as needed: admin routes, components, queries, mutations, docs
- Modify: `D:\kwg_new_website\README.md`

- [ ] **Step 1: Run focused automated validation**

Run:

```bash
pnpm.cmd test
pnpm.cmd typecheck
pnpm.cmd lint
```

Expected: PASS.

- [ ] **Step 2: Run production build**

Run:

```bash
pnpm.cmd build
```

Expected: PASS with admin routes included.

- [ ] **Step 3: Run manual admin smoke checks**

Check:

```text
1. /admin/login loads
2. anonymous /admin redirects correctly
3. allowed user can reach dashboard
4. product create/edit/publish works
5. case create/edit/publish works
6. news create/edit/publish works
7. site settings save works
8. image upload returns usable URL
9. frontend still renders published content
```

Expected: All checks pass or documented failures are fixed before completion.

- [ ] **Step 4: Update documentation**

Document:

- required auth env/config
- `admin_users` setup
- storage bucket name
- admin login flow
- content editing flow

- [ ] **Step 5: Commit**

```bash
git add README.md src/app/admin src/components/admin src/lib/admin src/lib/supabase/admin-server.ts src/types/admin.ts supabase/admin-schema.sql
git commit -m "feat: add internal cms admin backend"
```
