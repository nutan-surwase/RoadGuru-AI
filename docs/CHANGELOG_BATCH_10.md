# Batch 10 — PostgreSQL/PostGIS Migration Foundation

## Added
- PostgreSQL/PostGIS schema for users, citizen reports, geospatial points and reviewer audit history.
- GiST spatial index and supporting report/audit indexes.
- Idempotent JSON-to-PostgreSQL import script (`backend/migrations/migrate-json-to-postgres.js`).
- `DATABASE_URL` / `PGSSLMODE` environment documentation and `npm run migrate` command.

## Important boundary
This batch prepares and validates the migration path; it does **not** switch the running Express API from JSON files to PostgreSQL. The current application continues using its existing JSON store until a separate storage-adapter integration is implemented and tested. Reports created before account ownership was implemented are imported with `owner_id = NULL`. No database credentials are included.

## Required from project owner
1. Provision PostgreSQL with PostGIS enabled (for example, a managed PostgreSQL service that supports the PostGIS extension).
2. Put the connection string in `backend/.env` as `DATABASE_URL` (never share it in chat or commit it).
3. Set `PGSSLMODE=require` if required by the provider.
4. Install backend dependencies and run `npm run migrate --prefix backend` from the project root, or `npm run migrate` inside `backend`.
5. Keep a database backup and the original JSON files until row counts and sample records are verified.

## Verification
- SQL and migration script are included; JavaScript syntax and JSON package metadata were checked.
- Live database migration was not run because no PostgreSQL credentials/instance were supplied.
- Application storage has not yet been switched; do not claim production database persistence yet.
