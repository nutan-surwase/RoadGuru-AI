# Batch 17 — Safety PDF, Complaint Receipt & CSV Export

## Added
- Journey Safety Report now opens a print-ready document that can be saved as PDF from the browser print dialog.
- The journey report includes origin/destination, route distance/duration when available, sampled community hazard context, traffic provider signals, weather context, curated speed-limit data availability, and a clearly labelled prototype journey indicator.
- Citizen My Reports cards now include a printable complaint receipt with report ID, current status, category, submission date, location/coordinates, description, and reviewer note.
- Admin/reviewer dashboard now includes CSV export of the reports currently loaded in the dashboard.
- Printable report content escapes user-supplied text before inserting it into the document.

## Important limitations
- PDF generation uses the browser print dialog; it is not a server-side signed PDF and requires the user to choose “Save as PDF”.
- The journey indicator is a transparent illustrative heuristic based on available route samples and traffic signals. It is not a validated crash-risk model, official score, or safety guarantee.
- CSV export contains the report rows already loaded by the frontend. It is not a full database export beyond the API's current report limits.
- Evidence summaries include available sampled community report text; no new AI evidence verification is claimed.
