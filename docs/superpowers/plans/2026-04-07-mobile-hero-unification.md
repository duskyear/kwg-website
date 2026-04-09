# Mobile Hero Unification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage hero render consistently across mobile device widths while leaving the desktop/web layout unchanged.

**Architecture:** Keep the existing hero component and responsive structure, but remove mobile-only height drift caused by `sm`/`md` min-height overrides on the feature cards. Normalize the mobile card sizing to one shared handset layout, then restore the current desktop three-column presentation at `lg` and above.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS, Vitest, Playwright.

---

### Task 1: Normalize mobile feature-card heights

**Files:**
- Modify: `src/components/sections/hero-section.tsx`
- Test: `src/components/sections/hero-section.test.tsx`

- [ ] **Step 1: Write the failing test**

```ts
expect(screen.getByTestId("hero-feature-card-left")).toHaveClass("min-h-[132px]");
expect(screen.getByTestId("hero-feature-card-right")).toHaveClass("min-h-[132px]");
expect(screen.getByTestId("hero-feature-card-center")).toHaveClass("min-h-[170px]");
expect(screen.getByTestId("hero-feature-card-left")).not.toHaveClass("sm:min-h-[180px]");
expect(screen.getByTestId("hero-feature-card-right")).not.toHaveClass("sm:min-h-[220px]");
expect(screen.getByTestId("hero-feature-card-center")).not.toHaveClass("sm:min-h-[180px]");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx.cmd vitest run src/components/sections/hero-section.test.tsx`
Expected: FAIL because the current mobile classes still diverge at `sm`/`md`.

- [ ] **Step 3: Write minimal implementation**

```tsx
<article
  data-testid="hero-feature-card-left"
  className="relative order-1 min-h-[132px] overflow-hidden rounded-[2rem] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:order-1 lg:min-h-[240px]"
>

<article
  data-testid="hero-feature-card-center"
  className="relative order-3 col-span-2 -mx-1 min-h-[170px] overflow-hidden rounded-[2rem] bg-[#157c69] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:order-2 lg:col-span-1 lg:min-h-[240px]"
>

<article
  data-testid="hero-feature-card-right"
  className="relative order-2 min-h-[132px] overflow-hidden rounded-[2rem] shadow-[0_20px_44px_rgba(13,30,25,0.18)] lg:order-3 lg:min-h-[240px]"
>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx.cmd vitest run src/components/sections/hero-section.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/hero-section.tsx src/components/sections/hero-section.test.tsx
git commit -m "feat: unify mobile hero card heights"
```

### Task 2: Verify mobile consistency on representative widths

**Files:**
- Test: `src/components/sections/hero-section.test.tsx`

- [ ] **Step 1: Add width-specific assertions**

```ts
expect(screen.getByTestId("hero-feature-grid")).toHaveClass("grid-cols-2");
expect(screen.getByTestId("hero-feature-card-left")).toHaveClass("lg:order-1");
expect(screen.getByTestId("hero-feature-card-center")).toHaveClass("lg:order-2");
expect(screen.getByTestId("hero-feature-card-right")).toHaveClass("lg:order-3");
```

- [ ] **Step 2: Run the focused test**

Run: `npx.cmd vitest run src/components/sections/hero-section.test.tsx`
Expected: PASS.

- [ ] **Step 3: Confirm no desktop regression**

Run: `npx.cmd eslint src/components/sections/hero-section.tsx src/components/sections/hero-section.test.tsx`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/hero-section.test.tsx
git commit -m "test: cover unified mobile hero layout"
```

### Task 3: Manual browser sanity check

**Files:**
- None

- [ ] **Step 1: Check a narrow and a wider handset viewport**

Run Playwright against:
- `http://localhost:3000/en`
- `375x667`
- `520x938`

Expected:
- same hero card ordering
- same mobile green-card structure
- no switch to a different handset-only layout at `sm`
- desktop `lg` layout unchanged

- [ ] **Step 2: If the page still differs, adjust only mobile heights**

Use the smallest height-only correction; do not touch desktop `lg` classes.

- [ ] **Step 3: Final commit if verification is clean**

```bash
git add src/components/sections/hero-section.tsx src/components/sections/hero-section.test.tsx
git commit -m "chore: stabilize mobile hero across widths"
```

