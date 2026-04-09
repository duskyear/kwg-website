# Automatic Multilingual Translation Workflow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the admin CMS support single-source editing for multilingual content: editors enter one primary locale, the system automatically generates the other three locales, and the public site continues to read the existing four-locale fields without a schema rewrite.

**Architecture:** Keep the current per-locale columns in Supabase and the current public routing/fallback behavior. Add a thin translation layer in the admin stack that classifies fields into source-only, translatable, and protected values; stores translation status in a dedicated table; and calls a translation provider after each save. The MVP will run server-side in the existing admin write path so the site stays consistent without introducing a new queue system or background worker. The admin UI will shift to source-locale-first editing and show translation status plus regenerate controls for each locale.

**Tech Stack:** Next.js App Router, React Server Actions, Supabase PostgREST, Supabase SQL migrations, TypeScript, Vitest, DeepL REST API via `fetch`, existing admin form components.

---

## File Map

**Create**

- `D:\kwg_new_website\src\lib\admin\translations.ts`
- `D:\kwg_new_website\src\lib\admin\translations.test.ts`
- `D:\kwg_new_website\src\lib\admin\deepl.ts`
- `D:\kwg_new_website\src\lib\admin\deepl.test.ts`
- `D:\kwg_new_website\src\components\admin\translation-status-badge.tsx`
- `D:\kwg_new_website\src\components\admin\source-locale-editor.tsx`
- `D:\kwg_new_website\src\components\admin\source-locale-editor.test.tsx`

**Modify**

- `D:\kwg_new_website\supabase\schema.sql`
- `D:\kwg_new_website\src\types\cms.ts`
- `D:\kwg_new_website\src\lib\i18n\config.ts`
- `D:\kwg_new_website\src\lib\admin\forms.ts`
- `D:\kwg_new_website\src\lib\admin\mutations.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- `D:\kwg_new_website\src\components\admin\case-form.tsx`
- `D:\kwg_new_website\src\components\admin\news-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`
- `D:\kwg_new_website\src\messages\en.json`
- `D:\kwg_new_website\src\messages\zh.json`
- `D:\kwg_new_website\src\messages\de.json`
- `D:\kwg_new_website\src\messages\pl.json`
- `D:\kwg_new_website\.env.example`
- `D:\kwg_new_website\README.md`

## Task 1: Lock the translation contract and job state in the data model

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\translations.ts`
- Create: `D:\kwg_new_website\src\lib\admin\translations.test.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`
- Modify: `D:\kwg_new_website\supabase\schema.sql`

- [ ] **Step 1: Write the failing contract tests**

Cover these expectations:

- only the source locale is treated as editable input
- product, category, case, news, page, CTA, and site-settings fields are classified correctly into `translatable` vs `protected`
- a translation job record stores `entity_type`, `entity_id`, `source_locale`, `target_locale`, `source_hash`, `status`, `provider`, and `error_message`
- protected values like `slug`, URLs, timestamps, IDs, and numeric ordering fields are copied or skipped instead of translated

Example test skeleton:

```ts
import { describe, expect, it } from "vitest";
import {
  getTranslationPlanForEntity,
  computeSourceHash,
  normalizeTranslationJobRow,
} from "./translations";

describe("translation plan", () => {
  it("marks only text fields as translatable", () => {
    const plan = getTranslationPlanForEntity("product");

    expect(plan.sourceLocale).toBe("en");
    expect(plan.translatableFields).toEqual(["title", "summary", "content", "spec_label", "spec_value"]);
    expect(plan.protectedFields).toContain("slug");
    expect(plan.protectedFields).toContain("sort_order");
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the translation contract is missing**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translations.test.ts
```

Expected: fail until the translation plan helpers and job row shape exist.

- [ ] **Step 3: Implement the minimal translation contract**

Add:

- a shared source locale constant that matches the current default content locale
- a per-entity field map for products, product categories, cases, news, site pages, CTA buttons, and site settings
- a `content_translation_states` table in Supabase with a unique row per `(entity_type, entity_id, target_locale)`
- helper types in `src/types/cms.ts` for reading translation state in admin pages

Use this table shape:

```sql
create table if not exists content_translation_states (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  source_locale text not null,
  target_locale text not null,
  source_hash text not null,
  status text not null,
  provider text not null,
  error_message text,
  last_translated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (entity_type, entity_id, target_locale)
);
```

