# Batch 46 — Road Digital Twin Layer Controls

- Enhanced the existing 3D road/community-hazard map with user-controlled layers for verified hazards, pending/unverified reports, the planned route, and the current GPS marker.
- Added report-age filters: all dates, last 7 days, last 30 days, and last 90 days. Filters use citizen report submission timestamps; records with missing/invalid timestamps are excluded from bounded time windows.
- Updated the visible hazard count as filters change and added explicit data provenance/limitations in the map legend.
- Preserved the existing 3D buildings, optional terrain, route drawing, GPS marker, and hazard popups.
- This remains a map-based community hazard visualization, not a sensor-fed or engineering-grade digital twin. It does not infer road geometry, structural condition, or official asset ownership.
- No new external API credentials required. Existing public map/terrain tile availability and internet connectivity still apply.
