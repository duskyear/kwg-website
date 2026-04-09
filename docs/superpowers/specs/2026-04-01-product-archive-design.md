# Product Archive/Restore Design

**Date:** 2026-04-01

## Objective

Add a soft-delete workflow for CMS products so editors can archive a test or retired product from the admin UI and restore it later without permanently deleting database records.

## Scope

- Products only.
- Add archive and restore actions in the admin product workflow.
- Keep archived products visible in the admin list so they can be restored.
- Hide archived products from the public frontend product listings and product detail pages.
- Add the minimum schema needed to persist archived state.

## Non-scope

- Cases, news, banners, industries, advantages, certificates, or site settings.
- Permanent delete.
- Bulk archive or bulk restore.
- Permission changes or approval workflow.
- Audit history or version rollback.

## Acceptance Criteria

- An editor can archive a product from the admin product detail page.
- An editor can restore an archived product from the same admin page.
- The admin product list shows archived products with an archived status indicator.
- Archived products remain editable in admin.
- Archived products do not appear on public product index pages or public product detail pages.
- Existing published and draft behavior for non-archived products continues to work.

## Proposed Design

### Data model

Add a boolean `is_archived` column to `products` with a default of `false`.

This keeps the current publishing model intact:

- `is_published = false`, `is_archived = false` means draft
- `is_published = true`, `is_archived = false` means published
- `is_archived = true` takes precedence over publish state for public visibility

### Admin behavior

The admin product list continues to query all products, including archived rows.

The row status should render as:

- `archived` when `is_archived = true`
- otherwise `published` or `draft` based on `is_published`

The product edit page should show a contextual action button:

- `Archive` for active products
- `Restore` for archived products

The action should submit to a dedicated server action that updates only `is_archived` and the relevant cache paths.

### Public behavior

Public product queries should filter out archived rows in addition to their current publish checks.

The homepage product section and product detail route should both exclude archived products so archived test content cannot leak back into the site.

### Implementation boundaries

Keep the implementation localized to:

- `products` schema
- admin product queries
- public product queries
- admin product detail/list UI
- server actions for archive/restore

Do not introduce a generic soft-delete system for all content types yet. If the pattern proves useful, it can be reused later as a separate change.

## Risks

- Adding a new schema field requires a Supabase migration or SQL editor update in the remote database.
- Archived-state precedence must be applied consistently in both admin and public queries.
- The admin list currently has no built-in row action slot beyond the existing Edit button, so the UI will need a small extension to support archive/restore cleanly.

## Validation

- Add tests for product query filtering so archived products are excluded from public data.
- Add tests for the archive/restore payload or action behavior if the implementation introduces a helper function.
- Run focused validation plus the usual repository checks after implementation.
