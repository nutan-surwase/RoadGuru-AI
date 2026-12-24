# Batch 23 – Emergency SOS Audit Trail & Export

## Added
- Records every SOS status transition and administrative note update.
- Captures previous status, new status, administrator/reviewer ID and email, note, and timestamp.
- Adds a per-event status history API and history panel in the SOS response dashboard.
- Adds authenticated CSV export for SOS event records.
- Uses PostgreSQL audit storage when PostgreSQL/PostGIS is available and a JSON fallback (`backend/data/sos-audit.json`) otherwise.
- Creates the PostgreSQL audit table automatically at backend startup; includes migration `003_emergency_sos_audit.sql` for managed migration workflows.

## API
- `GET /api/admin/emergency/sos/:id/audit`
- `GET /api/admin/emergency/sos/export.csv`
- Existing `PATCH /api/admin/emergency/sos/:id/status` now records audit entries.

## Safety / limitations
- History is an internal administrative record, not proof that emergency responders were dispatched.
- CSV export contains personal contact/account and location details; endpoint is restricted to admin/reviewer authentication.
- PostgreSQL schema creation at startup is best-effort and requires the configured database role to have CREATE privileges. The migration can be applied manually where startup DDL is restricted.
