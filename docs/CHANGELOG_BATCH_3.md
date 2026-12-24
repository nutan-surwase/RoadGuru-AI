# RoadGuru AI — Batch 3: Authentication & Review Security

## Added
- Citizen registration API with email validation and minimum 10-character passwords.
- Passwords are stored as salted scrypt hashes; plaintext passwords are never written to disk.
- Signed, expiring bearer sessions using HMAC-SHA256 and a configurable `JWT_SECRET`.
- First administrator bootstrap from `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables.
- Admin/reviewer role authorization on report status changes and review-audit access.
- Review notes, reviewer identity, timestamps, and before/after status are recorded in a separate audit log.
- Admin console sign-in, role check, sign-out, and reviewer-note field.

## Configuration
1. Copy `backend/.env.example` to `backend/.env`.
2. Set a unique long random `JWT_SECRET` and strong `ADMIN_PASSWORD`.
3. Set `ADMIN_EMAIL` before the first backend start so the initial admin can be created.
4. Keep `.env` private; never commit it or share secrets in chat.

## Important limitations
- This batch still uses the existing JSON file store for reports, users, and audit history. PostgreSQL/PostGIS migration is **not** implemented in this batch.
- The browser stores the bearer token in localStorage for this prototype. A production deployment should move to secure HttpOnly cookies with CSRF protection and use a managed database.
- Citizen registration is available through `POST /api/auth/register`; a citizen-facing account UI and report ownership/visibility controls are not yet included.
- Existing public report listing and anonymous submissions remain for backward compatibility. Do not use this prototype with sensitive personal data.
- Admin bootstrap happens only when the configured email does not already exist. Changing the environment password does not reset an existing admin account.
