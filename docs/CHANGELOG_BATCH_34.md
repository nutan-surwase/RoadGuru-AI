# Batch 34 — Safest Route Recommendation

- Added a transparent comparison for alternative driving routes returned by the existing routing service.
- Each route samples its start, midpoint and destination for nearby **Verified** community reports (500 m radius).
- Adds a congestion penalty only when the routing provider supplies congestion segments.
- Ranks available alternatives by an illustrative 0–100 comparison score and selects the highest-scoring available option by default.
- Users can select another route; the selected route updates the map and journey context.
- No official crash probability, complete road survey, or safety guarantee is claimed. Three-point sampling can miss hazards; unknown data is not evidence of safety.
- Uses existing reports and routing integrations; no new API key.
