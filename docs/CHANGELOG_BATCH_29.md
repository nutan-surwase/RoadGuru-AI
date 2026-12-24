# Batch 29 — Road damage visual severity triage

- Roboflow frame predictions are normalized with a clearly labeled visual-triage estimate (Low / Medium / High).
- The estimate uses model confidence and relative bounding-box area, with transparent basis metadata returned per prediction.
- Video scan groups aggregate the highest visual-triage band across detections and display it beside each grouped area.
- The UI explicitly warns that this heuristic does not measure pothole depth, structural integrity, or accident probability.
- Existing uploaded-video workflow, model ID/configuration, frame sampling, grouping, and editable report-draft flow are preserved.

No new provider or API key is introduced. Roboflow still requires `ROBOFLOW_API_KEY` on the backend. This batch does not train or validate a model; real-world accuracy and severity require a suitable labeled dataset and human inspection.
