# KWG Demo Website

Production-grade multilingual company website built with `Next.js App Router`, `Tailwind CSS`, `shadcn/ui` patterns, `next-intl`, `framer-motion`, `lucide-react`, and `Supabase`.

## Stack

- Next.js 16 + React 19
- Tailwind CSS 4
- next-intl for `/en`, `/zh`, `/de`, `/pl`
- Supabase as CMS and image/data backend
- Netlify deployment via `@netlify/plugin-nextjs`
- Vitest for utility coverage

## Project Structure

```text
.
├── AGENTS.md
├── components.json
├── demo.jpg
├── harness/
├── middleware.ts
├── netlify.toml
├── next.config.ts
├── package.json
├── public/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── cases/[slug]/page.tsx
│   │   │   ├── news/[slug]/page.tsx
│   │   │   ├── products/[slug]/page.tsx
│   │   │   ├── error.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── detail-page.tsx
│   │   ├── reveal.tsx
│   │   ├── sections/
│   │   ├── site/
│   │   └── ui/
│   ├── data/cms.ts
│   ├── i18n/
│   ├── lib/
│   ├── messages/
│   └── types/cms.ts
├── supabase/
│   ├── schema.sql
│   └── seed.sql
├── vitest.config.ts
└── vitest.setup.ts
```

## Environment

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Supabase Setup

1. Create a new Supabase project.
2. Open the SQL editor and run [`supabase/schema.sql`](./supabase/schema.sql).
3. Run [`supabase/seed.sql`](./supabase/seed.sql).
4. Put your project URL, publishable key, and service role key into `.env.local`.
5. Create a public Supabase Storage bucket named `admin-uploads` for admin uploads, or let the media upload flow create it on first use if the service role has bucket permissions.

## Development

```bash
pnpm install
pnpm dev
```

Open:

- `http://localhost:3000/en`
- `http://localhost:3000/zh`
- `http://localhost:3000/de`
- `http://localhost:3000/pl`

## Validation

```bash
pnpm test
pnpm lint
pnpm typecheck
pnpm build
```

## CMS Model

Required tables included in the schema:

- `banners`
- `products`
- `product_categories`
- `certificates`
- `industries`
- `advantages`
- `cases`
- `news`
- `site_settings`

All business content uses locale-specific columns like:

- `title_en`
- `title_zh`
- `title_de`
- `title_pl`

The frontend resolves requested locale first and falls back to English when the requested value is empty.

## Admin CMS

The internal CMS lives under `/admin` and uses Supabase Auth plus the `admin_users` whitelist table.

Setup notes:

- Add `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` and your Netlify environment.
- Optionally set `ADMIN_BOOTSTRAP_EMAIL` for the initial admin account while the whitelist table is being seeded.
- Run [`supabase/admin-schema.sql`](./supabase/admin-schema.sql) to create `admin_users`.
- Create a public Supabase Storage bucket named `admin-uploads` before using the media page, or rely on the first upload to auto-create it if the service role can create buckets.
- Add internal editor emails to `admin_users` and keep `is_active` set to `true`.

Editing flow:

- Sign in from `/admin/login`.
- Open the relevant section from the admin sidebar.
- Edit draft/published content and save through the page-specific form.
- Media uploads now push to Supabase Storage, return a public URL, and can prefill the main image fields in the editor forms.

## Netlify Deployment

1. Push this repo to GitHub.
2. Create a new Netlify site from that GitHub repository.
3. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Netlify will read [`netlify.toml`](./netlify.toml) and build the Next.js app.
5. After deploy, verify localized routes and Supabase-backed content in production.

## GitHub Flow

Suggested workflow:

1. Create a GitHub repository from this project.
2. Commit the codebase.
3. Push to `main` or your preferred default branch.
4. Connect the repo to Netlify.
5. Use Supabase Studio for ongoing content updates.

## Notes

- UI labels come from `next-intl` messages.
- Content cards, hero content, footer data and detail pages come from Supabase.
- If Supabase env vars are missing, the site renders a clear empty/configuration state instead of crashing.
