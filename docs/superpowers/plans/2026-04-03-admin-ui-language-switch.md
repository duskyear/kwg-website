# Admin UI Language Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the CMS admin UI Chinese-first by default, let each admin account switch between Chinese and English, and remember the chosen language per account without changing the public site language system.

**Architecture:** Add a small admin-only locale contract on top of the existing Supabase admin user record. The effective admin UI language should resolve in this order: saved account preference, then first-login browser language, then Chinese fallback. The admin layout should set the request locale for server-rendered admin pages, the login flow should seed a first preference when none exists, and a language switch action should persist the new locale back to `admin_users`. Public routes and public locale routing stay unchanged.

**Tech Stack:** Next.js App Router, next-intl, Supabase Auth, Supabase SQL, React Server Actions, TypeScript, Vitest.

---

## File Map

**Create**

- `D:\kwg_new_website\src\lib\admin\ui-locale.ts`
- `D:\kwg_new_website\src\lib\admin\ui-locale.test.ts`
- `D:\kwg_new_website\src\components\admin\admin-shell.test.tsx`
- `D:\kwg_new_website\src\components\admin\admin-language-switcher.tsx`
- `D:\kwg_new_website\src\components\admin\admin-language-switcher.test.tsx`

**Modify**

- `D:\kwg_new_website\supabase\admin-schema.sql`
- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\app\admin\layout.tsx`
- `D:\kwg_new_website\src\app\admin\login\page.tsx`
- `D:\kwg_new_website\src\app\admin\media\page.tsx`
- `D:\kwg_new_website\src\app\admin\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\product-categories\page.tsx`
- `D:\kwg_new_website\src\app\admin\product-categories\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-content\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-content\pages\new\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- `D:\kwg_new_website\src\components\admin\admin-shell.tsx`
- `D:\kwg_new_website\src\components\admin\admin-header.tsx`
- `D:\kwg_new_website\src\components\admin\admin-sidebar.tsx`
- `D:\kwg_new_website\src\components\admin\case-form.tsx`
- `D:\kwg_new_website\src\components\admin\content-list-table.tsx`
- `D:\kwg_new_website\src\components\admin\dashboard-cards.tsx`
- `D:\kwg_new_website\src\components\admin\editor-toolbar.tsx`
- `D:\kwg_new_website\src\components\admin\image-field.tsx`
- `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- `D:\kwg_new_website\src\components\admin\news-form.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-select.tsx`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- `D:\kwg_new_website\src\components\admin\status-badge.tsx`
- `D:\kwg_new_website\src\lib\admin\auth.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\messages\en.json`
- `D:\kwg_new_website\src\messages\zh.json`
- `D:\kwg_new_website\src\messages\de.json`
- `D:\kwg_new_website\src\messages\pl.json`
- `D:\kwg_new_website\README.md`

## Task 1: Add the admin UI locale contract and persistence column

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\ui-locale.ts`
- Create: `D:\kwg_new_website\src\lib\admin\ui-locale.test.ts`
- Modify: `D:\kwg_new_website\supabase\admin-schema.sql`
- Modify: `D:\kwg_new_website\src\lib\admin\auth.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`

- [ ] **Step 1: Write the failing locale-resolution tests**

Cover these expectations:

- `zh-CN`, `zh`, and related Chinese browser hints resolve to `zh`
- `en-US`, `en`, and related English browser hints resolve to `en`
- unsupported or empty browser hints fall back to `zh`
- an account preference always overrides the browser hint

Example test skeleton:

```ts
import { describe, expect, it } from "vitest";
import { resolveAdminUiLocale, detectAdminUiLocale } from "./ui-locale";

describe("resolveAdminUiLocale", () => {
  it("prefers the saved account locale", () => {
    expect(
      resolveAdminUiLocale({
        savedLocale: "en",
        acceptLanguage: "zh-CN,zh;q=0.9",
      }),
    ).toBe("en");
  });

  it("falls back to Chinese for unsupported browser locales", () => {
    expect(detectAdminUiLocale("fr-FR,fr;q=0.9")).toBe("zh");
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the helper does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/ui-locale.test.ts
```

Expected: fail until the helper functions and locale contract are implemented.

- [ ] **Step 3: Implement the admin locale helper and schema column**

Add:

- a two-value admin locale type: `zh` and `en`
- a default locale of `zh`
- browser-language detection from `Accept-Language`
- a resolver that prefers saved account language, then browser language, then `zh`
- a new `ui_locale` column on `admin_users` with a `zh` default
- admin query helpers that can read and update the `ui_locale` value for the current account

Use this table update shape:

```sql
alter table if exists admin_users
  add column if not exists ui_locale text not null default 'zh';
```

- [ ] **Step 4: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/ui-locale.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/ui-locale.ts src/lib/admin/ui-locale.test.ts supabase/admin-schema.sql src/lib/admin/auth.ts src/lib/admin/queries.ts
git commit -m "feat: add admin ui locale contract"
```

## Task 2: Wire the admin layout, login flow, and language switch action

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\admin-language-switcher.tsx`
- Create: `D:\kwg_new_website\src\components\admin\admin-language-switcher.test.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\layout.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\login\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`

