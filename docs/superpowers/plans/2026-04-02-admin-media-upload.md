# Admin Media Upload Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn `/admin/media` into a real Supabase-backed upload page that returns usable image URLs and can prefill the main admin image fields.

**Architecture:** Keep the media workflow narrowly focused. A small admin media helper module will own bucket/path/link generation, a dedicated server action will upload files to Supabase Storage and return a public URL, and the media page will surface the upload result plus quick links that prefill the relevant content forms. Existing product, case, news, and site settings forms will accept an optional prefilled image URL so the upload result can be carried directly into the editor flow.

**Tech Stack:** Next.js App Router server actions, Supabase Storage, React `useActionState`, TypeScript, Vitest.

---

### Task 1: Add Media Helpers and Coverage

**Files:**
- Create: `src/lib/admin/media.ts`
- Modify: `src/lib/admin/storage.ts`
- Modify: `src/lib/admin/storage.test.ts`
- Create: `src/lib/admin/media.test.ts`

- [ ] **Step 1: Write the failing tests**

```ts
import { describe, expect, it } from "vitest";
import { buildAdminMediaTargetLinks, ADMIN_MEDIA_BUCKET } from "./media";

describe("admin media helpers", () => {
  it("uses the expected storage bucket", () => {
    expect(ADMIN_MEDIA_BUCKET).toBe("admin-uploads");
  });

  it("builds prefill links for the main editor pages", () => {
    const links = buildAdminMediaTargetLinks("https://example.com/a.png");

    expect(links).toEqual([
      {
        label: "Product cover",
        href: "/admin/products/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Case cover",
        href: "/admin/cases/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "News cover",
        href: "/admin/news/new?mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Site logo",
        href: "/admin/site-settings?target=logo&mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
      {
        label: "Homepage matrix image",
        href: "/admin/site-settings?target=matrix-panel&mediaUrl=https%3A%2F%2Fexample.com%2Fa.png",
      },
    ]);
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `pnpm vitest run src/lib/admin/media.test.ts src/lib/admin/storage.test.ts`
Expected: fail because the helper module and any new link builder are not implemented yet.

- [ ] **Step 3: Write the minimal implementation**

Implement the helper module with:

```ts
export const ADMIN_MEDIA_BUCKET = "admin-uploads";

export function buildAdminMediaTargetLinks(mediaUrl: string) {
  const encoded = encodeURIComponent(mediaUrl);

  return [
    { label: "Product cover", href: `/admin/products/new?mediaUrl=${encoded}` },
    { label: "Case cover", href: `/admin/cases/new?mediaUrl=${encoded}` },
    { label: "News cover", href: `/admin/news/new?mediaUrl=${encoded}` },
    {
      label: "Site logo",
      href: `/admin/site-settings?target=logo&mediaUrl=${encoded}`,
    },
    {
      label: "Homepage matrix image",
      href: `/admin/site-settings?target=matrix-panel&mediaUrl=${encoded}`,
    },
  ];
}
```

Keep `buildAdminImagePath` as the shared path formatter.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `pnpm vitest run src/lib/admin/media.test.ts src/lib/admin/storage.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin/media.ts src/lib/admin/media.test.ts src/lib/admin/storage.ts src/lib/admin/storage.test.ts
git commit -m "test: cover admin media helpers"
```

### Task 2: Add Supabase Upload Action and Media Page UI

**Files:**
- Create: `src/app/admin/media/actions.ts`
- Modify: `src/app/admin/media/page.tsx`

- [ ] **Step 1: Write the failing tests**

```ts
import { describe, expect, it } from "vitest";
import { uploadAdminMedia } from "./actions";

