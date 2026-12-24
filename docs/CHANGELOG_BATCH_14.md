# Batch 14 — Government Review Dashboard & Complaint Prioritisation

## Added
- Admin/reviewer-only `GET /api/admin/dashboard` endpoint.
- Dashboard summary counts: total, pending, verified, resolved, rejected and high-priority pending reports.
- Transparent rule-based triage score from report wording/category, sensitive-location keywords and pending age.
- Admin review queue now sorts pending reports by triage score and age and displays the reason category/score label.
- Explicit UI/API wording that triage is not an AI prediction, official danger rating, or substitute for human verification.

## Priority rules
- Potential severe obstruction/damage wording: +5.
- Other road-damage wording: +3 (instead of +5).
- Mention of school, hospital, sharp/blind curve, junction or bridge: +2.
- Pending for 2+ days: +1; pending for 7+ days: +2 (not cumulative).
- Non-pending reports have score 0.
- High >=6, Medium >=3, otherwise Normal.

These keyword rules can miss hazards or over-prioritise wording. They must not be used for automatic enforcement, dispatch, or claims of verified danger.

## Verification
- `node --check backend/server.js`: PASS.
- Backend and frontend package JSON parsing: PASS.
- ZIP integrity: checked after packaging.
- Frontend production build, browser workflow, database integration and live API tests: NOT RUN (dependencies/database credentials not available in this build session).
