# Batch 28 – AI Capability Readiness Registry

- Added `GET /api/ai/capabilities` to report the configuration/readiness of each planned AI capability without exposing credentials.
- Distinguishes the currently integrated Roboflow road-damage video model from planned accident-risk, drowsiness and traffic-density models.
- Identifies blackspot/curve intelligence as dependent on curated authoritative data.
- The endpoint explicitly warns that configuration is not evidence of model accuracy or safety.
- No new API key is required for the registry endpoint. Existing road-damage inference still requires `ROBOFLOW_API_KEY`.
