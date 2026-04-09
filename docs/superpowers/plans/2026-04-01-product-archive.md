# Product Archive/Restore Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a soft-delete workflow for CMS products so editors can archive and restore products without losing database records, while keeping archived products out of the public site.

**Architecture:** Add one boolean column to `products`, a small admin status helper, and a dedicated archive/restore server-action path. Admin product views keep archived rows visible so they can be restored, while public CMS queries filter archived rows before they are mapped into homepage and detail data.

**Tech Stack:** Next.js App Router, React Server Actions, Supabase PostgREST, TypeScript, Vitest, existing admin UI components

---

## File Map

**Create**

- `D:\kwg_new_website\src\lib\admin\products.ts`
- `D:\kwg_new_website\src\lib\admin\products.test.ts`

**Modify**

- `D:\kwg_new_website\supabase\schema.sql`
- `D:\kwg_new_website\src\types\cms.ts`
- `D:\kwg_new_website\src\app\admin\actions.ts`
- `D:\kwg_new_website\src\app\admin\products\page.tsx`
- `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- `D:\kwg_new_website\src\components\admin\product-form.tsx`
- `D:\kwg_new_website\src\data\cms.ts`
- `D:\kwg_new_website\src\data\cms.test.ts`

## Task 1: Add the product archive state contract

**Files:**

- Create: `D:\kwg_new_website\src\lib\admin\products.test.ts`
- Create: `D:\kwg_new_website\src\lib\admin\products.ts`
- Modify: `D:\kwg_new_website\src\types\cms.ts`
- Modify: `D:\kwg_new_website\supabase\schema.sql`

- [ ] **Step 1: Write the failing helper test**

```ts
import { describe, expect, it } from "vitest";

import { getProductAdminStatus } from "./products";

describe("getProductAdminStatus", () => {
  it("shows archived before published state", () => {
    expect(
      getProductAdminStatus({ is_published: true, is_archived: true }),
    ).toBe("archived");
  });

  it("shows published for active published products", () => {
    expect(
      getProductAdminStatus({ is_published: true, is_archived: false }),
    ).toBe("published");
  });

  it("shows draft for active unpublished products", () => {
    expect(
      getProductAdminStatus({ is_published: false, is_archived: false }),
    ).toBe("draft");
  });
});
```

- [ ] **Step 2: Run the targeted test and confirm it fails**

Run:

```bash
pnpm.cmd test src/lib/admin/products.test.ts
```

Expected: FAIL because `getProductAdminStatus` does not exist yet.

- [ ] **Step 3: Implement the minimal product status helper and schema field**

```ts
export type ProductAdminStatus = "draft" | "published" | "archived";

export function getProductAdminStatus(input: {
  is_published: boolean;
  is_archived: boolean;
}): ProductAdminStatus {
  if (input.is_archived) {
    return "archived";
  }

  return input.is_published ? "published" : "draft";
}
```

```ts
export interface ProductRecord extends CMSListItem {
  is_archived: boolean;
  category_id: string | null;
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
  spec_label_en: string | null;
  spec_label_zh: string | null;
  spec_label_de: string | null;
  spec_label_pl: string | null;
  spec_value_en: string | null;
  spec_value_zh: string | null;
  spec_value_de: string | null;
  spec_value_pl: string | null;
}
```

```sql
alter table products
add column if not exists is_archived boolean not null default false;
```

- [ ] **Step 4: Run the targeted test again**

Run:

```bash
pnpm.cmd test src/lib/admin/products.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/products.test.ts src/lib/admin/products.ts src/types/cms.ts supabase/schema.sql
git commit -m "feat: add product archive state"
```

## Task 2: Wire archive and restore into the admin product editor

**Files:**

- Modify: `D:\kwg_new_website\src\app\admin\actions.ts`
- Modify: `D:\kwg_new_website\src\app\admin\products\[id]\page.tsx`
- Modify: `D:\kwg_new_website\src\components\admin\product-form.tsx`
- Modify: `D:\kwg_new_website\src\app\admin\products\page.tsx`

- [ ] **Step 1: Add the archive/restore action path**

```ts
async function setProductArchivedState(formData: FormData, isArchived: boolean) {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const id = readTextField(formData, "id");
  const slug = readTextField(formData, "slug");

  if (!id || !slug) {
    throw new Error("Product id and slug are required.");
  }

  const { error } = await supabase
    .from("products")
    .update({ is_archived: isArchived })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);

  for (const locale of locales) {
    revalidatePath(`/${locale}/products`);
    revalidatePath(`/${locale}/products/${slug}`);
  }

  redirect(`/admin/products/${id}`);
}

