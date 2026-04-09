# Product Detail Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade product detail pages from a single text body into a paginated brochure-style content model with per-locale detail pages, while preserving existing cover image, summary, category, and fallback text behavior.

**Architecture:** Keep the `products` table as the source of identity, hero image, summary, and legacy fallback text. Add a new `product_detail_pages` table for ordered page images tied to a product and locale, then wire admin save/read flows and the frontend product detail template to render those pages in order with zoomable image viewing. Existing `content_*` fields remain as a compatibility fallback so old products do not break during migration.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Supabase SQL, Vitest, Testing Library.

---

## File Map

### Database / seed
- Modify: `supabase/schema.sql`
- Modify: `supabase/admin-schema.sql`
- Modify: `supabase/seed.sql`

### CMS types and data access
- Modify: `src/types/cms.ts`
- Modify: `src/lib/admin/mutations.ts`
- Add: `src/lib/admin/product-detail-pages.ts`
- Modify: `src/lib/admin/queries.ts`
- Modify: `src/data/cms.ts`
- Modify: `src/data/cms-mock.ts`

### Admin UI
- Modify: `src/components/admin/product-form.tsx`
- Add: `src/components/admin/product-detail-pages-field.tsx`
- Modify: `src/app/admin/actions.ts`

### Frontend detail rendering
- Modify: `src/components/detail-page.tsx`
- Add: `src/components/site/detail-image-viewer.tsx`
- Modify: `src/app/[locale]/products/[slug]/page.tsx` if the props shape changes

### Tests
- Add: `src/lib/admin/product-detail-pages.test.ts`
- Modify: `src/data/cms.test.ts`
- Add: `src/components/admin/product-detail-pages-field.test.tsx`
- Add: `src/components/detail-page.test.tsx`

---

### Task 1: Add the data model for paginated product detail pages

**Files:**
- Modify: `supabase/schema.sql`
- Modify: `supabase/admin-schema.sql`
- Modify: `src/types/cms.ts`

- [ ] **Step 1: Add the failing type and schema expectations**

Define a new `product_detail_pages` table with:

- `id uuid primary key default gen_random_uuid()`
- `product_id uuid not null references products(id) on delete cascade`
- `locale text not null`
- `sort_order int not null default 0`
- `image_url text not null`
- `title text null`
- `caption text null`
- `alt_text text null`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Add a uniqueness rule that prevents two rows from sharing the same `product_id`, `locale`, and `sort_order`.

Extend `src/types/cms.ts` with:

- `ProductDetailPageRecord`
- `ProductDetailPage`
- `ProductDetail` gaining a `detail_pages` array

- [ ] **Step 2: Verify the project no longer typechecks against the new shape**

Run:

```bash
pnpm typecheck
```

Expected: fail until the new type references are wired through the data layer and frontend.

- [ ] **Step 3: Add the minimal implementation**

Update the SQL files and types so the new table exists in both schema files and the new TypeScript types can represent locale-specific page sequences.

- [ ] **Step 4: Re-run the typecheck**

Run:

```bash
pnpm typecheck
```

Expected: pass once the remaining references are updated in later tasks.

---

### Task 2: Build the product detail page payload and query helpers

**Files:**
- Add: `src/lib/admin/product-detail-pages.ts`
- Modify: `src/lib/admin/mutations.ts`
- Modify: `src/lib/admin/queries.ts`
- Modify: `src/app/admin/actions.ts`

- [ ] **Step 1: Write the helper test first**

Create `src/lib/admin/product-detail-pages.test.ts` to cover:

- parsing repeated form keys into ordered page objects
- trimming empty strings to `null`
- preserving locale and sort order
- rejecting rows with missing image URLs

Example expectations:

```ts
expect(parseProductDetailPagesFormData(formData)).toEqual([
  {
    locale: "en",
    sort_order: 0,
    image_url: "products/en/page-1.jpg",
    title: "Overview",
    caption: "Intro page",
    alt_text: "Product overview page",
  },
]);
```

- [ ] **Step 2: Run the helper test and confirm it fails**

Run:

```bash
pnpm test -- src/lib/admin/product-detail-pages.test.ts
```

Expected: fail because the helper module does not exist yet.

- [ ] **Step 3: Implement the helper and wire the admin save flow**

Create `src/lib/admin/product-detail-pages.ts` to:

- parse `detail_pages` form payloads
- build insert/update payloads for `product_detail_pages`
- normalize ordering and locale values

Update `src/app/admin/actions.ts` so `saveProductAction` can:

- save the main `products` row as before
- upsert the related `product_detail_pages` rows
- delete removed rows for the current product when the submitted list shrinks
- revalidate affected product URLs for all locales

Update `src/lib/admin/queries.ts` so the admin edit screen can load existing pages with the product record.

- [ ] **Step 4: Re-run the helper test and the project typecheck**

Run:

```bash
pnpm test -- src/lib/admin/product-detail-pages.test.ts
pnpm typecheck
```

Expected: both pass once the helper and action wiring are in place.

---

