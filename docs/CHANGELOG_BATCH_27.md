# Batch 27 – Citizen SOS False-Alarm Closure

## Added
- Citizens can mark one of their own still-open SOS records as a false alarm.
- The API verifies event ownership and rejects already closed events.
- The status change is written to the existing SOS audit trail in PostgreSQL and JSON fallback modes.
- The Emergency Help history shows the action only for events that are not already resolved or marked false alarm.
- A confirmation prompt helps prevent accidental taps.

## Safety boundaries
- This only changes the RoadGuru record. It does not cancel, contact, or dispatch any external emergency service or responder.
- For a real emergency, users should call 112. If an alert was already sent to contacts, this action does not retract it.
