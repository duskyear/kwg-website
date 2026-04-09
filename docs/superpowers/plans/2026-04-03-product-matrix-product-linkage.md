# Product Matrix and Product Detail Linkage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `Product Matrix` act as the category entry layer for products, keep `Products` as the canonical product content source, and ensure every path in the CMS and public site resolves to one consistent product-detail record.

**Architecture:** Keep the current homepage layout, but turn the `Product Matrix` cards into category links that lead to localized category landing pages. Each product keeps a single `category_id` foreign key to one primary category, and every product card in the homepage, category page, and admin views points to the same canonical product detail URL. The admin product editor will select a category from the existing category table instead of accepting raw IDs, and every write path will revalidate the homepage, category page, and product detail page paths that depend on the edited record.

**Tech Stack:** Next.js App Router, React Server Components, React Server Actions, Supabase PostgREST, Supabase foreign keys, TypeScript, Vitest, existing CMS/admin components.

---

## File Map

**Create**

- `D:\kwg_new_website\src\app\[locale]\products\category\[slug]\page.tsx`
- `D:\kwg_new_website\src\components\product-category-page.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-select.test.tsx`
- `D:\kwg_new_website\src\components\admin\product-category-select.tsx`
- `D:\kwg_new_website\src\data\cms-category.test.ts`

**Modify**

- `D:\kwg_new_website\src\app\[locale]\page.tsx`
- `D:\kwg_new_website\src\app\[locale]\products\[slug]\page.tsx`
- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\page.tsx`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\components\detail-page.tsx`
- `D:\kwg_new_website\src\components\sections\home-sections.tsx`
- `D:\kwg_new_website\src\components\sections\product-grid.tsx`
- `D:\kwg_new_website\src\data\cms-mock.ts`
- `D:\kwg_new_website\src\data\cms.ts`
- `D:\kwg_new_website\src\lib\admin\queries.ts`
- `D:\kwg_new_website\src\lib\admin\mutations.ts`
- `D:\kwg_new_website\src\types\cms.ts`
- `D:\kwg_new_website\supabase\schema.sql`
- `D:\kwg_new_website\supabase\seed.sql`
- `D:\kwg_new_website\src\messages\en.json`
- `D:\kwg_new_website\src\messages\zh.json`
- `D:\kwg_new_website\src\messages\de.json`
- `D:\kwg_new_website\src\messages\pl.json`

## Task 1: Lock the category-product contract in the data model

**Files:**

- Modify: `D:\kwg_new_website\src\types\cms.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\mutations.ts`
- Modify: `D:\kwg_new_website\src\data\cms.ts`
- Modify: `D:\kwg_new_website\src\data\cms-mock.ts`
- Modify: `D:\kwg_new_website\supabase\schema.sql`
- Modify: `D:\kwg_new_website\supabase\seed.sql`
- Create: `D:\kwg_new_website\src\data\cms-category.test.ts`

- [ ] **Step 1: Write the failing contract test**

Cover these expectations:

- a product record includes a `category_id`
- visible products and categories are filtered separately
- a category landing query returns products for one category slug
- mock homepage data still maps `Product Matrix` categories and products independently

- [ ] **Step 2: Run the smallest targeted test and confirm the contract is incomplete**

Run:

```bash
pnpm.cmd vitest run src/data/cms-category.test.ts
```

Expected: fail until the category landing query and supporting helpers exist.

- [ ] **Step 3: Implement the minimal contract changes**

Add or confirm:

- `ProductRecord.category_id`
- `ProductCategoryRecord` and localized `ProductCategory`
- a category-aware public query in `src/data/cms.ts`
- a mock category landing path in `src/data/cms-mock.ts`
- a `products.category_id` foreign key index in `supabase/schema.sql`
- seed data that maps products to category slugs through the existing foreign key flow

- [ ] **Step 4: Run the targeted test again**

Run:

```bash
pnpm.cmd vitest run src/data/cms-category.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/types/cms.ts src/lib/admin/mutations.ts src/data/cms.ts src/data/cms-mock.ts src/data/cms-category.test.ts supabase/schema.sql supabase/seed.sql
git commit -m "feat: formalize product category contract"
```

## Task 2: Make the admin product editor choose a category

**Files:**

- Create: `D:\kwg_new_website\src\components\admin\product-category-select.tsx`
- Create: `D:\kwg_new_website\src\components\admin\product-category-select.test.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\lib\admin\queries.ts`
- Modify: `D:\kwg_new_website\src\app\admin\products\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`

- [ ] **Step 1: Write the failing component test**

Cover these assertions:

- the product form renders a category select instead of a raw `Category ID` field
- the selected option matches the current product’s category
- the empty state shows a clear prompt like `Select a category`

- [ ] **Step 2: Run the focused test and confirm the current form still uses raw input**

Run:

