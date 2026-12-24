# Batch 41 — Offline Safety Kit

- Added an Offline Safety page to primary and mobile navigation.
- Users can save a compact copy of the currently planned route (up to 250 coordinate points) in browser localStorage and copy/remove that snapshot.
- Shows current online/offline status, local unsynced report draft count, and last GPS position when available.
- Adds emergency quick access to India's 112 number and a copy-GPS-coordinate action.
- Adds a practical low-network journey checklist and explicit offline limitations.
- Bumped service-worker shell cache version so clients refresh the updated app shell.
- No new external API or API key.

## Limitations
- This is not offline turn-by-turn navigation. Map tiles, live routing, traffic, weather, AI, and emergency dispatch are not cached or provided offline.
- Route snapshot is a compact local reference only; it does not include full turn instructions.
- Browser storage may be cleared by the user or operating system. Call 112 only where a network connection is available.
