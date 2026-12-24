# Batch 2 – Hazard Map

## Added
- Added a dedicated Community Hazard Map navigation page.
- Displays reports that have valid latitude/longitude coordinates.
- Added category and review-status filters.
- Added status-colored map pins for Pending review, Verified, Resolved, and Rejected reports.
- Added proximity grouping for nearby reports with numbered cluster markers and popup details.
- Added a matching report list and a clear-filters action.
- Reports without coordinates remain visible in the existing reports page but are excluded from the map.

## Data and trust labels
- Map content comes from citizen-submitted reports already stored by the backend.
- A report is labelled Verified only when its stored review status is Verified.
- Cluster grouping is a lightweight coordinate-grid approximation, not a full zoom-aware clustering engine.
- No accident blackspots or official road hazards are fabricated or added.

## Validation
- Backend JavaScript syntax: passed (`node --check backend/server.js`).
- Frontend production build: not run; dependency installation timed out in this environment.
- Browser map interaction and responsive visual testing: pending final project run.
