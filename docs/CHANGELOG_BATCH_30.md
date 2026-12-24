# Batch 30 — Report classification assistance and duplicate suggestions

- Added authenticated `POST /api/reports/assist-classification`: transparent keyword rules suggest one of the existing report categories. This is not an LLM or trained AI model.
- Added authenticated `POST /api/reports/check-duplicates`: checks the preceding 30 days for possible similar reports using category, description token overlap and (when available) GPS proximity.
- Added citizen report-form actions to request a category suggestion and inspect possible duplicate candidates before submitting.
- Duplicate suggestions do not block submission. Citizens must review the candidates; the API returns only limited report fields.
- Existing report submission, review, map, offline draft and video scan workflows are preserved.

No new external API or API key is required. PostgreSQL mode reads recent report rows; JSON fallback uses the local report store. Similarity is heuristic and may produce false positives/negatives. This feature does not certify duplicates or automatically merge reports.
