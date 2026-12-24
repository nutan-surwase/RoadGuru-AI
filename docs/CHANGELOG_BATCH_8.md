# Batch 8 — Complete Integration & Safety Utilities

## Added
- English, Hindi and Marathi safety voice guide using browser speech synthesis; selected language persists in local storage.
- Emergency 112 call links on the home and safety insights screens. The link opens the device dialler; the app does not place calls automatically.
- Browser print / Save as PDF action for the Safety Insights dashboard.
- Service worker caches the app shell for limited offline reopening and shows online/offline status.
- Clear limitation messaging: maps, routing, weather, AI inference, and report submission require network access.

## Limitations
- Voice guidance is a translated safety reminder, not full application translation or continuous spoken navigation. Voice availability depends on installed browser/device voices.
- PDF export uses the browser print dialog; choose “Save as PDF”. It is not a server-generated signed report.
- Offline mode caches the app shell only. It does not cache map tiles, live data, AI models, or queued report submissions.
- Emergency link calls 112 only after the user confirms in the device dialler; availability depends on device/network.
- PostgreSQL/PostGIS migration remains pending; the project still uses its JSON prototype store.

## Verification
- Backend syntax check performed with `node --check backend/server.js`.
- Frontend production build/browser checks not run in this environment; dependency availability must be checked by the project owner before deployment.
