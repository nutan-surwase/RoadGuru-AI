# Batch 18 — Citizen notifications and delivery integrations

## Added
- Citizen registration accepts an optional mobile number for status SMS updates.
- User records retain the optional phone number in JSON fallback and PostgreSQL. Startup applies `ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT` for existing PostgreSQL installations; the standalone SQL is also in `backend/migrations/002_user_phone.sql`.
- Citizen Notification Center in the frontend displays the existing owner-scoped in-app report status feed.
- Reviewer status changes attempt optional email delivery through SMTP (Nodemailer) and optional SMS delivery through Fast2SMS when the relevant credentials and citizen phone number are configured.
- Status update API response includes `notificationDelivery` channel outcomes (`sent`, `failed`, `not-configured`, or `skipped`).
- Added environment placeholders to `backend/.env.example`.

## Configuration
- Email: set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and optionally `SMTP_FROM` in `backend/.env`.
- SMS: set `FAST2SMS_API_KEY`; optionally set `FAST2SMS_SENDER_ID`. Use a provider account and approved message/template/route appropriate to your account and applicable Indian messaging rules.
- Keep credentials only in the backend environment. Never commit `.env` or send API keys in chat.

## Limitations
- Email and SMS are optional integrations and are not active until configured with valid provider credentials. This archive does not contain credentials and no real message was sent during development.
- Fast2SMS API availability, account approval, sender/template requirements, DLT compliance, and delivery are provider-dependent.
- In-app notifications are generated from current report status and are not a durable read/unread notification ledger. Push notifications are not included.
- Existing citizen accounts without a phone number can still receive email when SMTP is configured, but cannot receive SMS.
