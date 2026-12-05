-- Essays: the IASP source of a catalogue's or puzzle's companion essay, kept
-- here as the master copy (modules/essays.js). Ghost holds one rendering.
-- Essays have working copies and published rows like catalogues, and are not
-- replicated to the public play database.
ALTER TABLE published_documents DROP CONSTRAINT IF EXISTS published_documents_kind_check;
ALTER TABLE published_documents ADD CONSTRAINT published_documents_kind_check
  CHECK (kind IN ('puzzle', 'catalogue', 'category', 'domain', 'essay'));
ALTER TABLE content_drafts DROP CONSTRAINT IF EXISTS content_drafts_kind_check;
ALTER TABLE content_drafts ADD CONSTRAINT content_drafts_kind_check
  CHECK (kind IN ('catalogue', 'category', 'essay'));
