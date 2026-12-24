# RoadGuru AI — Batch 1 Changelog

## Precise Report Geolocation

- Added an interactive Leaflet/OpenStreetMap map picker to the existing citizen hazard report form.
- Added an explicit, user-triggered **Use current GPS** action; no location is requested automatically by the report form.
- Added permission-denied, unsupported-browser, and GPS-failure feedback with manual map selection as fallback.
- Selected latitude/longitude are shown to the user and can be cleared before submission.
- Backend validates that coordinates are supplied as a pair, are finite numbers, and fall within latitude/longitude ranges.
- Stored coordinates are numeric or `null`; existing reports without coordinates remain compatible.
- Report cards show saved coordinates when available.
- Existing photo upload, report status, admin demo workflow, route planning, GPS drive assist, 2D/3D map, and video scan code paths were preserved.

## Files changed
- `frontend/src/App.jsx`
- `frontend/src/style.css`
- `backend/server.js`
- `README.md`

## Verification
- Backend syntax check: run `node --check backend/server.js`.
- Frontend production build: run `npm install` in `frontend`, then `npm run build`.
- Manual browser checks still required: click map to set a pin, clear pin, grant GPS permission, deny GPS permission, submit a report with coordinates, submit one without coordinates, and confirm coordinates appear in report history.
- Live browser/GPS checks depend on the user's device and browser permissions; they are not represented as completed by this source-only check.
