-- How a puzzle was built: today, the concept inventory that passed
-- check_puzzle_inventory. The record sits beside the puzzle document, like
-- layout_json, so it is in no content hash, public replica, or Freeze
-- export. Publish copies it onto the live row and onto that revision.

ALTER TABLE puzzle_drafts ADD COLUMN IF NOT EXISTS construction_json TEXT;
ALTER TABLE published_documents ADD COLUMN IF NOT EXISTS construction_json TEXT;
ALTER TABLE published_document_revisions ADD COLUMN IF NOT EXISTS construction_json TEXT;

-- A checked inventory waits here until create_puzzle_draft attaches it. It
-- stays afterwards, because one inventory can become several boards.
CREATE TABLE IF NOT EXISTS puzzle_inventories (
  owner_subject TEXT NOT NULL,
  id TEXT NOT NULL,
  construction_json TEXT NOT NULL,
  checked_at TEXT NOT NULL,
  PRIMARY KEY (owner_subject, id)
);
