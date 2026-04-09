# CMS Admin Backend Design

**Date:** 2026-03-31

**Goal**

Build a first-version CMS admin backend inside the existing Next.js project for internal administrators and editors. The backend will manage `site_settings`, `products`, `cases`, and `news` using the existing Supabase database.

**Confirmed decisions**

- Build the admin inside the current Next.js app, not as a separate project.
- Use Supabase Auth for login.
- First version uses unified permissions for all internal users.
- First version manages:
  - `site_settings`
  - `products`
  - `cases`
  - `news`
- Editing is form-based, not rich text or block editing.
- Images support both:
  - upload to Supabase Storage
  - manual URL input
- Publishing model uses draft/published state.
- Multilingual editing uses one active language at a time (`EN`, `ZH`, `DE`, `PL`), not four-language simultaneous editing.

**Information architecture**

Admin routes:

- `/admin/login`
- `/admin`
- `/admin/site-settings`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]`
- `/admin/cases`
- `/admin/cases/new`
- `/admin/cases/[id]`
- `/admin/news`
- `/admin/news/new`
- `/admin/news/[id]`
- `/admin/media`

Navigation:

- Dashboard
- Site Settings
- Products
- Cases
- News
- Media

**Access model**

- Anonymous users cannot access `/admin/*`.
- Logged-in users must also pass an internal-user check before entering the admin.
- First version does not separate admin/editor permissions.
- Future role support must be possible without replacing the route structure.

**Data strategy**

- Reuse existing public content tables where possible.
- Keep the current `is_published` model:
  - `false` = draft
  - `true` = published
- Add only minimal supporting backend structures.
- Use a dedicated `admin_users` table to whitelist internal backend users.
- Use Supabase Storage for uploads, with URL fallback support in forms.

**Editing model**

All content editors share a common structure:

- top action bar
- public/common fields
- language tabs
- current-language field group
- metadata/preview panel

List pages share:

- search
- published/draft filter
- updated-time sorting
- row actions

`site_settings` is a single-record editor grouped into sections:

- General
- SEO
- Hero
- Homepage Sections
- Footer

**Publishing flow**

- Save draft: persist data without publishing.
- Publish: persist data and mark `is_published = true`.
- Unpublish: keep data and mark `is_published = false`.
- Frontend continues to read only published content.

**Out of scope**

- role-based permissions
- approval workflow
- audit logs
- revision history
- rollback
- scheduled publishing
- block editor
- realtime collaboration
- advanced media library taxonomy
- page builder
- bringing `banners`, `industries`, `advantages`, or `certificates` into first version

**Risks**

- `site_settings` can become unwieldy if grouped poorly.
- Repeated multilingual fields can produce heavy duplication unless form abstractions are solid.
- Storage upload conventions must be defined early.
- Slug validation and uniqueness must be enforced consistently.
- Auth and internal-user gating need a clear boundary between login success and admin access success.

**Recommended implementation order**

1. Admin auth and route skeleton
2. Shared admin UI and CMS primitives
3. Products
4. Cases
5. News
6. Site Settings
7. Validation and backend/website integration checks
