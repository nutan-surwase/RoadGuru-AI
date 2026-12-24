# Batch 16 – Offline Safety Mode Improvements

## Added
- Citizen report drafts can be saved locally in browser storage while offline, including optional photo evidence encoded as a data URL.
- Offline drafts are listed in the My Reports area and can be manually synced when online and signed in as a citizen.
- The app attempts to sync queued drafts after connectivity returns for a signed-in citizen.
- Failed sync attempts retain drafts locally; successful uploads are removed from the local queue.
- Offline status banner now reports the number of locally queued drafts.

## Boundaries and safety
- A locally saved draft is not a submitted report and is not visible to administrators until the server confirms upload.
- Drafts are stored in this browser's localStorage. Clearing site data/browser storage can delete them; this is not encrypted secure storage.
- Live maps/tiles, routing, weather, AI inference, GPS acquisition and server APIs still require connectivity. External map tiles are not cached for offline navigation.
- Background sync is not guaranteed; the app retries on connectivity return and provides a manual sync button.
- Users must be signed in as a citizen to submit/sync. A failed request leaves the draft queued.

## Validation
- Source-level changes reviewed and archive integrity checked.
- Production build and browser offline/online E2E tests remain pending because dependencies and a live backend/database are not configured in this workspace.
