-- RoadGuru AI Batch 24: internal SOS response assignment fields.
-- Safe to run repeatedly on an existing emergency_sos_events table.
ALTER TABLE emergency_sos_events
  ADD COLUMN IF NOT EXISTS assigned_to TEXT,
  ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'normal',
  ADD COLUMN IF NOT EXISTS follow_up_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS assignment_note TEXT;

CREATE INDEX IF NOT EXISTS emergency_sos_priority_followup_idx
  ON emergency_sos_events(priority, follow_up_at);
