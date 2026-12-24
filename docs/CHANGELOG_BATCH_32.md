# Batch 32 — Weather & Visibility Safety Mode

- Expanded the existing Open-Meteo route sampling request to include current weather code, relative humidity and visibility, alongside temperature, precipitation and wind speed.
- Added a route weather safety panel for Start, Mid-route and Destination samples.
- Added transparent rule-based states: Normal, Caution, High and Unknown. Fog/low visibility, rain, thunderstorms and strong winds produce contextual driving precautions.
- Missing weather readings remain Unknown and never become a Normal/clear status.
- No new API key or provider account is required; the existing Open-Meteo public endpoint is used.

## Safety and data boundaries

- This is advisory guidance based on sampled current weather, not an official weather warning, calibrated hazard forecast or dynamic speed-limit recommendation.
- Weather is sampled at up to three route points; local conditions between points may differ and can change quickly.
- Thresholds are conservative product heuristics, not validated safety thresholds. Drivers must follow official alerts, road signs and local authority instructions.
- Live weather requires internet access; offline mode does not provide current weather.
