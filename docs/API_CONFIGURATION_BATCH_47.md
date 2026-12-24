# RoadGuru AI — Consolidated API & Environment Configuration

This checklist consolidates the environment variables present in `backend/.env.example`. Create `backend/.env` locally; never commit it or paste secret values into chat.

## Required for a secure local backend

| Variable | Purpose | Required |
|---|---|---|
| `JWT_SECRET` | Signs authentication tokens; use a random secret of at least 32 characters | Yes |
| `ADMIN_EMAIL` | First administrator account bootstrap | Yes |
| `ADMIN_PASSWORD` | Strong initial administrator password | Yes |
| `FRONTEND_ORIGINS` | Exact allowed frontend origins, comma-separated | Yes; set correctly for deployment |

## Optional external integrations

| Variable(s) | Provider / purpose | Notes |
|---|---|---|
| `MAPBOX_ACCESS_TOKEN` | Mapbox traffic-aware routing | Without traffic annotations, standard OSRM routing may be used; live traffic is unavailable. |
| `ROBOFLOW_API_KEY`, `ROBOFLOW_MODEL_ID` | Roboflow road-damage model | Confirm model ownership, task type, version and class labels. |
| `TRAFFIC_ROBOFLOW_API_KEY`, `TRAFFIC_ROBOFLOW_MODEL_ID` | Separate Roboflow vehicle-detection model | Do not reuse the road-damage model ID. |
| `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME` | Brevo transactional email | Verify sender/domain and provider account limits. |
| `FAST2SMS_API_KEY`, `FAST2SMS_SENDER_ID` | Fast2SMS SMS | Optional; verify DLT/template and account requirements for India. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP email fallback | Configure only if using SMTP instead of/in addition to Brevo. |
| `DATABASE_URL`, `PGSSLMODE` | PostgreSQL/PostGIS storage/migration | Provision Postgres with PostGIS, apply migrations, back up data and test before production. |
| `ROAD_DAMAGE_CONFIDENCE_THRESHOLD`, `TRAFFIC_CONFIDENCE_THRESHOLD` | AI detection thresholds | Optional numeric values from 0.05 to 0.95; default 0.35. Tune only with a validation set. |

Open-Meteo currently does not require an API key for the implemented public forecast endpoint. OSM/Overpass and map tile services have their own usage policies, attribution and availability limits; do not assume unlimited production usage.

## Safe setup sequence

1. Copy `backend/.env.example` to `backend/.env`.
2. Generate a unique `JWT_SECRET` and set a strong `ADMIN_PASSWORD`.
3. Set exact local `FRONTEND_ORIGINS` first; later replace with the deployed HTTPS origin.
4. Add provider credentials only for integrations you have provisioned and tested.
5. Keep `.env` out of Git. Rotate any key that has been exposed.
6. Start with local/demo data. Configure and verify PostgreSQL migration before relying on persistent production records.

Do not enable safety-critical claims solely because a provider key is present. Validate model quality, data coverage, licensing, privacy and failure behavior first.
