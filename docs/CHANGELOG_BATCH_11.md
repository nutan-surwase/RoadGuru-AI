# Batch 11 – PostgreSQL Report Storage & Citizen Ownership

- Added optional PostgreSQL/PostGIS runtime connection using `DATABASE_URL`.
- Health endpoint now reports whether PostGIS is connected or JSON fallback is active.
- Report create/list and reviewer status/audit operations use PostgreSQL when the database is available; existing JSON store remains the safe fallback.
- New reports store the authenticated citizen's owner ID when a valid bearer token is supplied.
- Added authenticated `GET /api/my/reports` for a citizen's own report history.
- Reviewer status changes and audit entries are written transactionally as separate SQL operations (not a single DB transaction yet).
- Existing public map feed remains available and returns report fields only; it does not expose citizen email/name.

## Configuration
- Set `DATABASE_URL` and, when required by the provider, `PGSSLMODE=require` in `backend/.env`.
- Apply `backend/migrations/001_initial_postgis.sql` before enabling DB-backed report operations.
- The application falls back to JSON if PostGIS cannot be reached; check `/api/health` before assuming DB persistence is active.

## Limitations
- Authentication accounts and password hashes remain in the existing JSON user store in this batch; a user row is mirrored into PostgreSQL on the first authenticated report submission to satisfy the report ownership foreign key.
- Anonymous submissions remain possible for compatibility and have no owner; they cannot appear in `/api/my/reports`.
- Full PostgreSQL user/auth migration, atomic review transactions, production-grade rate limiting, and deployment validation remain pending.
