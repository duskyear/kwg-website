# Request Quote Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a standalone `Request a Quote` detail page and route the homepage header link to it, while preserving the existing homepage header and footer layout.

**Architecture:** Reuse the existing localized `/pages/[slug]` route for the new quote page so the feature fits the current CMS-driven page system. Keep the homepage shell intact and only change the `Request a Quote` navigation target plus the page content for the new slug. The quote page will be a static form shell for now: it renders the UI and contact details, but submission wiring stays as a future follow-up.

**Tech Stack:** Next.js App Router, `next-intl`, existing CMS mock data, existing shared site header/footer components, Vitest, Testing Library.

---

### Task 1: Route the homepage `Request a Quote` link to a standalone page

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/components/site/site-header.tsx`
- Test: `src/components/site/site-header.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
expect(screen.getByRole("link", { name: "Request a Quote" })).toHaveAttribute(
  "href",
  "/pages/request-quote",
);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm.cmd vitest run src/components/site/site-header.test.tsx`
Expected: FAIL because the header still points to `#request-quote`.

- [ ] **Step 3: Write minimal implementation**

```tsx
{ href: "/pages/request-quote", label: messages.nav.requestQuote }
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm.cmd vitest run src/components/site/site-header.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/[locale]/page.tsx src/components/site/site-header.tsx src/components/site-header.test.tsx
git commit -m "feat: route request quote to detail page"
```

### Task 2: Add the request quote detail page content

**Files:**
- Modify: `src/data/cms-mock.ts`
- Modify: `src/types/cms.ts` if the mock shape needs a helper adjustment
- Test: `src/components/sections/home-sections.test.tsx` only if fallback links are intentionally updated later

- [ ] **Step 1: Write the failing test**

```tsx
expect(screen.getAllByRole("link", { name: "More" })[0]).toHaveAttribute(
  "href",
  "/pages/request-quote",
);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm.cmd vitest run src/components/sections/home-sections.test.tsx`
Expected: FAIL if the fallback CTA is kept in scope; otherwise this task is skipped.

- [ ] **Step 3: Write minimal implementation**

```ts
sitePages: [
  /* existing pages... */
  {
    id: "mock-site-page-request-quote",
    slug: "request-quote",
    title: "Request a Quote",
    summary: "Send your inquiry and our team will respond with a tailored quote.",
    content: "<h2>Send us a message</h2><p>...</p>",
    /* localized fields in the mock data source */
  },
]
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm.cmd vitest run src/components/site/site-header.test.tsx`
Expected: PASS after the route is in place.

- [ ] **Step 5: Commit**

```bash
git add src/data/cms-mock.ts
git commit -m "feat: add request quote page content"
```

### Task 3: Verify the full route in the browser

**Files:**
- None

- [ ] **Step 1: Open `/en/pages/request-quote` locally**
- [ ] **Step 2: Confirm header and footer match the existing homepage chrome**
- [ ] **Step 3: Confirm the form shell renders and the submit button is present**

---

**Self-review checklist**

- [ ] The plan covers the route change.
- [ ] The plan covers the new page content.
- [ ] The plan does not alter homepage layout beyond the one navigation target.
- [ ] The plan leaves submission integration for later.
