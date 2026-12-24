# RoadGuru AI — Batch 47 Final Handoff

## What this batch delivers

- One consolidated provider/environment-variable inventory in `API_CONFIGURATION_BATCH_47.md`.
- A final integration checklist covering setup, security, AI/data validity, browser workflows, offline behavior and deployment readiness.
- Release status and known limitations are explicit; this handoff does not claim that unrun browser, provider or production tests passed.

## Local setup and run

From the project root:

```bash
npm run install:all
```

Create `backend/.env` from `backend/.env.example`, set required authentication/admin values, then:

```bash
npm run dev
```

Frontend Vite and backend development server are started together by the root script. Confirm actual local ports in terminal output and frontend API configuration before testing.

Production frontend build:

```bash
npm run build
```

Backend production start:

```bash
npm start
```

## Final manual QA checklist

- [ ] Install dependencies from a clean checkout; no committed `node_modules` or secrets.
- [ ] Frontend production build completes without warnings/errors that block release.
- [ ] Citizen registration/login, invalid credentials and token expiry.
- [ ] Citizen report create, photo upload, GPS/map picker, My Reports and timeline ownership.
- [ ] Anonymous users see only verified public reports; reviewer/admin routes reject citizens.
- [ ] Review status changes and audit history persist correctly.
- [ ] Rewards are calculated only from verified reports and remain clearly non-redeemable demo points.
- [ ] Admin maintenance dashboard and CSV export show accurate, permission-scoped records.
- [ ] Route alternatives, traffic coverage, weather, verified speed-limit and blackspot unknown states.
- [ ] Road-damage and vehicle AI work independently; test configured, unconfigured, provider error and malformed response cases.
- [ ] Camera preview and fatigue check-in stop cleanly; do not describe preview/manual check-in as automatic drowsiness detection.
- [ ] SOS dialler behavior and emergency contact workflows; confirm no false claim of automatic dispatch.
- [ ] English/Hindi/Marathi labels and voice behavior on supported browsers.
- [ ] PDF print, CSV export and mobile layouts.
- [ ] Offline reload, cached app shell, saved drafts and reconnection/sync; verify maps, weather and AI are labelled unavailable offline.
- [ ] Verify keyboard accessibility, contrast, loading states, empty states and network failures.
- [ ] Test on supported desktop and Android mobile browsers; capture logs and screenshots.
- [ ] PostgreSQL/PostGIS migration, backup/restore, concurrency and data ownership before production database cutover.
- [ ] HTTPS, CORS origins, rate limits, upload limits, secret rotation, monitoring and provider quotas.

## Safety, privacy and data integrity

- AI outputs are assistive signals, not certified road inspections or calibrated accident probabilities.
- No official speed limit, blackspot or crash history should be inferred from missing data.
- Camera uploads to external inference providers require informed consent and privacy review; avoid unnecessary faces and number plates.
- Citizen reports are not official government complaints/e-challans unless a formal integration is separately established.
- SOS does not dispatch emergency services automatically. Users must contact emergency services directly.
- Offline app-shell caching is not equivalent to offline maps, routing, live weather or AI inference.

## Release decision

**NOT YET APPROVED FOR PRODUCTION.** This batch consolidates handoff/configuration guidance and a manual QA plan. Production readiness requires a clean dependency install, successful frontend build, full browser/API tests, database/security review, provider validation and deployment smoke tests. Do not claim those tests are complete until their results are recorded.
