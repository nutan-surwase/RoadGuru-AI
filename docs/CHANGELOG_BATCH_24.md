# Batch 24 — Emergency Response Assignment & Priority Management

## Added
- Admin/reviewer can assign an SOS event to a named responder or team (manual internal assignment).
- Added High / Medium / Normal priority selection.
- Added optional follow-up date/time and internal assignment note.
- Added authenticated `PATCH /api/admin/emergency/sos/:id/assignment` endpoint.
- Added PostgreSQL columns and repeatable migration `backend/migrations/004_emergency_response_assignment.sql`.
- JSON fallback stores the same assignment fields in `backend/data/sos-events.json`.
- Admin SOS CSV export includes assignment, priority, follow-up and assignment-note fields.
- Responsive assignment controls in the Emergency Response Dashboard.

## Safety and scope
- Assignment is an internal record only. It does not notify, locate, dispatch or confirm any real responder.
- Follow-up time is a reminder field only; no scheduled escalation or automatic alert is triggered.
- Priority is manually selected, not an AI assessment or official emergency classification.
- Citizen GPS remains a one-time snapshot, not continuous tracking.
