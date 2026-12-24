# RoadGuru AI — Prototype scope

## Goal
A practical road-safety awareness web prototype focused on rural roads and highways.

## Current working scope
- Plan a journey and display an OSRM driving route on an OpenStreetMap map.
- Retrieve optional weather context from Open-Meteo.
- Read device location and speed when browser GPS makes them available.
- Accept community hazard reports and optional photo evidence.
- Store submissions locally and allow a demo reviewer to update report status.

## Data integrity rules
- Never treat missing information as proof that no hazard exists.
- Never fabricate speed limits, crash counts, hospital/school locations or risk scores.
- Clearly label user-submitted evidence as unverified until reviewed.
- Distinguish prototype information from official or legally enforceable information.

## Later development candidates
- Road feature/POI retrieval through carefully rate-limited Overpass queries.
- Verified official speed-limit and crash-history datasets.
- Transparent, explainable risk scoring after data validation.
- Secure admin authentication, citizen accounts, audit trail and durable database.
- Carefully tested hands-free voice warnings and hazard proximity notifications.

## Road video scan (prototype phase)
A user can upload a short recorded road video. The browser samples frames every two seconds and sends each frame to the backend. The backend can proxy image inference to a configured Roboflow Serverless Cloud model. The current default model is CRRI Road Pavement Distress Project version 3. Model detections are frame-level and may repeat the same physical pothole across adjacent frames. The feature is an experimental screening aid, not a certified road-condition measurement or live in-car alert system. Depth and engineering severity require additional sensing/validation.

Live camera streaming is intentionally a later phase; managed camera streaming requires a different deployment workflow and reliable network/hardware conditions.