- [ ] **Step 4: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translations.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/translations.ts src/lib/admin/translations.test.ts src/types/cms.ts supabase/schema.sql
git commit -m "feat: define translation job contract"
```

## Task 2: Implement the translation provider and save-path orchestration

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\deepl.ts`
- Create: `D:\kwg_new_website\src\lib\admin\deepl.test.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\translations.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\.env.example`

- [ ] **Step 1: Write the failing provider and orchestration tests**

Cover these expectations:

- the provider sends only translatable text to DeepL
- protected phrases are preserved
- the provider sends the correct target locale code for `zh`, `de`, and `pl`
- the save action writes the source locale first, then updates target locales, then upserts translation state rows
- if translation fails, the source record still saves and the translation state row is marked failed

Example test skeleton:

```ts
it("keeps slug and URLs out of translation payloads", async () => {
  const payload = buildTranslationPayload("product", {
    title: "Wastewater Treatment Equipment",
    summary: "Equipment and modules for wastewater treatment projects.",
    slug: "industrial-equipment",
    cover_image_url: "https://example.com/image.jpg",
  });

  expect(payload.text).toContain("Wastewater Treatment Equipment");
  expect(payload.text).not.toContain("industrial-equipment");
  expect(payload.text).not.toContain("https://example.com/image.jpg");
});
```

- [ ] **Step 2: Run the focused test and confirm the provider does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/deepl.test.ts
```

Expected: fail until the provider wrapper exists.

- [ ] **Step 3: Implement the provider wrapper and save orchestration**

Add a `DeepLClient` wrapper that uses `fetch` directly so the plan does not introduce a new runtime dependency. Keep provider-specific details isolated behind a small interface:

```ts
export interface TranslationProvider {
  translateText(input: {
    sourceLocale: "en";
    targetLocale: "zh" | "de" | "pl";
    text: string;
    glossaryId?: string;
  }): Promise<string>;
}
```

Then update the admin save flow:

- persist the source locale fields first
- compute a source hash from the source locale fields that drive translation
- call the provider for each target locale
- merge translated values back into the existing locale columns
- upsert the translation state row for each target locale
- revalidate the public paths that depend on the edited record

Keep the translation call synchronous in the MVP server action so the content remains consistent at the point of save. Do not add a queue unless the implementation proves too slow in validation.

- [ ] **Step 4: Run the focused tests again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/deepl.test.ts src/lib/admin/translations.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/deepl.ts src/lib/admin/deepl.test.ts src/lib/admin/translations.ts src/lib/admin/mutations.ts src/app/admin/actions.ts src/lib/admin/queries.ts .env.example
git commit -m "feat: add automatic translation orchestration"
```

