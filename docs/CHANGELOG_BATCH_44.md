# Batch 44 — Citizen Safety Rewards

- Added authenticated `GET /api/my/rewards`, scoped to the signed-in citizen.
- Awards 25 demonstration points only for reports with reviewer status `Verified`. Pending, rejected and offline-only drafts earn no points.
- Added recognition milestones at 1, 5 and 10 verified reports.
- Added Safety rewards page with account-specific totals, badges and refresh.
- Explicitly labels points as non-redeemable, non-transferable demonstration recognition with no cash value.
- No external API or new credential required.

## Integrity and abuse controls

The server calculates points from reports owned by the authenticated account; the browser cannot submit or alter a point total. This is a prototype contribution score, not a financial or government reward scheme.
