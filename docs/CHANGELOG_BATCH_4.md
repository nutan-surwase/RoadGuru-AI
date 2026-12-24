# RoadGuru AI – Batch 4: Video AI Improvements

## Added
- Grouped likely repeat detections across nearby sampled frames using class, approximate image position, and timestamp proximity.
- Results distinguish raw frame detections from estimated possible unique damage areas.
- Added an editable report-draft action based on video scan results. The user is taken to the existing report form and must review/edit and submit manually.
- Drafts are not automatically submitted and are not represented as verified reports.

## Limitations
- Grouping is a lightweight heuristic, not object tracking or a validated unique-pothole count.
- The current Roboflow model remains responsible for frame detections. This batch does not train or add a new AI model.
- No GPS location is inferred from video. The user must add/choose a location in the report form.
- Model confidence is not a measure of road danger or pothole depth.
