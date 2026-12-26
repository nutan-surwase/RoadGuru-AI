# RoadGuru AI

A responsive road-safety awareness prototype for planning journeys, viewing a map route, checking available weather context, using device GPS speed readings, submitting community hazard reports with optional photos, and reviewing those reports in a local demo admin page.

## Requirements
- Node.js 20 or newer (Node.js 22 LTS recommended)
- npm
- Internet connection for OpenStreetMap tiles, Nominatim search, OSRM routing and Open-Meteo weather

## Run on Windows (PowerShell)
1. Extract this ZIP.
2. Open the extracted `RoadGuru-AI` folder in VS Code.
3. Open Terminal → New Terminal. Make sure the terminal is inside the `RoadGuru-AI` folder.
4. Run these commands one at a time:

```powershell
npm.cmd run install:all
npm.cmd run dev
```

5. Open **http://localhost:5173** in your browser. Keep the terminal open while using the app.

To stop: press `Ctrl + C` in the terminal.

## Features in this prototype
- Responsive light-theme dashboard.
- Route planning with Nominatim place search and OSRM driving route preview.
- Alternative driving routes when the public OSRM service returns more than one option. Select a route card or tap a route line on the map.
- OpenStreetMap 2D map with route line and start/destination markers.
- Optional MapLibre 3D view in Journey Planner and Live Drive Assist, with a tilted camera, 3D building extrusions where available, optional terrain elevation, GPS marker, and route/start/destination overlays. Use the 2D/3D switch above each map.
- Weather context from Open-Meteo near the starting point.
- Browser geolocation and GPS speed reading when the device provides it.
- Live GPS position marker with accuracy and last-update information; the drive map follows the latest location while the page is open.
- Current GPS coordinates can be used as the route start point.
- Citizen hazard reports with optional image upload (5 MB max).
- Local JSON-backed report storage and a demo review-status workflow.

## Phase 1–2 update
- The journey planner can request alternative routes from OSRM. The public demo service may return only one route for some journeys.
- GPS tracking uses the browser Geolocation API. On a phone, grant Location permission; on a laptop, location may be approximate. GPS speed can be unavailable (`—`) and must not be treated as a certified speedometer.
- Route and GPS screens are intended for pre-trip setup or hands-free/passenger use. Never hold or operate a phone while driving.

## Important limitations
- This is a hackathon prototype, not a certified navigation, speed enforcement, emergency response, or government e-Challan system.
- The risk panel deliberately does not invent crash history, speed limits, hospitals, schools, or a numerical safety score. Those require reliable, region-specific datasets and validation.
- GPS speed may be missing or inaccurate. Do not interact with the website while driving.
- Citizen photos and reports are unverified until reviewed. The demo admin page has no authentication; do not expose it publicly or use real sensitive citizen data.
- Nominatim, OSRM demo routing, Overpass (not yet integrated), and public OpenStreetMap tiles are community services with usage policies and capacity limits. Do not bulk query, scrape, or treat them as unlimited production APIs. Nominatim requests are user-triggered and spaced by at least 1.1 seconds in this app.
- Browser geolocation requires permission and generally HTTPS or localhost.
- Uploaded photos are stored locally in `backend/uploads`; report metadata is stored in `backend/data/reports.json`.

## Project structure

```text
RoadGuru-AI/
  frontend/        React + Vite user interface
  backend/         Express API and local report storage
  docs/            Project notes
  README.md
```

## Next steps before a public deployment
1. Add secure user/admin authentication and role-based access control.
2. Move uploads and report data to durable, access-controlled storage.
3. Add official, licensed speed-limit and crash datasets with source, date and coverage metadata.
4. Add moderation, privacy/consent, retention and abuse-reporting policies.
5. Replace public demo routing/geocoding services with providers or self-hosted services appropriate for expected traffic.
6. Validate risk rules with road-safety experts and labelled local data before making safety claims.