## Task 3: Rebuild the admin editors around source-locale-first editing

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\translation-status-badge.tsx`
- Create: `D:\kwg_new_website\src\components\admin\source-locale-editor.tsx`
- Create: `D:\kwg_new_website\src\components\admin\source-locale-editor.test.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\language-tabs.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\case-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\news-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`

- [ ] **Step 1: Write the failing editor tests**

Cover these expectations:

- the source locale is editable
- the other three locales render as generated previews, not hand-edited inputs
- each locale shows a status badge such as `Synced`, `Generating`, or `Failed`
- the editor exposes a `Regenerate` action for one locale or all target locales

Example test skeleton:

```tsx
it("renders one editable source locale and three read-only translated locales", () => {
  render(
    <SourceLocaleEditor
      sourceLocale="en"
      locales={["en", "zh", "de", "pl"]}
      fields={[{ name: "title", label: "Title", as: "input" }]}
      values={{
        en: { title: "Wastewater Treatment Equipment" },
        zh: { title: "污水处理设备" },
        de: { title: "Abwasserbehandlungsanlagen" },
        pl: { title: "Urządzenia do oczyszczania ścieków" },
      }}
    />,
  );

  expect(screen.getByLabelText("Title")).toBeEnabled();
  expect(screen.getByText("ZH")).toBeInTheDocument();
  expect(screen.getByText("Synced")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the focused editor test and confirm the current UI is still fully manual**

Run:

```bash
pnpm.cmd vitest run src/components/admin/source-locale-editor.test.tsx
```

Expected: fail until the shared editor exists.

- [ ] **Step 3: Implement the shared source-locale editor and badge**

Build one reusable editor component that accepts:

- a record
- a source locale
- a locale status map
- a field descriptor list
- a regenerate callback

Use it to replace the repeated four-language blocks in the content forms. Keep the card layout and visual tone stable; do not redesign the admin shell. The only behavior change is that editors type into the source locale, while the other locales are generated previews.

- [ ] **Step 4: Wire the shared editor into every multilingual admin form**

Update:

- product form
- product category form
- case form
- news form
- site page form
- site settings form
- CTA buttons form

For site settings, keep the existing sections, but split them into:

- a source-locale editable column
- three generated-locale preview columns
- one regenerate control per section or per locale group

- [ ] **Step 5: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/source-locale-editor.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/admin/translation-status-badge.tsx src/components/admin/source-locale-editor.tsx src/components/admin/source-locale-editor.test.tsx src/components/admin/language-tabs.tsx src/components/admin/product-form.tsx src/components/admin/product-category-form.tsx src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/components/admin/site-page-form.tsx src/components/admin/site-settings-form.tsx src/components/admin/site-cta-buttons-form.tsx
git commit -m "feat: make admin forms source-locale-first"
```

## Task 4: Surface translation status in admin pages and update workflow docs

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`
- Modify: `D:\kwg_new_website\README.md`

- [ ] **Step 1: Write the failing page-level test or integration check**

Cover these expectations:

- an admin edit page can load translation state for the current entity
- the editor sees which locales are synced or stale
- the regenerate action is available from the page that owns the record

Use a focused test against the translation-state helper if the route files are too thin for direct unit coverage.

- [ ] **Step 2: Run the focused check and confirm translation state is not yet visible**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translations.test.ts src/components/admin/source-locale-editor.test.tsx
```

Expected: fail until translation state is threaded through the page loaders.

- [ ] **Step 3: Thread translation state through the admin page loaders**

Fetch the translation state alongside each record and pass it into the shared editor. Use that state to render:

- `Synced` when the record hash matches the latest successful translation state
- `Generating` while a translation request is in flight
- `Failed` with a retry action when the provider call fails

Update the localized admin labels so the new workflow is clear to editors. Add a short workflow note to the README explaining:

- edit English only
- save triggers auto-translation
- translation failures do not block the source save
- use regenerate when a target locale needs to be refreshed

- [ ] **Step 4: Run the focused check again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translations.test.ts src/components/admin/source-locale-editor.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/products/[id]/page.tsx src/app/admin/product-categories/[id]/page.tsx src/app/admin/cases/[id]/page.tsx src/app/admin/news/[id]/page.tsx src/app/admin/site-content/pages/[id]/page.tsx src/app/admin/site-settings/page.tsx src/lib/admin/queries.ts src/messages/en.json src/messages/zh.json src/messages/de.json src/messages/pl.json README.md
git commit -m "feat: expose translation status in admin"
```

## Task 5: Validate the workflow end to end

**Files:**

- Modify: any files touched above only if validation exposes a defect

- [ ] **Step 1: Run the smallest relevant validation set**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translations.test.ts src/lib/admin/deepl.test.ts src/components/admin/source-locale-editor.test.tsx
pnpm.cmd lint
pnpm.cmd typecheck
```

- [ ] **Step 2: Run a targeted manual workflow check**

Verify this path in the browser:

- open one admin product edit page
- edit only the English fields
- save
- confirm `zh`, `de`, and `pl` receive generated values
- confirm the public localized pages still render in all four locales

- [ ] **Step 3: Run the full build only if the targeted checks pass**

Run:

```bash
pnpm.cmd build
```

Expected: PASS without translation-related runtime errors.

- [ ] **Step 4: Commit the final validation-only fixes**

If validation forces any tiny follow-up fix, keep it local and commit only the validation-driven change. Do not expand scope.

## Self-Review

**Spec coverage:** The plan covers the source-locale-only editing workflow, the translation provider, the translation state table, the admin UI rewrite, and the documentation/env updates.

**Placeholder scan:** No `TBD`, `TODO`, or vague validation steps remain.

**Type consistency:** Locale names stay aligned with the existing `en / zh / de / pl` set, and the new translation state uses the same entity naming conventions already used in `src/types/cms.ts`.

**Scope check:** This is one cohesive subsystem: multilingual authoring workflow. It does not introduce a new public API or a new frontend route. The only schema change is the translation-state table.

**Open risk:** Running translation synchronously in the save action is the smallest reliable MVP, but it can increase save latency. If validation shows the request is too slow, the next step is to move the same provider call behind a queue or worker without changing the admin UI contract.
