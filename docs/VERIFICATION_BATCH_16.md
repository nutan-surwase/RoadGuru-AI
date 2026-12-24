# Batch 16 Verification Notes

- Backend JavaScript syntax: PASS (`node --check backend/server.js`).
- Service worker JavaScript syntax: PASS (`node --check frontend/public/sw.js`).
- Backend and frontend package manifests: PASS (JSON parse).
- ZIP integrity: checked after packaging.
- React/Vite production build: NOT RUN; frontend dependencies are not installed in this workspace.
- Browser offline/online sync, photo upload and PostgreSQL integration: NOT RUN; requires a configured browser session, API and database.

## Manual acceptance checks for final QA
1. Sign in as a citizen while online.
2. Open Report a hazard, fill required description, optionally attach a supported photo and location.
3. Switch browser to offline; submit. Confirm it says saved locally and appears in My Reports > Offline drafts.
4. Restore internet. Confirm automatic sync is attempted; if not, use Sync saved drafts.
5. Confirm a successfully synced report appears in server-backed My Reports and disappears from Offline drafts.
6. Simulate server failure; confirm the draft remains queued.
7. Clear browser site data only after exporting/confirming drafts are no longer needed.
