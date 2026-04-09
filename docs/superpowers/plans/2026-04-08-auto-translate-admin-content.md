# Automatic Admin Content Translation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let editors enter English source content in the existing admin forms, then generate the other three locales from the server without changing the public locale-routing model.

**Architecture:** Keep the current `en / zh / de / pl` column layout in Supabase and the current public frontend fallback logic. Add a small server-side translation layer that classifies fields by type, translates only the source text, preserves HTML/arrays/protected values, and writes translated values back into the existing locale columns on demand. The MVP uses an explicit admin action button per record instead of real-time frontend translation so save behavior stays predictable and manual edits remain the source of truth.

**Tech Stack:** Next.js App Router, React Server Actions, Supabase, TypeScript, Vitest, `fetch`-based calls to a translation API, existing admin forms and table schema.

---

## File Map

**Create**

- `D:\kwg_new_website\src\lib\admin\translation-rules.ts`
- `D:\kwg_new_website\src\lib\admin\translation-rules.test.ts`
- `D:\kwg_new_website\src\lib\admin\translation-provider.ts`
- `D:\kwg_new_website\src\lib\admin\translation-provider.test.ts`
- `D:\kwg_new_website\src\components\admin\auto-translate-button.tsx`
- `D:\kwg_new_website\src\components\admin\auto-translate-button.test.tsx`

**Modify**

- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\lib\admin\mutations.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- `D:\kwg_new_website\src\components\admin\case-form.tsx`
- `D:\kwg_new_website\src\components\admin\news-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`
- `D:\kwg_new_website\src\lib\i18n\content.ts`
- `D:\kwg_new_website\.env.example`
- `D:\kwg_new_website\README.md`

## Task 1: Define the translation contract for each content type

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\translation-rules.ts`
- Create: `D:\kwg_new_website\src\lib\admin\translation-rules.test.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Modify: `D:\kwg_new_website\src\lib\i18n\content.ts`

- [ ] **Step 1: Write the failing contract tests**

Cover these expectations:

- product, category, case, news, site page, CTA button, and site settings fields are split into `source_only`, `translatable`, and `protected`
- HTML content fields keep their tag structure and translate only text nodes
- JSON array fields are translated item-by-item, not stringified as raw JSON
- `slug`, URLs, IDs, publish flags, ordering values, timestamps, and images are never sent to the translation provider
- the source locale remains `en`, matching the current public fallback behavior

Example test skeleton:

```ts
import { describe, expect, it } from "vitest";
import { getTranslationRuleSet, buildTranslationRequest } from "./translation-rules";

describe("translation rules", () => {
  it("keeps HTML structure and protects non-text fields", () => {
    const rules = getTranslationRuleSet("site_page");
    const request = buildTranslationRequest("site_page", {
      title_en: "About Us",
      content_en: "<p>We build <strong>industrial</strong> systems.</p>",
      slug: "about-us",
      cover_image_url: "https://example.com/cover.jpg",
    });

    expect(rules.translatableFields).toContain("title");
    expect(rules.translatableFields).toContain("content");
    expect(request.sourceText).toContain("We build");
    expect(request.sourceText).not.toContain("about-us");
    expect(request.sourceText).not.toContain("cover.jpg");
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the translation contract does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translation-rules.test.ts
```

Expected: fail until the field classification helpers exist.

- [ ] **Step 3: Implement the minimal translation contract**

Add a per-entity field map that explicitly lists:

- which fields are edited in English only
- which fields are translated directly
- which fields must be preserved as-is

Make the helpers return a normalized translation request shape that the provider can consume without knowing about Supabase column names.

- [ ] **Step 4: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translation-rules.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/translation-rules.ts src/lib/admin/translation-rules.test.ts src/lib/admin/mutations.ts src/lib/i18n/content.ts
git commit -m "feat: define admin translation rules"
```

## Task 2: Add the translation provider and server-side write path

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\translation-provider.ts`
- Create: `D:\kwg_new_website\src\lib\admin\translation-provider.test.ts`
- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\.env.example`

- [ ] **Step 1: Write the failing provider and orchestration tests**

Cover these expectations:

- only translatable source text is sent to the provider
- the provider is called once per target locale
- failed translation leaves the English source save intact
- translated values are merged back into the existing locale columns
- HTML and arrays round-trip through the provider wrapper without losing structure

Example test skeleton:

```ts
import { describe, expect, it, vi } from "vitest";
import { translateContentRecord } from "./translation-provider";