```bash
pnpm.cmd vitest run src/components/admin/product-category-select.test.tsx
```

Expected: fail until the select component exists and is wired into the product form.

- [ ] **Step 3: Implement the category selector and server parsing**

Use the existing category records to populate the select, keep `category_id` as the stored value, and make the publish path reject a publish attempt if the category is missing. Keep draft saves permissive if the current content policy allows it, but do not allow published products to escape without a valid category.

- [ ] **Step 4: Update admin product list and edit pages**

Show the category title or slug in the admin product list so editors can verify product placement quickly. Make the edit page load category options along with the product record.

- [ ] **Step 5: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/components/admin/product-category-select.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/admin/product-category-select.tsx src/components/admin/product-category-select.test.tsx src/components/admin/product-form.tsx src/app/admin/actions.ts src/lib/admin/queries.ts src/app/admin/products/page.tsx src/app/admin/products/[id]/page.tsx
git commit -m "feat: select product category in admin"
```

## Task 3: Turn Product Matrix cards into category links

**Files:**

- Modify: `D:\kwg_new_website\src\components\sections\home-sections.tsx`
- Modify: `D:\kwg_new_website\src\app\[locale]\page.tsx`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`
- Create: `D:\kwg_new_website\src\components\sections\home-sections.test.tsx` if the current tests do not already cover card links

- [ ] **Step 1: Write the failing homepage interaction test**

Cover these expectations:

- each matrix card exposes a link
- the href is the localized category landing path for that category slug
- the card remains visually identical except for clickability

- [ ] **Step 2: Run the focused test and confirm the cards are not yet linked**

Run:

```bash
pnpm.cmd vitest run src/components/sections/home-sections.test.tsx
```

Expected: fail until card links are added.

- [ ] **Step 3: Implement the clickable matrix cards**

Keep the current grid and image card layout, but wrap each card in a localized `Link` to `/{locale}/products/category/[slug]`. Preserve the existing `About Us` CTA in the panel header. Add accessible focus and hover states only; do not redesign the section.

- [ ] **Step 4: Verify the homepage still renders with the new links**

Run:

```bash
pnpm.cmd vitest run src/components/sections/home-sections.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/home-sections.tsx src/app/[locale]/page.tsx src/messages/en.json src/messages/zh.json src/messages/de.json src/messages/pl.json src/components/sections/home-sections.test.tsx
git commit -m "feat: link product matrix categories"
```

## Task 4: Add localized category landing pages

**Files:**

- Create: `D:\kwg_new_website\src\app\[locale]\products\category\[slug]\page.tsx`
- Create: `D:\kwg_new_website\src\components\product-category-page.tsx`
- Modify: `D:\kwg_new_website\src\data\cms.ts`
- Modify: `D:\kwg_new_website\src\data\cms-mock.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`

- [ ] **Step 1: Write the failing page and data tests**

Cover these expectations:

- category slug resolves to a category landing page
- the page includes title, description, and the products that belong to that category
- the page returns `notFound()` for unknown or invisible categories
- mock preview mode returns a matching category page

- [ ] **Step 2: Run the focused test and confirm the route does not exist yet**

Run:

```bash
pnpm.cmd vitest run src/data/cms-category.test.ts
```

Expected: fail until the category landing query and route are wired.

- [ ] **Step 3: Implement the category landing query and page**

Query the category by slug, then query visible products by `category_id`. Render a light landing hero plus a product grid. Keep the product cards linked to the canonical product detail route. No extra detail page content belongs here.

- [ ] **Step 4: Reuse the existing product detail route as the canonical product page**

Do not create a second product detail URL. The category page only lists products; the existing `/{locale}/products/[slug]` page remains the single detail endpoint.

- [ ] **Step 5: Run the focused test again**

Run:

```bash
pnpm.cmd vitest run src/data/cms-category.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/[locale]/products/category/[slug]/page.tsx src/components/product-category-page.tsx src/data/cms.ts src/data/cms-mock.ts src/types/cms.ts
git commit -m "feat: add product category landing pages"
```

## Task 5: Keep product detail pages canonical and add category context

**Files:**

- Modify: `D:\kwg_new_website\src\app\[locale]\products\[slug]\page.tsx`
- Modify: `D:\kwg_new_website\src\components\detail-page.tsx`
- Modify: `D:\kwg_new_website\src\data\cms.ts`

- [ ] **Step 1: Write the failing product detail test**

Cover these expectations:

- the same product slug resolves to one detail page regardless of where the user came from
- the detail page can show the product’s category label or breadcrumb
- the detail URL stays unchanged

- [ ] **Step 2: Run the product detail test and confirm the current page lacks category context**

Run:

```bash
pnpm.cmd vitest run src/data/cms.test.ts
```

Expected: fail until the category-aware mapping is added.

- [ ] **Step 3: Extend the detail mapping with category context**

