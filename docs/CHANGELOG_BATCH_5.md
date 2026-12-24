# Batch 5 – Journey Intelligence

## Added
- Route planning requests now ask routing providers for route steps.
- Route response includes provider instruction text and distance for each step.
- Planner displays a turn-by-turn route preview when the provider returns steps.
- Planner samples start, midpoint and destination for weather context through Open-Meteo.
- Planner checks saved, coordinate-bearing community reports within approximately 500 metres of those sampled route points and labels them as community reports (not necessarily verified).

## Limitations
- Hazard matching uses three sampled route points, not every metre of the route; a hazard between samples can be missed.
- Weather is sampled at three points, not continuously along the road, and depends on Open-Meteo availability.
- Directions are a static preview, not live voice navigation or rerouting.
- No official speed limits, crash records, or government blackspots are introduced.
- Mapbox/OSRM route provider coverage and API availability apply.