### Task 3: Replace the product content textarea with a paginated page-list editor

**Files:**
- Add: `src/components/admin/product-detail-pages-field.tsx`
- Modify: `src/components/admin/product-form.tsx`
- Add: `src/components/admin/product-detail-pages-field.test.tsx`

- [ ] **Step 1: Write the component test first**

Create a Testing Library test that verifies:

- the editor renders existing pages in order
- adding a page creates a new set of inputs
- deleting a page removes its hidden inputs
- reordering updates the submitted order

The form should submit field names like:

- `detail_pages[0].locale`
- `detail_pages[0].image_url`
- `detail_pages[0].title`
- `detail_pages[0].caption`
- `detail_pages[0].alt_text`
- `detail_pages[0].sort_order`

- [ ] **Step 2: Run the UI test and confirm it fails**

Run:

```bash
pnpm test -- src/components/admin/product-detail-pages-field.test.tsx
```

Expected: fail because the new editor does not exist yet.

- [ ] **Step 3: Implement the client editor and integrate it**

Add `src/components/admin/product-detail-pages-field.tsx` as a client component that owns:

- local page array state
- add/remove/reorder controls
- hidden or visible inputs for each page field

Modify `src/components/admin/product-form.tsx` so:

- the current `Content` textarea becomes a secondary fallback section, not the primary authoring path
- the new page-list editor is the primary way to author product detail content
- the old `content_*` fields remain available for legacy fallback text and SEO/intro copy

The admin form should not require editors to decide semantic cuts like "overview" versus "parameters". It should only require page order.

- [ ] **Step 4: Re-run the UI test, helper test, and typecheck**

Run:

```bash
pnpm test -- src/components/admin/product-detail-pages-field.test.tsx src/lib/admin/product-detail-pages.test.ts
pnpm typecheck
```

Expected: pass.

---

### Task 4: Render product detail pages on the frontend with image zoom and fallback text

**Files:**
- Modify: `src/components/detail-page.tsx`
- Add: `src/components/site/detail-image-viewer.tsx`
- Modify: `src/data/cms.ts`
- Modify: `src/data/cms-mock.ts`
- Add: `src/components/detail-page.test.tsx`

- [ ] **Step 1: Write the rendering test first**

Create `src/components/detail-page.test.tsx` to cover:

- rendering multiple detail pages in order
- opening the image viewer for a detail page image
- falling back to legacy `content` paragraphs when `detail_pages` is empty

Example expectation:

```tsx
expect(screen.getByAltText("Product page 1")).toBeInTheDocument();
expect(screen.getByText("Legacy paragraph 1")).toBeInTheDocument();
```

- [ ] **Step 2: Run the test and confirm it fails**

Run:

```bash
pnpm test -- src/components/detail-page.test.tsx
```

Expected: fail because the new renderer and viewer do not exist yet.

- [ ] **Step 3: Implement the frontend rendering changes**

Update `src/data/cms.ts` so `getProductBySlug()` returns the product plus ordered detail pages for the requested locale.

Update `src/components/detail-page.tsx` so product pages render in this order:

1. hero cover image
2. summary/spec area
3. ordered detail pages
4. fallback `content` paragraphs only when no detail pages are available

Add `src/components/site/detail-image-viewer.tsx` as a lightweight client component that opens the full image when a page image is clicked.

Update `src/data/cms-mock.ts` so preview mode includes at least one product with several detail pages.

- [ ] **Step 4: Re-run the rendering test, admin tests, and build checks**

Run:

```bash
pnpm test -- src/components/detail-page.test.tsx src/components/admin/product-detail-pages-field.test.tsx src/lib/admin/product-detail-pages.test.ts
pnpm typecheck
pnpm build
```

Expected: all pass.

---

### Task 5: Seed sample data and verify the end-to-end path

**Files:**
- Modify: `supabase/seed.sql`
- Modify: `src/data/cms.test.ts`
- Modify: `src/lib/admin/queries.ts` if any join or loading bug appears during verification

- [ ] **Step 1: Add seed rows for at least one brochure-style product**

Add detail page rows for a sample product in `supabase/seed.sql` so local reset yields a real multi-page brochure example.

- [ ] **Step 2: Run the broader test and lint sweep**

Run:

```bash
pnpm test
pnpm lint
pnpm typecheck
pnpm build
```

Expected: no failures.

- [ ] **Step 3: Manually verify the live flow**

Check in the running app that:

- `/admin/products/:id` can add, remove, and reorder detail pages
- `/en/products/:slug` renders the new page list
- an empty `detail_pages` array still shows the legacy content paragraphs
- archived and published product behavior is unchanged

---

## Self-Review Checklist

- The database change is covered by Task 1.
- The admin write path is covered by Tasks 2 and 3.
- The admin read path is covered by Task 2.
- The frontend rendering path is covered by Task 4.
- The legacy fallback behavior is covered by Tasks 3 and 4.
- Seed and preview coverage are covered by Task 5.
- The plan avoids deleting the existing `content_*` fields, so migration risk stays bounded.
- No unrelated refactors are required.

