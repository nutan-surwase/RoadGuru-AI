# Batch 39 — Traffic Camera AI Integration Foundation

## Added
- Added a separate `POST /api/traffic/analyze-frame` endpoint for a dedicated vehicle-detection model.
- Added a Traffic Camera AI page that accepts a single JPG/PNG/WEBP still image and displays model vehicle detections and confidence values.
- Added heuristic visible-object count bands (`no-vehicles-detected`, `low`, `moderate`, `high`).
- Added separate environment variables `TRAFFIC_ROBOFLOW_API_KEY` and `TRAFFIC_ROBOFLOW_MODEL_ID`; the road-pavement distress model is not reused.
- Updated `/api/ai/capabilities` to describe the integration readiness and limitations.

## Safety and privacy boundaries
- This is single-image inference, not live CCTV, continuous video, or real-time traffic monitoring.
- The image is sent to the configured Roboflow provider. Avoid uploading identifiable people or registration plates without a lawful basis.
- Vehicle count and density bands are uncalibrated heuristics and depend on the model, camera angle, occlusion and image quality. They are not traffic-flow measurements.
- The provider key and model must be configured and the model must return vehicle classes for useful output.