## Road video AI scan (new)
- Open **Video scan** and upload a short road/dashcam video (MP4, WebM or MOV; up to 3 minutes and 150 MB).
- The browser samples up to 30 frames spread across the video and sends frames to the backend for inference. It does not upload the complete video file.
- To enable detection, create a Roboflow account, obtain an API key, copy `backend/.env.example` to `backend/.env`, and set `ROBOFLOW_API_KEY`. Keep the key only in the backend `.env`; never put it in frontend code or GitHub.
- Default model: `crri-road-pavement-distress-project/3` (CRRI road pavement distress model; reported benchmark metrics on its own dataset are not a guarantee of performance on every road/video). You can change `ROBOFLOW_MODEL_ID` in `backend/.env` if needed.
- Restart `npm run dev` after adding `.env`. Roboflow hosted inference is billed in credits per image; a video scan may use up to 30 image inferences. Check the current plan/credits before scanning long or many videos. Internet access is required.
- The scan samples frames, so the same pothole may be detected in multiple frames. The displayed total is frame-level detections, not a count of unique potholes. It cannot measure depth or establish legal/engineering severity.
- Real-time processing of a moving vehicle's camera stream is a later phase; this prototype analyses an uploaded recording. Do not hold or operate a phone while driving. Record only with a securely mounted, legally permitted camera and review results after stopping.

## APIs and data sources currently used
- OpenStreetMap public tile service via Leaflet for the map (with attribution).
- Nominatim Search API for user-triggered place lookup.
- OSRM public demo routing service for driving route geometry and estimates.
- Open-Meteo forecast API for current weather context near the route origin.
- Browser Geolocation API for location and GPS speed when available.
- RoadGuru's own Express API for local reports and the Roboflow frame-inference proxy.
- Roboflow Serverless Cloud API for optional pothole/road-distress frame inference after the user configures an API key.

Public OpenStreetMap ecosystem services are not unlimited production APIs; follow their usage policies and consider an appropriate provider/self-hosted setup before public launch.


