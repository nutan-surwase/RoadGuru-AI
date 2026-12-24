-- Batch 23: immutable history of administrative SOS status/note changes.
CREATE TABLE IF NOT EXISTS emergency_sos_audit (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES emergency_sos_events(id) ON DELETE CASCADE,
  actor_id TEXT,
  actor_email TEXT,
  from_status TEXT,
  to_status TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS emergency_sos_audit_event_idx
  ON emergency_sos_audit(event_id, created_at DESC);
