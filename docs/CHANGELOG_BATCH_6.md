# Batch 6 – Verified Road Intelligence

- Added a backend road-intelligence endpoint that returns curated speed-limit and blackspot records only when matching records exist in `backend/data/verified-road-intelligence.json` within 1.5 km of sampled route points.
- Added nearby hospitals, clinics, doctors, pharmacies, fuel stations and car-repair POIs from OpenStreetMap Overpass when the public service is reachable. Results are source-labelled and may be incomplete or unavailable.
- Added route-planner information cards for verified limits, verified blackspots and nearby facilities.
- The curated dataset is intentionally empty by default. No official speed limit or crash blackspot is invented. Empty data is explicitly described as unavailable, not proof of absence.

## Curated data format

Add records only from an authoritative source after checking its licence, date and geographic accuracy. Each speed-limit record should contain `latitude`, `longitude`, `speedKph`, `roadName`, `source`, and `verifiedAt`. Each blackspot record should contain `latitude`, `longitude`, `name` or `roadName`, `source`, and `verifiedAt`. Keep the original source and verification date with every record.

## Validation

- Backend syntax and ZIP integrity checked for this batch.
- Live Overpass availability, actual official datasets, frontend production build and browser behaviour were not tested in this environment.
- Nearby POI lookup samples the start, midpoint and destination, so it is not a complete search of every road segment.
- This batch does not connect an official government speed-limit or crash database; no such source is configured in the project.