Return the category title and slug with the product detail payload. Render a breadcrumb or a back-to-category button in the detail template. Keep the page content itself sourced from the same `products` table row.

- [ ] **Step 4: Verify the canonical URL behavior**

Both entry paths must still point to:

- `/{locale}/products/[slug]`

No alternate detail URL is allowed.

- [ ] **Step 5: Run the targeted test again**

Run:

```bash
pnpm.cmd vitest run src/data/cms.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/[locale]/products/[slug]/page.tsx src/components/detail-page.tsx src/data/cms.ts
git commit -m "feat: add category context to product details"
```

## Task 6: Revalidate every dependent path after admin writes

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`

- [ ] **Step 1: Write the failing revalidation test**

Cover these expectations:

- editing a product revalidates the homepage and the product detail path
- changing a product’s category also revalidates the old and new category pages
- editing a category revalidates the homepage and the affected category page

- [ ] **Step 2: Run the narrowest validation and confirm the current write flow misses at least one dependent path**

Run:

```bash
pnpm.cmd test src/app/admin/actions.ts
```

If the repo does not have a direct test seam here, use `pnpm.cmd typecheck` as the smallest confidence check for the new revalidation branches.

- [ ] **Step 3: Extend the server actions with dependency-aware invalidation**

For product writes, revalidate:

- the admin product list
- the edited admin product page
- the homepage locale page
- the canonical product detail page
- the old category page if the category changed
- the new category page if the category changed

For category writes, revalidate:

- the admin category list
- the edited admin category page
- the homepage locale page
- the category landing page
- any product detail pages that display category breadcrumbs or labels if the category slug/title changes

- [ ] **Step 4: Run the smallest confidence check again**

Run:

```bash
pnpm.cmd typecheck
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/actions.ts
git commit -m "feat: revalidate category-linked pages"
```

## Task 7: Finish the admin visibility checks and content wording

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\product-categories\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\page.tsx`
- Modify: `D:\kwg_new_website\src\messages\en.json`
- Modify: `D:\kwg_new_website\src\messages\zh.json`
- Modify: `D:\kwg_new_website\src\messages\de.json`
- Modify: `D:\kwg_new_website\src\messages\pl.json`

- [ ] **Step 1: Add the failing admin UX test or manual verification checklist**

Cover these expectations:

- product list shows category membership
- category detail page shows how many products belong to the category
- empty states and helper text explain the relationship cleanly

- [ ] **Step 2: Implement the visibility helpers**

Keep the admin UI focused on operational clarity rather than extra refactors:

- show category titles in the product list
- show product counts in the category page
- add concise helper copy where needed

- [ ] **Step 3: Run the smallest available validation**

Run:

```bash
pnpm.cmd lint
pnpm.cmd typecheck
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/admin/product-categories/[id]/page.tsx src/app/admin/products/page.tsx src/messages/en.json src/messages/zh.json src/messages/de.json src/messages/pl.json
git commit -m "feat: improve category visibility in admin"
```

## Task 8: Verify the full linked flow end to end

**Files:**

- Modify only the files already changed in Tasks 1-7 if validation reveals an issue

- [ ] **Step 1: Run repository validation**

Run:

```bash
pnpm.cmd test
pnpm.cmd lint
pnpm.cmd typecheck
pnpm.cmd build
```

Expected: PASS.

- [ ] **Step 2: Smoke test the operational flow in the browser**

Verify this exact sequence:

1. Open `/admin/product-categories` and confirm the class/category records exist.
2. Open `/admin/products/[id]` and confirm a product can be assigned to a category through the select control.
3. Save the product and confirm the homepage `Product Matrix` card still renders.
4. Click the `Product Matrix` category card and confirm it opens `/{locale}/products/category/[slug]`.
5. Click a product card on the category page and confirm it opens `/{locale}/products/[slug]`.
6. Confirm the product detail page shows the same canonical product content regardless of the entry path.
7. Change the product’s category in admin, save, and confirm both the old and new category pages update.

- [ ] **Step 3: Confirm preview mode still works**

Open the homepage and product routes with mock CMS preview enabled and confirm:

- the homepage renders
- category links exist
- category pages render
- product detail pages render

- [ ] **Step 4: Finish with a short residual-risk note**

If any route, relation, or cache path is still not covered by automated validation, call that out explicitly before handoff.

## Risks / Notes

- Existing products may already be uncategorized or still point at archived categories, so the admin editor needs a soft migration path instead of a hard failure for existing records.
- The category landing page should not land before the admin category selector; otherwise the public structure becomes visible before content owners have a practical way to maintain it.
- When a product changes categories, both the old and new category pages must be revalidated, or the homepage and category pages will drift out of sync.
- Product detail URLs must stay canonical; do not generate category-specific detail pages or duplicate content paths.
