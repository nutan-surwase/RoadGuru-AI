# Batch 38 — Driver Fatigue Safety Foundation

## Added
- Added a Driver Fatigue page reachable from the main navigation and Safety Insights.
- Added an explicitly user-initiated browser camera preview. The stream is displayed locally only; no frames are captured, recorded, analysed, or uploaded.
- Added voluntary parked-driver check-in choices (alert, tired, sleepy), with safety guidance and an on-device rest-break timestamp.
- Camera stream tracks are stopped when the user turns the camera off, selects the sleepy response, or leaves the page/unmounts the component.
- Updated the browser Permissions-Policy to allow same-origin camera permission while continuing to deny microphone access.
- Updated `/api/ai/capabilities` to report `camera-preview-only` for driver drowsiness and list the remaining model/evaluation requirements.

## Safety boundary
This batch does **not** implement automatic drowsiness detection, eye-closure detection, face analysis, or AI inference. A dedicated, validated model, on-device inference pipeline, evaluation and privacy review are still required. The camera preview must not be used while driving.