export async function archiveProductAction(formData: FormData) {
  return setProductArchivedState(formData, true);
}

export async function restoreProductAction(formData: FormData) {
  return setProductArchivedState(formData, false);
}
```

- [ ] **Step 2: Extend the product form to render the archive button**

```tsx
<Button type="submit" name="intent" value="draft" variant="ghost">
  Save draft
</Button>
<Button type="submit" name="intent" value="publish" variant="primary">
  Publish
</Button>
{product && archiveAction ? (
  <Button
    type="submit"
    formAction={archiveAction}
    variant="ghost"
  >
    {product.is_archived ? "Restore" : "Archive"}
  </Button>
) : null}
```

- [ ] **Step 3: Pass the archive/restore action from the edit page**

```tsx
return (
  <ProductForm
    action={saveProductAction}
    archiveAction={product.is_archived ? restoreProductAction : archiveProductAction}
    product={product}
  />
);
```

- [ ] **Step 4: Show archived state in the admin list**

```tsx
<StatusBadge status={getProductAdminStatus(row)} />
```

- [ ] **Step 5: Run the smallest validation that covers the new server-action wiring**

Run:

```bash
pnpm.cmd typecheck
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/admin/actions.ts src/app/admin/products src/components/admin/product-form.tsx
git commit -m "feat: add product archive actions"
```

## Task 3: Hide archived products from the public site

**Files:**

- Modify: `D:\kwg_new_website\src\data\cms.test.ts`
- Modify: `D:\kwg_new_website\src\data\cms.ts`

- [ ] **Step 1: Write the failing public-visibility test**

```ts
import { describe, expect, it } from "vitest";

import { isVisibleProductRecord } from "./cms";

describe("isVisibleProductRecord", () => {
  it("rejects archived products even when published", () => {
    expect(
      isVisibleProductRecord({
        is_published: true,
        is_archived: true,
      }),
    ).toBe(false);
  });

  it("accepts published active products", () => {
    expect(
      isVisibleProductRecord({
        is_published: true,
        is_archived: false,
      }),
    ).toBe(true);
  });
});
```

- [ ] **Step 2: Run the targeted test and confirm it fails**

Run:

```bash
pnpm.cmd test src/data/cms.test.ts
```

Expected: FAIL because `isVisibleProductRecord` does not exist yet.

- [ ] **Step 3: Implement the minimal public visibility helper and apply it**

```ts
export function isVisibleProductRecord(
  record: Pick<ProductRecord, "is_published" | "is_archived">,
) {
  return record.is_published && !record.is_archived;
}
```

```ts
const visibleProducts = products.data.filter(isVisibleProductRecord);

return {
  // ...
  products: visibleProducts.map((item) => mapProduct(item, locale)),
  // ...
};
```

```ts
if (!data || !isVisibleProductRecord(data)) {
  return null;
}

return mapProduct(data, locale);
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
git commit -m "feat: hide archived products from public site"
```

## Task 4: Verify the full product archive flow

**Files:**

- Modify as needed: `D:\kwg_new_website\src\app\admin\actions.ts`, `D:\kwg_new_website\src\components\admin\product-form.tsx`, `D:\kwg_new_website\src\data\cms.ts`, `D:\kwg_new_website\src\lib\admin\products.ts`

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

Check this exact flow:

1. Create a temporary product in `/admin/products/new`
2. Open the saved product in `/admin/products/[id]`
3. Click `Archive`
4. Confirm the product still exists in `/admin/products` with archived status
5. Confirm the product no longer appears on the public products page
6. Click `Restore`
7. Confirm the product is visible again on the public products page

Expected: The product can be archived, hidden from public views, and restored without losing its record.

- [ ] **Step 3: Apply the matching remote Supabase schema change**

Run the same `ALTER TABLE products ADD COLUMN ... is_archived ...` statement in the Supabase SQL editor if it has not already been applied to the remote database.

- [ ] **Step 4: Commit**

```bash
git add src/app/admin/actions.ts src/components/admin/product-form.tsx src/data/cms.ts src/lib/admin/products.ts supabase/schema.sql
git commit -m "feat: add product archive workflow"
```
