# Batch 22 — Emergency Response Dashboard

- Added an administrator/reviewer-only SOS Response navigation page.
- Displays recorded SOS events, citizen account identity where available, timestamp, message and the one-time GPS snapshot.
- Added map links for events with valid coordinates.
- Added internal statuses: created, acknowledged, responding, resolved and false_alarm.
- Added an optional internal administrator response note.
- Added an authenticated PATCH endpoint: `PATCH /api/admin/emergency/sos/:id/status`.
- Preserved citizen ownership checks on event creation/notifications and existing direct 112 link.

**Important:** This is an internal event-tracking dashboard, not a live location tracker, emergency dispatch system or responder notification network. GPS is a single snapshot captured when SOS is recorded.

## PostgreSQL update
Run `backend/migrations/002_emergency_admin_note.sql` against the configured PostgreSQL database before using the Batch 22 admin note feature with PostgreSQL. JSON fallback stores the note in the SOS event file.
