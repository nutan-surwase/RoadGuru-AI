# RoadGuru AI – Phase 1 & 2 update

## Implemented in this update
- Kept the existing light, map-first journey planner and responsive interface.
- Added OSRM alternative-route requests (`alternatives=true`). When alternatives are returned, users can select them from route cards or by selecting a route line on the map.
- Added a custom blue GPS location marker.
- Added live GPS accuracy and last-update details.
- The live-drive map follows the latest browser geolocation update.
- The current GPS coordinates can be used as the journey start point without sending coordinates to Nominatim.
- Kept route distance/time estimates labelled as estimates and kept unavailable speed-limit/crash-history data clearly marked as unavailable.

## Still not implemented
- Turn-by-turn navigation, traffic-aware routing, authoritative speed-limit data, verified accident black spots, live camera streaming, unique pothole tracking, and production authentication. These remain future phases.

## Data/API notes
- Map tiles: OpenStreetMap public tile service.
- Place search: Nominatim.
- Driving routes: public OSRM demo service.
- GPS: browser Geolocation API.
- Weather: Open-Meteo.

Public services have usage policies and capacity limits; this is a prototype, not a production navigation service.