- [ ] **Step 1: Write the failing tests for admin locale bootstrapping and switching**

Cover these expectations:

- the login page can derive its first render language from browser hints
- a first successful sign-in seeds `ui_locale` when the account has no saved preference
- a language switch action persists the new value for the current account
- the switcher exposes only the two admin UI choices: Chinese and English

Example test skeleton:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdminLanguageSwitcher } from "./admin-language-switcher";

describe("AdminLanguageSwitcher", () => {
  it("renders Chinese and English choices", () => {
    render(<AdminLanguageSwitcher currentLocale="zh" returnTo="/admin" />);

    expect(screen.getByRole("button", { name: "\u4e2d\u6587" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "English" })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the switcher does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/components/admin/admin-shell.test.tsx src/components/admin/admin-language-switcher.test.tsx src/lib/admin/ui-locale.test.ts
```

Expected: fail until the switcher and locale wiring are implemented.

- [ ] **Step 3: Implement the admin layout locale resolution and provider**

Update `src/app/admin/layout.tsx` so it:

- loads the current admin account preference from Supabase
- resolves the effective admin UI locale with the helper from Task 1
- calls `setRequestLocale(locale)` before rendering admin children
- loads the matching `next-intl` messages
- wraps the admin subtree in `NextIntlClientProvider`

This keeps server-rendered admin pages and the client-only media page on the same locale context.

- [ ] **Step 4: Implement login seeding and the language switch action**

Update `src/app/admin/login/page.tsx` and `src/app/admin/actions.ts` so they:

- use the browser hint as the initial login-page locale when there is no saved preference
- persist the locale on first sign-in if the admin account row has no `ui_locale`
- expose a dedicated action for switching the admin UI locale after login
- redirect back to the current admin page after a successful switch

Keep the login auth flow unchanged otherwise. This is a locale preference change, not an auth rewrite.

- [ ] **Step 5: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/admin-shell.test.tsx src/components/admin/admin-language-switcher.test.tsx src/lib/admin/ui-locale.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/admin/admin-language-switcher.tsx src/components/admin/admin-language-switcher.test.tsx src/app/admin/layout.tsx src/app/admin/login/page.tsx src/app/admin/actions.ts src/lib/admin/queries.ts
git commit -m "feat: wire admin locale switching"
```

## Task 3: Localize the admin shell, login page, dashboard, and media page

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\admin-shell.test.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\login\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\media\page.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\admin-shell.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\admin-header.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\admin-sidebar.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\dashboard-cards.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\content-list-table.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\status-badge.tsx`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`

- [ ] **Step 1: Write the failing admin chrome tests**

Cover these expectations:

- the sidebar renders Chinese labels when the locale is `zh`
- the login page shows Chinese copy on first render when the browser hints are Chinese
- the dashboard hero, sidebar, and header labels all come from translation data instead of hardcoded English
- the media page can read translated strings through the admin locale provider

Example test skeleton:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdminSidebar } from "./admin-sidebar";

describe("AdminSidebar", () => {
  it("renders translated navigation labels", () => {
    render(<AdminSidebar locale="zh" />);

    expect(screen.getByText("\u4eea\u8868\u76d8")).toBeInTheDocument();
    expect(screen.getByText("\u4ea7\u54c1")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the chrome is still hardcoded**

Run:

```bash
pnpm.cmd vitest run src/components/admin/admin-shell.test.tsx src/components/admin/admin-language-switcher.test.tsx
```

Expected: fail or show untranslated labels until the admin shell and shared chrome are localized.

- [ ] **Step 3: Translate the admin shell and shared chrome**

Move all top-level admin UI text into the `admin` namespace of the existing locale message files. Cover:

- sidebar section labels
- header labels
- dashboard title and summary
- empty-state copy and list-table empty copy
- status badge labels for draft, published, inactive, and archived
- media page labels and helper copy

Keep the visual layout unchanged. This task is only about language and copy, not visual redesign.

- [ ] **Step 4: Verify the client-only media page still works under the admin provider**

Because `src/app/admin/media/page.tsx` is a client component, confirm it can call `useTranslations` or receive localized strings through the admin locale context without losing upload behavior.

- [ ] **Step 5: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/admin-shell.test.tsx src/components/admin/admin-language-switcher.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/page.tsx src/app/admin/login/page.tsx src/app/admin/media/page.tsx src/components/admin/admin-shell.tsx src/components/admin/admin-header.tsx src/components/admin/admin-sidebar.tsx src/components/admin/dashboard-cards.tsx src/components/admin/content-list-table.tsx src/components/admin/status-badge.tsx src/messages/en.json src/messages/zh.json src/messages/de.json src/messages/pl.json
git commit -m "feat: localize admin shell and dashboard"
```

## Task 4: Localize the admin editor pages and forms

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\cases\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\cases\new\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\new\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\product-categories\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\product-categories\new\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\new\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-content\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-content\pages\new\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\case-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\news-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\editor-toolbar.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\image-field.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-category-select.tsx`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`

- [ ] **Step 1: Write the failing editor-copy tests**

Cover these expectations:

- the admin forms no longer hardcode English button labels like `Save draft`, `Publish`, `Archive`, and `Delete permanently`
- the multilingual field tabs and helper text are translated
- list pages and editor pages show Chinese copy when the locale is `zh`
- the content list empty states and table headers are localized

Use the narrowest test files that already exist in the repo, and add new ones only where there is no test seam.

- [ ] **Step 2: Run the focused tests and confirm the editor text is still English**

Run:

```bash
pnpm.cmd vitest run src/components/admin/product-category-form.test.tsx src/components/admin/product-category-select.test.tsx
```

Expected: fail or surface untranslated labels until the editor pages and forms are wired to the admin message namespace.

- [ ] **Step 3: Translate the editor and list surfaces**

Update each admin page and form to use the admin translation namespace for:

- action buttons
- section headings
- empty states
- helper text
- status labels
- field labels
- sidebar-adjacent page descriptions

Keep the form layout and current data flow unchanged. The only behavioral change is copy language, not editor structure.

- [ ] **Step 4: Verify the admin media shortcuts and list tables still behave correctly**

Any component that currently renders English utility text in a list, badge, or shortcut should be translated in place instead of replacing the component pattern.

- [ ] **Step 5: Run the focused tests again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/product-category-form.test.tsx src/components/admin/product-category-select.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/cases/page.tsx src/app/admin/cases/new/page.tsx src/app/admin/cases/[id]/page.tsx src/app/admin/news/page.tsx src/app/admin/news/new/page.tsx src/app/admin/news/[id]/page.tsx src/app/admin/product-categories/page.tsx src/app/admin/product-categories/new/page.tsx src/app/admin/product-categories/[id]/page.tsx src/app/admin/products/page.tsx src/app/admin/products/new/page.tsx src/app/admin/products/[id]/page.tsx src/app/admin/site-content/page.tsx src/app/admin/site-content/pages/new/page.tsx src/app/admin/site-content/pages/[id]/page.tsx src/app/admin/site-settings/page.tsx src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/components/admin/product-category-form.tsx src/components/admin/product-form.tsx src/components/admin/site-cta-buttons-form.tsx src/components/admin/site-page-form.tsx src/components/admin/site-settings-form.tsx src/components/admin/editor-toolbar.tsx src/components/admin/image-field.tsx src/components/admin/language-tabs.tsx src/components/admin/product-category-select.tsx src/messages/en.json src/messages/zh.json src/messages/de.json src/messages/pl.json
git commit -m "feat: localize admin editors"
```

## Task 5: Update the admin documentation and run end-to-end validation

**Files:**

- Modify: `D:\kwg_new_website\README.md`

- [ ] **Step 1: Write the smallest validation checks for the finished flow**

Run these checks after the localization work is in place:

```bash
pnpm.cmd vitest run src/lib/admin/ui-locale.test.ts src/components/admin/admin-language-switcher.test.tsx src/components/admin/product-category-form.test.tsx src/components/admin/product-category-select.test.tsx
pnpm.cmd lint
pnpm.cmd typecheck
```

Expected: PASS.

- [ ] **Step 2: Smoke test the admin language flow in the browser**

Verify this exact sequence:

1. Open `/admin/login` with a Chinese browser locale and confirm the page copy is Chinese.
2. Sign in with an admin account that has no saved `ui_locale`.
3. Confirm the first authenticated admin page uses the browser language fallback or Chinese default.
4. Switch the admin language to English from the new language switcher.
5. Confirm the current page reloads in English.
6. Open a different admin page and confirm the language choice is remembered.
7. Change the language back to Chinese and confirm the preference persists after refresh.

- [ ] **Step 3: Update the README admin setup notes**

Document:

- where the admin UI language preference lives
- that Chinese is the default
- that English is an account-level preference
- that the browser language is only used for the first unresolved login
- that the public `/en`, `/zh`, `/de`, and `/pl` routes are unchanged

- [ ] **Step 4: Run the full build only if the smaller checks pass**

Run:

```bash
pnpm.cmd build
```

Expected: PASS.

## Self-Review

**Spec coverage:** The plan covers the locale contract, persistence, admin layout bootstrapping, login seeding, a persisted language switcher, and translation of the admin chrome and editor surfaces. Public site routing stays untouched.

**Placeholder scan:** No `TBD`, `TODO`, or hand-wavy validation steps remain.

**Type consistency:** The plan uses a two-value admin UI locale contract: `zh` and `en`. That is separate from the public content locales `en`, `zh`, `de`, and `pl`.

**Scope check:** This is one coherent subsystem: admin UI language preference and admin copy localization. It does not add new public routes or change the public content model.

**Open risk:** The admin UI now depends on locale-aware server rendering and a client provider for the media page. If a future admin component becomes client-only, it should read from the same admin locale context rather than introducing a second language source.


