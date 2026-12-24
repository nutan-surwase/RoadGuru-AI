# Batch 36 – Traffic Density Intelligence

- Added a route traffic panel for provider-supplied congestion annotations.
- Shows counts for low, moderate, heavy, severe and unknown segments.
- Displays a segment strip and provider coverage percentage for the selected route.
- Explicitly labels traffic data as routing-provider information, not RoadGuru camera AI.
- When Mapbox traffic annotations are absent (including standard OSRM routes), the UI reports unavailable instead of inferring traffic.
- No new API key or dependency. Existing `MAPBOX_ACCESS_TOKEN` is needed for Mapbox traffic-aware routing.
