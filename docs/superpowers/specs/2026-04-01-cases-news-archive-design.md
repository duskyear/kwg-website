# Cases and News Archive/Delete Design

**Date:** 2026-04-01

## Objective

Extend the CMS soft-delete workflow to case studies and news articles so editors can archive, restore, and permanently delete obsolete records without affecting the existing publish/draft workflow.

## Scope

- Cases and news only.
- Add archive and restore actions in the admin case and news workflows.
- Add permanent delete for archived case and news records only.
- Keep archived records visible in admin lists so they can be restored or deleted.
- Hide archived records from public case and news listings and detail pages.
- Add the minimum schema needed to persist archived state for both tables.

## Non-scope

- Products, banners, industries, advantages, certificates, or site settings.
- Bulk archive, bulk restore, or bulk delete.
- Permission changes or approval workflow.
- Audit history or version rollback.
- Hard delete for active, non-archived records.
- New moderation states beyond draft, published, and archived.

## Acceptance Criteria

- An editor can archive a case or news item from the admin detail page.
- An editor can restore an archived case or news item from the same admin page.
- An editor can permanently delete an archived case or news item from the admin page after confirmation.
- The admin case and news lists show archived records with an archived status indicator.
- Archived case and news records remain editable in admin until deleted.
- Archived case and news records do not appear on public listing or detail pages.
- Existing published and draft behavior for non-archived case and news records continues to work.
- Permanent delete is unavailable until a record is archived.

## Proposed Design

### Data model

Add a boolean `is_archived` column to both `cases` and `news` with a default of `false`.

This preserves the current publish model:

- `is_published = false`, `is_archived = false` means draft
- `is_published = true`, `is_archived = false` means published
- `is_archived = true` takes precedence over publish state for public visibility and admin status display

### Admin behavior

The admin lists for cases and news continue to query all rows, including archived rows.

The row status should render as:

- `archived` when `is_archived = true`
- otherwise `published` or `draft` based on `is_published`

The case and news edit pages should show contextual actions:

- `Archive` for active records
- `Restore` for archived records
- `Delete permanently` only for archived records, with a confirmation step

Permanent delete should remove the row from the database only after the record is archived.

### Public behavior

Public case and news queries should filter out archived rows in addition to their current publish checks.

Public listing pages and detail pages should both exclude archived records so retired or test content cannot leak back into the site.

### Shared implementation boundaries

Use the same implementation pattern already established for products:

- add a shared admin status helper for `draft / published / archived`
- add shared public visibility helpers that exclude archived rows
- add dedicated server actions for archive, restore, and permanent delete
- keep the feature localized to the case/news schema, admin queries, public queries, and admin UI

Do not introduce a generic soft-delete system for all content types yet. The shared helpers should be small and content-type aware, not a new abstraction layer that tries to cover unrelated models.

## Risks

- Adding new schema fields requires a Supabase migration or SQL editor update in the remote database.
- Permanent delete introduces a higher-risk operation and must be gated so active records cannot be deleted directly.
- Archived-state precedence must be applied consistently in both admin and public queries.
- Case/news admin detail pages do not currently have delete actions, so the UI will need a small extension to support confirmation and destructive actions cleanly.

## Validation

- Add tests that prove archived case and news records are excluded from public data.
- Add tests that prove archived status wins over publish state in admin status display.
- Add tests that prove permanent delete is only available for archived records if the implementation introduces an action guard.
- Run focused validation plus the usual repository checks after implementation.
