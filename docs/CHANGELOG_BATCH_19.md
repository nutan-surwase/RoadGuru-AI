# Batch 19 — Emergency Assistance & Brevo Email

## Added
- Authenticated, owner-scoped emergency contact API: list, add (maximum five in JSON fallback), and delete.
- Authenticated SOS event creation with validated optional GPS coordinates and per-citizen history.
- Admin/reviewer SOS event feed for emergency follow-up.
- PostgreSQL tables and indexes for emergency contacts and SOS events; matching SQL migration `backend/migrations/002_emergency_safety.sql`.
- JSON-file fallback for development when PostgreSQL is not configured.
- Brevo transactional email delivery for report status updates using `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, and optional `BREVO_SENDER_NAME`; SMTP remains a fallback.

## Safety and privacy boundaries
- SOS endpoint records an event only. It does not dial 112, dispatch responders, or automatically share coordinates with public authorities or contacts.
- The user must still call India's emergency number 112 for immediate danger.
- SOS history and emergency contacts are scoped to the authenticated citizen; admin SOS feed is restricted to admin/reviewer roles.
- No SMS or push delivery is newly claimed by this batch.

## API endpoints
- `GET /api/emergency/contacts`
- `POST /api/emergency/contacts` body: `{ "name", "phone", "relationship" }`
- `DELETE /api/emergency/contacts/:id`
- `POST /api/emergency/sos` body: `{ "latitude", "longitude", "location", "message" }` (coordinates optional as a pair)
- `GET /api/emergency/sos/history`
- `GET /api/admin/emergency/sos` (admin/reviewer)

## Email provider
Brevo is preferred when all required Brevo settings are present. If not configured, the existing SMTP transport is used when configured. Provider delivery was not live-tested because credentials are not available in this development environment.
