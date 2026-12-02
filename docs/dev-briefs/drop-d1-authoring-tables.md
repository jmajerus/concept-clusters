# Drop the unused authoring tables from D1

**Status: planned, deferred.** Not started.

Postgres on the LAN is the source of truth for authoring. Cloudflare D1 is a
read-only copy of published content for play, written one way by the replica
drain ([d1-published-replica.md](./d1-published-replica.md)). D1 still holds
the tables from when authoring ran there. Nothing live reads or writes them,
and their stale rows (working copies frozen at 2026-10-20) mislead anyone who
queries D1 for authoring state.

## What D1 keeps

| Table | Used by |
|---|---|
| `published_documents` | play (`getPublished`, `listPublished`); replica drain writes it |
| `site_settings` | play; replica drain writes it |
| `d1_migrations`, `_cf_KV`, `sqlite_sequence` | D1 internals |

## What goes

`puzzle_drafts`, `puzzle_draft_history`, `content_drafts`,
`publication_requests`, `freeze_requests`, `published_document_revisions`,
`puzzle_review_events`, `puzzle_board_limit_waiver_requests`,
`puzzle_board_limit_waiver_events`, `draft_assistance_stamps`,
`authoring_model_suggestions`, `authoring_model_suggestion_catalog`,
`wiki_link_checks`.

The hosted authoring Worker answers 410 and binds D1 without using it. The D1
proxy only carries the replica drain's writes.

## The code path that still depends on them

`resolveLocalAuthoringWorkspace` (`modules/localAuthoringWorkspace.js`) falls
back to running all of authoring on D1 when `AUTHORING_DATABASE_URL` is unset.
After the drop that fallback would boot and fail on its first query. Remove it:
a missing `AUTHORING_DATABASE_URL` becomes a startup error, and D1-only
authoring repositories with no other caller go with it.

## Steps

1. Export D1 to a local SQL file (D1 Time Travel keeps 30 days as well).
2. Add `d1/migrations/0040_drop_authoring_tables.sql` dropping the tables
   above, so a fresh D1 matches the live one and later migrations don't touch
   missing tables.
3. Remove the D1 authoring fallback and its dead repositories; run tests.
4. PR. After merge, `wrangler d1 migrations apply --remote`.

The admin UI's tooltips that say "D1 publication" / "D1 snapshot" for
Postgres state are a separate wording fix.
