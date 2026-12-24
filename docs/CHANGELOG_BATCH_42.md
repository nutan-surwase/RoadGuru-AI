# Batch 42 — Two-Model Road Scene Analysis

- Added `POST /api/scene/analyze` to run the configured road-damage and dedicated traffic models independently against the same compressed still image.
- Responses expose per-model status (`available`, `not-configured`, `provider-error`, or `invalid-response`), detections, and coverage so a missing provider does not hide the other model's output.
- Added a Combined road scene scan action to the Traffic Camera Analysis page.
- Added the scene-scan capability to `/api/ai/capabilities`.
- Reuses existing environment variables; no new provider or API key is introduced.

## Safety and privacy

This is parallel inference, not a trained multimodal fusion model. It does not calculate collision probability, infer vehicle-damage proximity, certify road condition, or process live CCTV. Both model providers may receive the uploaded image. Avoid identifiable faces and number plates unless there is a lawful basis. Human review is required.
