# Batch 35 – Blind Curve & Blackspot Alerts

- Added a Safety Insights card showing verified curated blackspot records returned by the existing road-intelligence API.
- Added nearby verified community reports whose category/description indicates blind curves, sharp curves, hairpins or blackspot concerns.
- Uses the selected route's start/midpoint/end samples, or current GPS when no route is selected; matching radius is approximately 1 km.
- Shows data coverage and explicitly distinguishes official curated records from community reports.
- Empty results are described as unavailable in the sampled area, never as proof of a safe road.
- No new API key or provider added. Existing curated data source remains `backend/data/verified-road-intelligence.json`.
