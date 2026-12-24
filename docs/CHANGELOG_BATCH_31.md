# Batch 31 — 3D community hazard overlay

- Extended the existing MapLibre 3D map with a GeoJSON overlay for geolocated community road reports.
- Markers distinguish reports with `Verified` status from unverified/pending reports; clicking a marker shows category and status only.
- Added a compact legend and report count. The overlay updates when the report list changes and is shown in both journey 3D mode and compact GPS 3D mode.
- Existing Leaflet 2D map remains unchanged and available as fallback.

## Safety and data boundaries

- Markers represent citizen-submitted reports, not official road inspections or confirmed blackspots.
- Only reports with valid latitude/longitude are plotted. No coordinates are inferred.
- Popup content is escaped and omits citizen names, email addresses, phone numbers and report descriptions.
- This is a 3D map overlay, not a sensor-fed engineering digital twin or live road-surface reconstruction.
- Existing public map style and terrain endpoints still require internet access and may have availability/usage limits.