## 3D map view (new)
- Install dependencies using `npm.cmd run install:all` in Windows PowerShell (the `.cmd` form avoids PowerShell's `npm.ps1` execution-policy restriction).
- In Journey Planner or Live Drive Assist, use the **3D** switch to open the MapLibre GL map. **2D** returns to the existing Leaflet/OpenStreetMap map.
- The 3D style is provided by OpenFreeMap Liberty (`https://tiles.openfreemap.org/styles/liberty`). Building extrusions are added when the style exposes compatible building vector data. Terrain uses the public MapLibre demo elevation tiles; if that source is unavailable, the map still displays in tilted 3D with building extrusions where supported.
- MapLibre's built-in navigation controls allow zoom, rotation and pitch. Route line, route endpoints and current GPS position are shown when available.
- An internet connection is required. Public style/elevation services may change availability and have their own usage terms. Keep attribution visible and review provider terms before public/high-traffic deployment.
- 3D terrain/buildings are visual map layers, not authoritative road-condition, elevation-survey or safety data. The existing 2D map remains available as a fallback.


## Traffic-aware route estimates (optional Mapbox setup)

RoadGuru now requests routes through the backend `/api/route` endpoint. If `MAPBOX_ACCESS_TOKEN` is configured, the backend uses Mapbox Directions with the `mapbox/driving-traffic` profile and returns traffic-aware duration and congestion segment summaries. The token stays on the server and is not exposed in frontend code.

1. Create a Mapbox access token with permission to use the Directions API.
2. Copy `backend/.env.example` to `backend/.env` (if you already have a `.env`, keep its existing Roboflow settings).
3. Add `MAPBOX_ACCESS_TOKEN=your_token_here` to `backend/.env`. Do not commit or share this file.
4. Restart the project with `npm.cmd run dev` from the project root.
5. Open Journey Planner and run the route again to fetch a fresh traffic-aware estimate.

If the token is missing or the traffic service cannot be reached, RoadGuru automatically falls back to OSRM and labels the result as a **standard estimate, not live traffic**. Live traffic availability, coverage, freshness and API usage depend on Mapbox and the selected region. This is a route-time aid, not a guarantee; users must follow posted signs and current road instructions.

## Batch 1 update — Precise report geolocation

Citizen hazard reports now support either selecting an exact point on the interactive OpenStreetMap picker or using the browser's current location after the user explicitly clicks **Use current GPS** and grants permission. Coordinates are optional; when supplied, latitude and longitude are validated together and stored as numeric values. The report list displays saved coordinates. Reports remain unverified until reviewed.

The map picker uses OpenStreetMap tiles and includes the required attribution. Browser geolocation requires user permission and works in secure contexts (HTTPS or localhost). If permission is denied or GPS is unavailable, select the point manually on the map.

### Batch 1 files changed
- `frontend/src/App.jsx`
- `frontend/src/style.css`
- `backend/server.js`
- `README.md`

### Batch 1 validation
See `docs/CHANGELOG_BATCH_1.md` for the exact change and verification status.

## Batch 2 – Community Hazard Map

Open **Hazard map** in the navigation to explore citizen-submitted road reports with coordinates. Filter by hazard category and review status. Single reports use status-colored pins; nearby reports are grouped into numbered proximity clusters. Reports without coordinates are not placed on the map. Verified status means the report has been marked Verified in the prototype review workflow; it is not an official government certification.

See `docs/CHANGELOG_BATCH_2.md` for changes and validation status.

## Batch 3 — authentication and review security

The admin review console now requires an administrator/reviewer account. Configure `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` using `backend/.env.example` before the first server start. Citizen registration is exposed at `POST /api/auth/register`; login is `POST /api/auth/login`. Review status changes are role-protected and saved to `backend/data/review-audit.json` with reviewer notes and timestamps. See `docs/CHANGELOG_BATCH_3.md` for setup and prototype limitations.

**Deployment note:** this release still uses JSON files rather than PostgreSQL/PostGIS and uses a localStorage bearer token in the prototype UI. Do not treat it as production-grade identity or database security. Use a managed database and secure HttpOnly-cookie session architecture before handling real citizen information.

### Batch 4 – Video AI improvements
The video scanner groups likely repeated detections across nearby frames and can prepare an editable report draft. Drafts are never submitted automatically; users must review the text, add a location if known, and submit manually. Group counts are heuristic estimates, not confirmed unique hazards.

### Batch 5 – Journey Intelligence
The journey planner now requests route-step instructions, displays a turn-by-turn preview, samples weather at the start/middle/destination, and flags mapped community reports within about 500 m of sampled route points. These are planning aids only: they are not live navigation, complete hazard coverage, or official safety data. See `docs/CHANGELOG_BATCH_5.md`.

### Batch 6 – Verified Road Intelligence
The journey planner now requests curated speed-limit and blackspot records plus nearby facility POIs. Curated records live in `backend/data/verified-road-intelligence.json` and are empty by default; only add records with a traceable authoritative source and verification date. Nearby facilities are queried from OpenStreetMap Overpass and may be incomplete or unavailable. Empty results do not mean a road is hazard-free. See `docs/CHANGELOG_BATCH_6.md`.

### Batch 7 – Safety Insights & Advanced Features
The Safety Insights dashboard summarises community reports, category counts, available route congestion signals and curated speed-limit availability. It also includes clearly labelled demonstration contribution points and driver fatigue guidance. No untrained AI prediction, camera-based drowsiness detection, live traffic-density model, or engineering-grade digital twin is claimed. See `docs/CHANGELOG_BATCH_7.md` for capability boundaries and remaining work.

## Batch 8 — Complete Integration & Safety Utilities
- Added English/Hindi/Marathi browser voice safety guidance and persistent language selection.
- Added emergency 112 dialler links and browser Print / Save as PDF for the Safety Insights dashboard.
- Added service-worker app-shell caching with online/offline status messaging. Live APIs, maps, weather, AI, and report submission still require internet.
- See `docs/CHANGELOG_BATCH_8.md` for limitations and verification notes.

## Final integration QA (Batch 9)

See [`docs/FINAL_INTEGRATION_QA_REPORT.md`](docs/FINAL_INTEGRATION_QA_REPORT.md) for the cumulative Batch 1–8 verification results, outstanding security/data/model requirements, and release decision. The current package is **not yet production-ready**: frontend build and browser end-to-end tests remain pending, and PostgreSQL/PostGIS plus production-grade report ownership/security are not implemented.

## Batch 10 — PostgreSQL/PostGIS migration foundation
A PostGIS schema and repeatable JSON-to-PostgreSQL import utility are included under `backend/migrations/`. Configure `DATABASE_URL` in `backend/.env`, install backend dependencies, then run `npm run migrate --prefix backend` from the project root. This is a migration foundation only: the live API still uses the JSON prototype store until the storage adapter is integrated and verified. Never commit `.env` or share database credentials. See `docs/CHANGELOG_BATCH_10.md`.

## Batch 11 – PostgreSQL report storage

Batch 11 adds optional PostgreSQL/PostGIS-backed report persistence, owner IDs for authenticated submissions, the authenticated `/api/my/reports` endpoint, and PostgreSQL-backed reviewer status/audit operations. Configure `DATABASE_URL`, apply `backend/migrations/001_initial_postgis.sql`, and verify `/api/health` reports PostgreSQL + PostGIS connected. If the database is unavailable, the server deliberately falls back to the JSON prototype store. User authentication storage remains JSON in this batch; see `docs/CHANGELOG_BATCH_11.md` for limitations.

## Batch 12 — PostgreSQL identity & citizen report privacy

When PostgreSQL/PostGIS is connected, citizen and administrator accounts are now read/written in the `users` table. Legacy `users.json` accounts are imported at startup. The frontend includes citizen registration/sign-in and a **My reports** view. New report submissions require a citizen session. Report visibility is scoped: administrators/reviewers see all reports, signed-in citizens see their own reports, and signed-out visitors see only verified reports. Apply the existing PostGIS migration before enabling `DATABASE_URL`; configure `JWT_SECRET` and administrator bootstrap credentials in the backend `.env`. Older reports without an owner remain unassigned. This prototype still needs production session, upload, CORS, and rate-limit hardening. See `docs/CHANGELOG_BATCH_12.md`.


## Batch 13 — API security hardening

Configure `FRONTEND_ORIGINS` in `backend/.env` or the backend hosting environment as a comma-separated list of exact frontend origins. The checked-in example allows only local Vite development origins. Batch 13 adds API rate limiting, security headers, tighter JSON limits, and image signature validation for uploads. See `docs/CHANGELOG_BATCH_13.md` and `docs/VERIFICATION_BATCH_13.md`.

## Batch 14 — Administration review triage
The admin/reviewer console now shows a transparent rule-based complaint triage queue and summary counts. The protected `GET /api/admin/dashboard` endpoint provides the same overview for trusted admin integrations. Triage is an aid for ordering human review only; it is not an AI accident prediction or an official road-risk assessment. See `docs/CHANGELOG_BATCH_14.md` for rules and verification limits.

### Batch 15 — Citizen notifications and report timelines
- Authenticated citizens can request their own report timeline at `GET /api/my/reports/:id/timeline`.
- Authenticated citizens can request status-update notifications at `GET /api/my/notifications`.
- Both endpoints are owner-scoped. The notification feed is generated from reviewed report statuses; it is not push/email/SMS delivery.

## Batch 17 — Safety reports and exports
- Safety Insights can generate a journey safety report through the browser print dialog (choose Save as PDF).
- Citizen My Reports includes a printable complaint receipt for each submitted report.
- Admin/reviewer dashboard includes CSV export for the reports currently loaded.
- The journey indicator is illustrative only; missing data is not evidence of a safe road.

## Batch 18 — Notifications

Citizen accounts may optionally store a mobile number. Reviewer status changes can trigger email via SMTP and SMS via Fast2SMS when configured in `backend/.env`; see `backend/.env.example` and `docs/CHANGELOG_BATCH_18.md`. The Citizen Notification Center shows owner-scoped in-app status updates. Provider credentials are not included. Email/SMS delivery was not live-tested in this build.

### Batch 19 — Emergency assistance and Brevo

Emergency contact and SOS APIs are available for authenticated citizens. Admin/reviewers can review SOS events. These endpoints record events only; they do not place emergency calls or dispatch help. In India, call **112** directly for an immediate emergency.

For report-status email, Brevo is preferred: set `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` in `backend/.env` (and optionally `BREVO_SENDER_NAME`). If Brevo is not configured, the existing SMTP settings remain available as a fallback. Never commit `.env` or share provider secrets in chat.

## Batch 20 — Emergency Assistance UI
- Open **Emergency help** after signing in with a citizen account to manage up to five trusted contacts, call saved contacts, record an SOS event with optional GPS coordinates, and review SOS history.
- The page provides a direct `tel:112` link. Recording an event does not call 112, dispatch responders, or automatically notify contacts.
- Browser GPS requires permission and HTTPS (or localhost); an SOS event may still be recorded if GPS is unavailable.
- See `docs/CHANGELOG_BATCH_20.md` and `docs/VERIFICATION_BATCH_20.md`.

## Batch 21 — Emergency Contact Alerts

Citizens can request an alert to their saved emergency contacts from an SOS history item. The backend checks SOS ownership, then attempts SMS delivery through Fast2SMS and sends a Brevo confirmation email to the account owner when configured. Set `FAST2SMS_API_KEY` (and any required approved sender configuration) plus `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` in `backend/.env`. Delivery is provider-dependent; this feature does not contact emergency services or provide continuous live tracking. Call 112 for immediate emergencies.

## Batch 22 — Emergency Response Dashboard

Administrators and reviewers now have a **SOS response** page to review recorded SOS events, open the one-time GPS snapshot on a map, add an internal response note, and update the event status (acknowledged, responding, resolved, or false alarm). The page is role-restricted and uses the existing authenticated admin SOS endpoint plus a new status-update endpoint. This is internal event tracking only: it is not continuous live tracking, an emergency dispatch system, or a replacement for calling 112. For PostgreSQL deployments, apply `backend/migrations/002_emergency_admin_note.sql` before using persistent admin notes. See `docs/CHANGELOG_BATCH_22.md` and `docs/VERIFICATION_BATCH_22.md`.


## Batch 23 – Emergency SOS Audit Trail
- Administrative SOS status and note changes are recorded with actor and timestamp.
- Admin/reviewer dashboard can inspect per-event status history and export SOS event records as CSV.
- See `docs/CHANGELOG_BATCH_23.md` and `docs/VERIFICATION_BATCH_23.md`.

## Batch 24 — Emergency response assignment
The administrator/reviewer Emergency Response Dashboard now supports manual responder/team assignment, High/Medium/Normal priority, optional follow-up date/time and internal assignment notes. These are coordination records only; they do not dispatch emergency responders or trigger automatic escalation. PostgreSQL deployments can apply `backend/migrations/004_emergency_response_assignment.sql`; startup schema setup also adds the columns. SOS CSV export includes these fields.
See `docs/CHANGELOG_BATCH_24.md` and `docs/VERIFICATION_BATCH_24.md`.

### Batch 25 — SOS Follow-up Monitor
The Emergency Response Dashboard now shows overdue follow-ups, follow-ups due within 24 hours, and open SOS events without an assigned responder. These are in-app indicators based on saved assignment data; they do not send external alerts or dispatch emergency responders. See `docs/CHANGELOG_BATCH_25.md` and `docs/VERIFICATION_BATCH_25.md`.

## Batch 26 — SOS dashboard controls
The admin SOS response dashboard now supports searching loaded events, filtering by status and priority, and sorting by newest, oldest or priority. Controls operate on the latest events loaded by the existing endpoint; live browser/database verification remains pending. See `docs/CHANGELOG_BATCH_26.md` and `docs/VERIFICATION_BATCH_26.md`.


## Batch 27 – Citizen SOS False-Alarm Closure

Citizens can close an accidental SOS record as a false alarm. The API checks event ownership, prevents changes to already closed events, and writes the status transition to the existing SOS audit trail. This changes only the RoadGuru record; it does not cancel or contact external emergency services. See `docs/CHANGELOG_BATCH_27.md` and `docs/VERIFICATION_BATCH_27.md`.

### Batch 28 – AI capability readiness

The backend exposes `GET /api/ai/capabilities` so the app/operator can distinguish configured road-damage video inference from planned AI capabilities and data-dependent intelligence. This endpoint reports configuration only; it does not validate accuracy or imply that unavailable data means a road is safe. See `docs/CHANGELOG_BATCH_28.md` and `docs/VERIFICATION_BATCH_28.md`.

### Batch 29 — Road damage visual triage

The uploaded-video Roboflow scan now labels each returned frame detection with a transparent **visual triage estimate** (Low / Medium / High), based on model confidence and relative bounding-box area. Grouped detections display the strongest band observed. This is only a prioritisation hint: it does not measure pothole depth, structural integrity, or crash probability, and must be confirmed by a person. The existing Roboflow backend configuration remains unchanged. See `docs/CHANGELOG_BATCH_29.md` and `docs/VERIFICATION_BATCH_29.md`.


## Batch 30 — Report assistance

The citizen report form now offers transparent rule-based category suggestions and possible-duplicate checks. These are review aids only; they do not block submissions, merge records, or claim trained AI accuracy. See `docs/CHANGELOG_BATCH_30.md` and `docs/VERIFICATION_BATCH_30.md`.

## Batch 31 — 3D community hazard overlay

The existing MapLibre 3D map now plots geolocated community road reports with distinct Verified vs Unverified/Pending marker colours, click details, and a compact legend. The overlay is also available in the compact 3D GPS map. The existing Leaflet 2D map remains the fallback. These are citizen reports, not official road inspections or a sensor-fed digital twin. See `docs/CHANGELOG_BATCH_31.md` and `docs/VERIFICATION_BATCH_31.md`.


## Batch 32 — Weather & Visibility Safety Mode

Route analysis now samples weather code, visibility and humidity as well as temperature, rain and wind. A three-point advisory panel labels conditions Normal, Caution, High or Unknown and gives fog, rain, thunderstorm and wind precautions. This is informational rule-based guidance, not an official warning or safe-speed calculation. See `docs/CHANGELOG_BATCH_32.md` and `docs/VERIFICATION_BATCH_32.md`.


## Batch 33 — Dynamic Speed Advisory

The live drive assist now combines only explicitly verified, coordinate-backed curated speed-limit records with current weather and nearby verified community hazard signals. If a verified limit is not available, it says so and asks drivers to follow posted signs; it never infers a numeric limit. This prototype is not a certified speedometer or safe-speed model. See `docs/CHANGELOG_BATCH_33.md` and `docs/VERIFICATION_BATCH_33.md`.

## Batch 34 — Safest Route Comparison

When a routing provider returns alternatives, RoadGuru AI compares them using verified community hazard reports near three sampled points and available traffic congestion signals. The highest illustrative comparison score is selected by default, and users can switch alternatives. This is not a validated crash-risk model; sparse samples and missing data must not be interpreted as proof of safety.

### Batch 35 – Blind Curve & Blackspot Alerts
The Safety Insights dashboard now surfaces verified curated blackspots and verified community reports describing blind/sharp curves near sampled route points or the current GPS position. Coverage is limited to approximately 1 km around route start/midpoint/end samples (or the current GPS point). Empty results do not mean a road is safe. Community reports are not official crash blackspot declarations. See `docs/CHANGELOG_BATCH_35.md` and `docs/VERIFICATION_BATCH_35.md`.


## Batch 36 – Traffic Density Intelligence
The journey planner now displays provider-sourced traffic segment counts and coverage when traffic annotations are returned. If traffic data is unavailable, it is labelled unavailable; the app does not infer congestion.

## Batch 37 – Accident Risk Intelligence

The Safety Insights dashboard now includes an evidence-based awareness summary from available weather, verified community hazard samples and routing-provider traffic annotations. It deliberately avoids numeric crash probabilities; insufficient data is shown as unknown, not safe.


## Batch 38 — Driver Fatigue Safety Foundation

Adds an optional local camera preview and voluntary fatigue self-check-in. No video is uploaded or analysed. Automatic drowsiness detection remains unimplemented until a dedicated evaluated model and privacy-reviewed on-device inference pipeline are supplied. See `docs/CHANGELOG_BATCH_38.md` and `docs/VERIFICATION_BATCH_38.md`.

## Batch 39 — Traffic camera AI integration
The Traffic Camera AI page accepts one still image and calls `/api/traffic/analyze-frame`. Configure a dedicated vehicle detection model using `TRAFFIC_ROBOFLOW_API_KEY` and `TRAFFIC_ROBOFLOW_MODEL_ID` in `backend/.env`. Do not use the road-damage model for traffic detection. This is not live CCTV or calibrated traffic flow analysis; object-count density bands are heuristic only. See `docs/CHANGELOG_BATCH_39.md` and `docs/VERIFICATION_BATCH_39.md`.


## Batch 40 — Road Safety Signal Fusion
A new Road Safety Fusion page combines currently available road-video damage, traffic annotation, weather and verified community-hazard signals with explicit coverage labels. This is transparent aggregation, not a trained fusion model or crash prediction. See `docs/CHANGELOG_BATCH_40.md` and `docs/VERIFICATION_BATCH_40.md`.


## Batch 41 — Offline Safety Kit

Open **Offline safety** to save a compact journey route snapshot locally, review offline report draft count, access India emergency number 112, copy the last available GPS coordinates, and follow a low-network travel checklist. This does not provide offline map tiles or turn-by-turn navigation.


## Batch 42 — Two-Model Road Scene Analysis

The Traffic Camera Analysis page now offers **Combined road scene scan**. It sends one compressed still image to the road-damage model (`ROBOFLOW_API_KEY` / `ROBOFLOW_MODEL_ID`) and the separate vehicle model (`TRAFFIC_ROBOFLOW_API_KEY` / `TRAFFIC_ROBOFLOW_MODEL_ID`). Each result is reported independently, including partial configuration/provider failures. This is not a trained fusion model, collision-risk estimate, or live CCTV analysis. Both providers may receive the image; avoid identifiable faces and number plates unless there is a lawful basis. See `docs/CHANGELOG_BATCH_42.md` and `docs/VERIFICATION_BATCH_42.md`.

### AI model confidence controls (Batch 43)
Set `ROAD_DAMAGE_CONFIDENCE_THRESHOLD` and `TRAFFIC_CONFIDENCE_THRESHOLD` in `backend/.env` (default `0.35`, accepted range `0.05`–`0.95`). The scene scan reports average and confidence-band counts per model. These are model scores, not calibrated probabilities; choose thresholds only after validation on representative labelled images.


## Batch 44 — Citizen Safety Rewards

Citizens can view server-calculated demonstration points and milestones. Only reviewer-verified reports count (25 points each); pending/rejected reports and offline drafts do not. Points are not redeemable, transferable or cash-valued. See `docs/CHANGELOG_BATCH_44.md`.

## Batch 46 — Road Digital Twin Layer Controls

The 3D community-hazard map now supports toggling verified hazards, pending/unverified reports, the planned route, and the current GPS marker. Report markers can be filtered to all dates or the last 7, 30, or 90 days. These are visualization filters over citizen-submitted data, not an official asset survey or engineering-grade digital twin. See `docs/CHANGELOG_BATCH_46.md` and `docs/VERIFICATION_BATCH_46.md`.

## Batch 47 — Final integration handoff

The consolidated provider/environment setup checklist is in `docs/API_CONFIGURATION_BATCH_47.md`. The final manual QA, run commands, privacy/safety constraints and release gates are in `docs/FINAL_HANDOFF_BATCH_47.md`.

**Release status:** integration candidate only; not approved for production until clean install, frontend build, browser/API tests, database/security review and deployment smoke tests pass.

## LIVE LINK : https://roadguru-ai-1.onrender.com