describe("translation provider", () => {
  it("sends only source text and protected structure separately", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ translatedText: "<p>Wir bauen <strong>industrielle</strong> Systeme.</p>" }),
    });

    await translateContentRecord({
      fetchImpl: fetchMock,
      targetLocale: "de",
      sourceLocale: "en",
      contentType: "site_page",
      fields: {
        title: "About Us",
        content: "<p>We build <strong>industrial</strong> systems.</p>",
        slug: "about-us",
      },
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(JSON.stringify(fetchMock.mock.calls[0]?.[1])).not.toContain("about-us");
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the provider wrapper is missing**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translation-provider.test.ts
```

Expected: fail until the provider wrapper exists.

- [ ] **Step 3: Implement the provider wrapper and the save orchestration**

Add a small `fetch`-based adapter that is isolated behind one function. Keep provider-specific request details out of the admin actions.

Update the admin write path so it does this in order:

1. save the English source content
2. call the provider for `zh`, `de`, and `pl`
3. merge translated values into the existing record
4. revalidate affected public paths

Use environment variables for the provider key and endpoint. Do not add a new runtime dependency unless the implementation cannot be made reliable with `fetch`.

- [ ] **Step 4: Run the focused tests again**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translation-provider.test.ts src/lib/admin/translation-rules.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/translation-provider.ts src/lib/admin/translation-provider.test.ts src/app/admin/actions.ts src/lib/admin/mutations.ts src/lib/admin/queries.ts .env.example
git commit -m "feat: add server-side translation provider"
```

## Task 3: Add manual auto-translate actions to the existing admin forms

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\auto-translate-button.tsx`
- Create: `D:\kwg_new_website\src\components\admin\auto-translate-button.test.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-category-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\case-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\news-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-page-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-settings-form.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\site-cta-buttons-form.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\cases\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\news\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-content\pages\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\site-settings\page.tsx`

- [ ] **Step 1: Write the failing UI tests**

Cover these expectations:

- every multilingual edit page exposes an `Auto-translate` action
- the action is separate from normal save
- the action runs against the current English source data
- the form keeps its existing layout and field order

Example test skeleton:

```tsx
it("renders an auto-translate action without changing the form layout", () => {
  render(<AutoTranslateButton targetLocale="de" contentType="site_page" />);

  expect(screen.getByRole("button", { name: /auto-translate/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the focused UI test and confirm the button does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/components/admin/auto-translate-button.test.tsx
```

Expected: fail until the shared button exists.

- [ ] **Step 3: Implement the shared button and wire it into each form**

Add a lightweight button component that submits a dedicated server action. Keep the current form inputs and tabs intact so editors can still inspect all four locales, but make translation generation an explicit action.

For `site_settings`, attach the action to the section header so editors can regenerate one section at a time if needed.

- [ ] **Step 4: Run the focused UI test again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/auto-translate-button.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/admin/auto-translate-button.tsx src/components/admin/auto-translate-button.test.tsx src/components/admin/product-form.tsx src/components/admin/product-category-form.tsx src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/components/admin/site-page-form.tsx src/components/admin/site-settings-form.tsx src/components/admin/site-cta-buttons-form.tsx src/app/admin/products/[id]/page.tsx src/app/admin/product-categories/[id]/page.tsx src/app/admin/cases/[id]/page.tsx src/app/admin/news/[id]/page.tsx src/app/admin/site-content/pages/[id]/page.tsx src/app/admin/site-settings/page.tsx
git commit -m "feat: add admin auto-translate actions"
```

## Task 4: Update the workflow docs and validate the end-to-end path

**Files:**

- Modify: `D:\kwg_new_website\README.md`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`

- [ ] **Step 1: Write the failing documentation check**

Add a short admin workflow note that says:

- English is the source language
- save keeps the English content authoritative
- the auto-translate action fills the other locales
- translators should not expect frontend runtime API calls

- [ ] **Step 2: Run the smallest relevant validation**

Run:

```bash
pnpm.cmd vitest run src/lib/admin/translation-rules.test.ts src/lib/admin/translation-provider.test.ts src/components/admin/auto-translate-button.test.tsx
pnpm.cmd lint
pnpm.cmd typecheck
```

- [ ] **Step 3: Perform one manual browser check**

Verify this path in the browser:

- open one admin page with HTML content
- edit the English source
- click `Auto-translate`
- confirm `zh`, `de`, and `pl` are filled
- confirm HTML tags survive the translation step
- confirm the public localized page still renders after revalidation

- [ ] **Step 4: Run the build only if the targeted checks pass**

Run:

```bash
pnpm.cmd build
```

Expected: PASS without runtime translation errors.

- [ ] **Step 5: Commit any validation-driven follow-up fixes**

If validation surfaces a small bug, fix only that bug and keep the patch narrow. Do not expand scope into extra CMS refactors.

## Self-Review

**Spec coverage:** The plan covers field classification, provider integration, explicit admin translation actions, HTML/array handling, docs, and validation.

**Placeholder scan:** No `TBD`, `TODO`, or vague "handle edge cases" steps remain.

**Type consistency:** Locale names stay aligned with the current `en / zh / de / pl` structure in the repo.

**Scope check:** This is one cohesive optimization: automatic translation for existing multilingual content. It does not introduce a new public route, a new CMS, or a frontend runtime translation dependency.

**Open risk:** The provider call can still add latency when a record has many translated fields, especially `site_settings`. If validation shows this is too slow, the next step is to move the translation call into an async job without changing the admin UI contract.
