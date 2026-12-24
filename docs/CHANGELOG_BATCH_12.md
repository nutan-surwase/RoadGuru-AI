# Batch 12 — PostgreSQL identity, citizen accounts & report privacy

## Implemented
- Added PostgreSQL-backed user lookup and creation when PostgreSQL/PostGIS is connected; JSON users remain the development fallback.
- On startup, legacy `users.json` accounts are imported idempotently into PostgreSQL. Existing JSON files are retained as backup/source data.
- Admin bootstrap now creates the configured administrator in the active store (PostgreSQL when connected, otherwise JSON).
- Authentication middleware now resolves the account from the active store, so token validation follows the database-backed identity record.
- Citizen registration/login UI added, plus a personal **My reports** view.
- Report creation now requires a signed-in citizen account.
- Report listing is scoped: administrators/reviewers can view all reports, citizens see their own reports, and signed-out visitors see only verified reports.

## Important migration / deployment notes
- Apply `backend/migrations/001_initial_postgis.sql` before starting with `DATABASE_URL`.
- Keep `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` configured in backend `.env`; never commit `.env` or share secrets in chat.
- The server imports legacy users from `backend/data/users.json` at startup using `ON CONFLICT(id) DO NOTHING`.
- Reports created before account ownership existed may have `owner_id = NULL`; they are not automatically assigned to a citizen. An administrator should review/import ownership only when a trustworthy mapping exists.
- This is a prototype improvement, not a complete production security certification. LocalStorage bearer tokens, in-memory JSON fallback, upload MIME validation, and broad CORS configuration still need hardening before real citizen data is used.

## Verification
- Backend JavaScript syntax check: PASS.
- Frontend production build / JSX compilation: pending dependency installation in this environment.
- Live PostgreSQL integration, registration/login round-trip, ownership isolation, and browser E2E: not run (no configured database credentials or browser test environment).
