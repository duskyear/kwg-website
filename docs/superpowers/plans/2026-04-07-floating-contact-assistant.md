# Floating Contact Assistant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a fixed floating contact assistant that stays visible while the page scrolls and expands into five direct actions: Facebook, X, LinkedIn, Instagram, and Request a Quote.

**Architecture:** Build one self-contained site component that owns the launcher button, popover state, and action list. Mount it at the locale layout level so it is present on all public pages without touching page-level content. Keep link data local for now, with optional hrefs so the UI can show all five actions even before real social URLs exist.

**Tech Stack:** Next.js App Router, React 19, Tailwind CSS, lucide-react, existing site layout pattern, Vitest, Testing Library.

---

### Task 1: Build the floating assistant component and its interaction state

**Files:**
- Create: `src/components/site/floating-contact-assistant.tsx`
- Create: `src/components/site/floating-contact-assistant.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
render(<FloatingContactAssistant />);

expect(screen.getByRole("button", { name: "Open contact assistant" })).toBeInTheDocument();
expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

await user.click(screen.getByRole("button", { name: "Open contact assistant" }));

expect(screen.getByRole("link", { name: "Request a quote" })).toHaveAttribute(
  "href",
  "/pages/request-quote",
);
expect(screen.getByRole("img", { name: "Facebook" })).toBeInTheDocument();
expect(screen.getByRole("img", { name: "X" })).toBeInTheDocument();
expect(screen.getByRole("img", { name: "LinkedIn" })).toBeInTheDocument();
expect(screen.getByRole("img", { name: "Instagram" })).toBeInTheDocument();
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `.\\node_modules\\.bin\\vitest.cmd run src/components/site/floating-contact-assistant.test.tsx`
Expected: FAIL because the component does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
type AssistantItem = {
  label: string;
  href: string | null;
  icon: ComponentType<{ className?: string }>;
};

const items: AssistantItem[] = [
  { label: "Facebook", href: null, icon: FacebookIcon },
  { label: "X", href: null, icon: XIcon },
  { label: "LinkedIn", href: null, icon: LinkedInIcon },
  { label: "Instagram", href: null, icon: InstagramIcon },
  { label: "Request a quote", href: "/pages/request-quote", icon: QuoteIcon },
];
```

Render one fixed launcher button in the bottom-right corner. Clicking the launcher toggles a compact floating panel. When an item has a non-null `href`, render it as a link. When `href` is null, render it as a disabled, non-clickable item with an accessible label so the four social logos can still appear before their real URLs are available.

- [ ] **Step 4: Run the test to verify it passes**

Run: `.\\node_modules\\.bin\\vitest.cmd run src/components/site/floating-contact-assistant.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/floating-contact-assistant.tsx src/components/site/floating-contact-assistant.test.tsx
git commit -m "feat: add floating contact assistant component"
```

### Task 2: Mount the assistant in the public locale shell

**Files:**
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Write minimal implementation**

```tsx
import { FloatingContactAssistant } from "@/components/site/floating-contact-assistant";

// inside the locale shell wrapper, after {children}
<FloatingContactAssistant />
```

Mount it inside the locale shell wrapper so it appears on all localized public pages without changing individual pages.

- [ ] **Step 2: Run the existing component test plus a browser smoke check**

Run: `.\\node_modules\\.bin\\vitest.cmd run src/components/site/floating-contact-assistant.test.tsx`
Expected: PASS, then confirm the assistant is visible in the browser on a public page.

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/layout.tsx
git commit -m "feat: mount floating contact assistant"
```

### Task 3: Verify the final interaction in the browser

**Files:**
- None

- [ ] **Step 1: Open a public page locally**
- [ ] **Step 2: Confirm the launcher stays fixed while scrolling**
- [ ] **Step 3: Confirm the panel opens and closes cleanly**
- [ ] **Step 4: Confirm `Request a quote` navigates to `/pages/request-quote`**
- [ ] **Step 5: Confirm the four social entries render even before real social URLs are wired**

---

**Self-review checklist**

- [ ] The plan covers a fixed, always-available launcher.
- [ ] The plan covers five visible actions in the expanded menu.
- [ ] The plan keeps social actions visible before real URLs exist.
- [ ] The plan uses the locale layout as the mount point.
- [ ] The plan avoids introducing a new backend or CMS dependency.
