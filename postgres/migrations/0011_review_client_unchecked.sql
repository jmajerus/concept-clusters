-- Why a review's agent was not identified: this server had no provenance
-- service ("noService") or the call failed ("unreachable"). Null when the
-- service was asked. Older rows have null either way.

ALTER TABLE puzzle_review_events ADD COLUMN IF NOT EXISTS client_unchecked TEXT;
