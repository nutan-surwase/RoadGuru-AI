# Batch 43 — AI Model Confidence Controls

## Added
- Added configurable Roboflow inference confidence thresholds for the road-damage and vehicle models.
- Threshold values are clamped to the supported safe configuration range 0.05–0.95; defaults remain 0.35.
- Combined scene analysis now returns each model's applied threshold and a confidence summary: average, high (>=0.75), medium (0.50–<0.75), and low (<0.50) detection counts.
- Standalone traffic image analysis returns the same confidence summary.
- The AI capability registry advertises confidence controls and explicitly distinguishes model confidence from calibrated probability.
- Combined scene UI displays the applied threshold and confidence distribution for each available model.

## Configuration
Add or adjust these values in `backend/.env`:
- `ROAD_DAMAGE_CONFIDENCE_THRESHOLD=0.35`
- `TRAFFIC_CONFIDENCE_THRESHOLD=0.35`

Higher thresholds generally reduce weaker detections but may miss real objects; lower thresholds may increase false positives. Tune only against a representative, labelled validation set.

## Limitations
Confidence is the model's own score, not the probability a detection is correct. No calibration, independent benchmark, retraining, or model-quality certification is included. The two models remain independent still-image inference calls.
