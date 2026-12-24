# Batch 45 — Government Maintenance Planning Dashboard

- Added admin/reviewer-only `GET /api/admin/maintenance-dashboard`.
- Aggregates open `Verified` and `Pending review` citizen reports by rounded GPS coordinates (3 decimal places) or supplied location text.
- Displays verified vs pending counts, report categories, sample descriptions, latest report date, approximate map links and suggested next steps.
- Added restricted Maintenance planning navigation page and CSV export.
- Dashboard is explicitly a planning aid: no official road asset registry, government authority integration, work-order assignment, funding or maintenance scheduling is represented.
- No external API or new credential required.
