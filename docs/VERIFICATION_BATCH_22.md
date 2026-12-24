# Batch 22 — Verification

- Backend JavaScript syntax: run with `node --check backend/server.js`.
- Frontend JSX: parsed/transpiled with the globally installed TypeScript JSX parser.
- Package JSON: parsed.
- ZIP integrity: verified with `unzip -t`.
- Not verified: Vite production build, browser rendering, authenticated PostgreSQL integration, real admin/reviewer account flow, or deployed API calls.
- PostgreSQL deployments must apply `migrations/002_emergency_admin_note.sql` before using persisted admin notes.
- No provider API keys are newly required for this batch.
