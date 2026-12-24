# Batch 15 — Citizen Notifications and Report Timeline

- Added authenticated, owner-scoped `GET /api/my/reports/:id/timeline`.
- Timeline starts with submission and includes subsequent reviewer status changes and notes from PostgreSQL audit records or JSON fallback audit records.
- Added authenticated, owner-scoped `GET /api/my/notifications` for report status updates. It returns a notification feed derived from reviewed reports; it does not send push/email/SMS messages.
- Both endpoints enforce ownership and return no data for another citizen's report.

## Limitations
- Notifications are an in-app API feed, not real-time push delivery. A frontend refresh/polling UI and read/unread persistence are not included in this batch.
- PostgreSQL audit events are used when PostgreSQL is active; JSON audit events are used in fallback mode.
- No live database, browser, or end-to-end test was possible without configured credentials and installed dependencies.
