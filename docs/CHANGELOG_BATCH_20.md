# Batch 20 — Emergency Assistance Frontend

## Added
- Added an Emergency Help navigation page for signed-in citizen accounts.
- Added trusted emergency contact management UI: list, create, click-to-call, and delete (up to five contacts enforced by the API).
- Added SOS event recording with best-effort browser GPS capture and optional user message.
- Added the citizen's SOS event history with timestamp and coordinates when available.
- Added direct `tel:112` call links and explicit notices explaining that recording an SOS event does not dispatch emergency services or automatically notify contacts.
- Reuses Batch 19 authenticated emergency endpoints; no new external API provider or credential is required for this UI.

## Notes / limitations
- Browser geolocation requires user permission and a secure context (HTTPS or localhost). If GPS is unavailable or denied, the SOS event can still be recorded without coordinates.
- Contact records are stored by the existing Batch 19 backend; they are not automatically called or messaged.
- SOS event recording is not an emergency dispatch service. Users should call 112 directly for immediate emergencies.
