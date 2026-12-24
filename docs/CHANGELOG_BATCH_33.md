# Batch 33 — Dynamic Speed Advisory

- Added a live-drive advisory panel combining available verified curated speed-limit records, current/route weather signals, GPS position, GPS accuracy, and nearby verified community hazard reports.
- A numeric speed limit is shown only when a record is explicitly marked `verified: true`, includes a numeric `speedKph`, and has usable coordinates within 1.5 km of the current GPS position.
- If a verified limit is absent, the UI explicitly says unavailable and instructs the driver to follow posted signs; it does not infer a limit from road type or GPS speed.
- Weather/hazard signals provide qualitative caution only. No numeric weather speed is invented, and severe conditions advise delaying/stopping safely when appropriate.
- The panel states GPS accuracy and available data-source/road labels. Existing GPS speed display and tracking behavior are unchanged.

## Limitations

- Current bundled curated speed-limit dataset is empty. Numeric limit display will therefore remain unavailable until authoritative, verified records with coordinates are supplied.
- This is an advisory prototype, not a certified speedometer, enforcement system, navigation authority, or validated safe-speed model. Posted signs and local law take precedence.