describe("uploadAdminMedia", () => {
  it("uploads a file and returns a public URL", async () => {
    const calls: Array<{ path: string; contentType: string | undefined }> = [];
    const supabase = {
      storage: {
        from() {
          return {
            async upload(path: string, file: File, options: { contentType?: string }) {
              calls.push({ path, contentType: options.contentType });
              expect(file).toBeInstanceOf(File);
              return { error: null };
            },
            getPublicUrl(path: string) {
              return { data: { publicUrl: `https://example.test/${path}` } };
            },
          };
        },
      },
    };

    const file = new File(["demo"], "demo image.png", { type: "image/png" });
    const result = await uploadAdminMedia(supabase, file, "products");

    expect(result.storagePath).toMatch(/^products\/\d{4}\/.+-demo-image\.png$/);
    expect(result.publicUrl).toBe(`https://example.test/${result.storagePath}`);
    expect(calls[0]?.contentType).toBe("image/png");
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `pnpm vitest run src/app/admin/media/actions.test.ts`
Expected: fail because the upload helper and action do not exist yet.

- [ ] **Step 3: Write the minimal implementation**

Create a server action that:

```ts
"use server";

export async function uploadAdminMedia(
  supabase: { storage: { from: (bucket: string) => { upload: Function; getPublicUrl: Function } } },
  file: File,
  section: string,
) {
  const storagePath = buildAdminImagePath(section, file.name);
  const bucket = ADMIN_MEDIA_BUCKET;
  const { error } = await supabase.storage.from(bucket).upload(storagePath, file, {
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
  return { storagePath, publicUrl: data.publicUrl };
}
```

Then update the page to use a client form with `useActionState`, show:
- uploaded preview
- public URL
- copy-to-clipboard button
- quick links to the new/edit forms using `buildAdminMediaTargetLinks`

- [ ] **Step 4: Run the tests to verify they pass**

Run: `pnpm vitest run src/app/admin/media/actions.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/media/actions.ts src/app/admin/media/page.tsx
git commit -m "feat: add admin media uploads"
```

### Task 3: Accept Prefilled Media URLs in the Main Admin Forms

**Files:**
- Modify: `src/components/admin/product-form.tsx`
- Modify: `src/components/admin/case-form.tsx`
- Modify: `src/components/admin/news-form.tsx`
- Modify: `src/components/admin/site-settings-form.tsx`
- Modify: `src/app/admin/products/new/page.tsx`
- Modify: `src/app/admin/products/[id]/page.tsx`
- Modify: `src/app/admin/cases/new/page.tsx`
- Modify: `src/app/admin/cases/[id]/page.tsx`
- Modify: `src/app/admin/news/new/page.tsx`
- Modify: `src/app/admin/news/[id]/page.tsx`
- Modify: `src/app/admin/site-settings/page.tsx`
- Modify: `src/app/admin/actions.ts`

- [ ] **Step 1: Write the failing tests**

Add focused tests that prove:

```ts
expect(buildDefaults({ cover_image_url: "existing" }, "prefill")).toBe("prefill");
expect(buildSiteSettingsPayload({ matrix_panel_image_url: "prefill" })).toMatchObject({
  matrix_panel_image_url: "prefill",
});
```

Use the existing form/mutation test files so the behavior is covered at the helper layer rather than through the UI.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `pnpm vitest run src/lib/admin/forms.test.ts src/lib/admin/mutations.test.ts`
Expected: fail because the forms do not yet accept prefilled media URLs and site settings does not persist the matrix image field.

- [ ] **Step 3: Write the minimal implementation**

Make the image defaults prefer an incoming `mediaUrl` query param over the stored record value.

Add a `matrix_panel_image_url` input to the site settings editor and wire it through:
- the form defaults
- the server action parser
- `buildSiteSettingsPayload`

Update the admin page wrappers to read `searchParams.mediaUrl` and pass it into the relevant form, using `searchParams.target` to decide whether the site settings page should prefill `logo_url` or `matrix_panel_image_url`.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `pnpm vitest run src/lib/admin/forms.test.ts src/lib/admin/mutations.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/admin/product-form.tsx src/components/admin/case-form.tsx src/components/admin/news-form.tsx src/components/admin/site-settings-form.tsx src/app/admin/products/new/page.tsx src/app/admin/products/[id]/page.tsx src/app/admin/cases/new/page.tsx src/app/admin/cases/[id]/page.tsx src/app/admin/news/new/page.tsx src/app/admin/news/[id]/page.tsx src/app/admin/site-settings/page.tsx src/app/admin/actions.ts src/lib/admin/forms.test.ts src/lib/admin/mutations.test.ts
git commit -m "feat: prefill admin forms from media uploads"
```

### Task 4: Validate the End-to-End Media Flow

**Files:**
- Modify: any files needed from Tasks 1-3 only

- [ ] **Step 1: Run the targeted checks**

Run:

```bash
pnpm vitest run src/lib/admin/media.test.ts src/lib/admin/storage.test.ts src/app/admin/media/actions.test.ts src/lib/admin/forms.test.ts src/lib/admin/mutations.test.ts
pnpm lint
pnpm typecheck
```

- [ ] **Step 2: Verify the media page behavior manually if Supabase is configured**

Open `/admin/media`, upload an image, confirm:
- the page shows the uploaded public URL
- copy works
- the prefill links include the uploaded URL
- the target form pages open with the image URL prefilled

- [ ] **Step 3: Finish**

If all checks pass, prepare the final handoff with the changed files, validation run, and any residual risks.

