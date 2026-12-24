import React, { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
const TERRAIN_URL = 'https://demotiles.maplibre.org/terrain-tiles/tiles.json';

export default function Map3D({ points, route, position, reports = [], compact = false }) {
  const [showVerified, setShowVerified] = useState(true);
  const [showPending, setShowPending] = useState(true);
  const [showRoute, setShowRoute] = useState(true);
  const [showGps, setShowGps] = useState(true);
  const [timeWindow, setTimeWindow] = useState('all');
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const routeRef = useRef(route);
  const positionRef = useRef(position);
  const reportsRef = useRef(reports);
  routeRef.current = route;
  positionRef.current = position;
  reportsRef.current = reports;
  const visibleReports = useMemo(() => {
    const cutoff = timeWindow === 'all' ? 0 : Date.now() - Number(timeWindow) * 86400000;
    return reports.filter(report => {
      const status = String(report.status || '').toLowerCase();
      const verified = status === 'verified';
      if (verified && !showVerified) return false;
      if (!verified && !showPending) return false;
      if (cutoff && (!report.createdAt || !Number.isFinite(Date.parse(report.createdAt)) || Date.parse(report.createdAt) < cutoff)) return false;
      return true;
    });
  }, [reports, showVerified, showPending, timeWindow]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const initial = positionRef.current
      ? [positionRef.current.lon, positionRef.current.lat]
      : points?.length ? [points[0][1], points[0][0]] : [78.9629, 20.5937];

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: STYLE_URL,
      center: initial,
      zoom: compact ? 13 : 5,
      pitch: 58,
      bearing: -18,
      antialias: true,
      attributionControl: true
    });
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');

    map.on('load', () => {
      // Add 3D building extrusions when the selected vector style exposes building footprints.
      try {
        const style = map.getStyle();
        const vectorSource = Object.entries(style.sources || {}).find(([, source]) => source.type === 'vector');
        const labelLayer = (style.layers || []).find(layer => layer.type === 'symbol');
        if (vectorSource && !map.getLayer('roadguru-3d-buildings')) {
          map.addLayer({
            id: 'roadguru-3d-buildings',
            source: vectorSource[0],
            'source-layer': 'building',
            type: 'fill-extrusion',
            minzoom: 14,
            paint: {
              'fill-extrusion-color': '#b9c9dc',
              'fill-extrusion-height': ['coalesce', ['get', 'render_height'], ['get', 'height'], 8],
              'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0],
              'fill-extrusion-opacity': 0.82
            }
          }, labelLayer?.id);
        }
      } catch (error) {
        console.info('3D building layer is unavailable in the current map style.', error);
      }

      // Terrain is optional: if the public elevation demo is unavailable, buildings and camera tilt still work.
      try {
        if (!map.getSource('roadguru-terrain')) {
          map.addSource('roadguru-terrain', { type: 'raster-dem', url: TERRAIN_URL, tileSize: 256 });
          map.setTerrain({ source: 'roadguru-terrain', exaggeration: 1.15 });
        }
      } catch (error) {
        console.info('Terrain tiles are unavailable; continuing with 3D buildings.', error);
      }
      addHazardLayers(map, reportsRef.current);
      updateRoute(map, routeRef.current);
      updateGps(map, positionRef.current);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // The map instance is intentionally created once; live data is applied by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const apply = () => {
      updateRoute(map, showRoute ? route : null);
      if (showRoute && route?.coords?.length > 1) {
        const bounds = new maplibregl.LngLatBounds();
        route.coords.forEach(([lat, lon]) => bounds.extend([lon, lat]));
        map.fitBounds(bounds, { padding: compact ? 45 : 70, maxZoom: 15, duration: 700 });
      }
    };
    if (map.isStyleLoaded()) apply();
    else map.once('load', apply);
  }, [route, compact, showRoute]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const apply = () => updateHazards(map, visibleReports);
    if (map.isStyleLoaded()) apply();
    else map.once('load', apply);
  }, [visibleReports]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const apply = () => { if (showGps && position) updateGps(map, position); else if (map._roadguruGpsMarker) { map._roadguruGpsMarker.remove(); map._roadguruGpsMarker = null; } };
    if (map.isStyleLoaded()) apply();
    else map.once('load', apply);
  }, [position, showGps]);

  const mappedHazards = visibleReports.filter(r => Number.isFinite(Number(r.latitude ?? r.lat)) && Number.isFinite(Number(r.longitude ?? r.lon)));
  return <div className={compact ? 'roadguru-map3d-wrap compact' : 'roadguru-map3d-wrap'}><div className="roadguru-3d-controls" role="group" aria-label="Digital twin map layers"><b>Road digital twin layers</b><label><input type="checkbox" checked={showVerified} onChange={e=>setShowVerified(e.target.checked)}/> Verified hazards</label><label><input type="checkbox" checked={showPending} onChange={e=>setShowPending(e.target.checked)}/> Pending / other reports</label><label><input type="checkbox" checked={showRoute} onChange={e=>setShowRoute(e.target.checked)}/> Route</label><label><input type="checkbox" checked={showGps} onChange={e=>setShowGps(e.target.checked)}/> My GPS</label><select aria-label="Hazard report time window" value={timeWindow} onChange={e=>setTimeWindow(e.target.value)}><option value="all">All dates</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></div><div ref={containerRef} className={compact ? 'roadguru-map3d compact' : 'roadguru-map3d'} aria-label="Interactive 3D road safety map with filterable community hazard markers" /><div className="roadguru-3d-legend"><b>Visible community hazards · {mappedHazards.length}</b><span><i className="verified"/> Verified</span><span><i className="unverified"/> Unverified / pending</span><small>Community reports only; not an official road asset survey or live engineering digital twin. Time filters use report submission dates.</small></div></div>;
}

function hazardFeatureCollection(reports = []) {
  const features = reports.filter(r => Number.isFinite(Number(r.latitude ?? r.lat)) && Number.isFinite(Number(r.longitude ?? r.lon)) && Math.abs(Number(r.latitude ?? r.lat)) <= 90 && Math.abs(Number(r.longitude ?? r.lon)) <= 180).map(r => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [Number(r.longitude ?? r.lon), Number(r.latitude ?? r.lat)] },
    properties: { category: String(r.category || 'Road hazard').slice(0, 80), status: String(r.status || 'Unverified').slice(0, 40), createdAt: String(r.createdAt || '') }
  }));
  return { type: 'FeatureCollection', features };
}

function addHazardLayers(map, reports) {
  const id = 'roadguru-community-hazards';
  if (!map.getSource(id)) map.addSource(id, { type: 'geojson', data: hazardFeatureCollection(reports) });
  if (!map.getLayer(`${id}-circles`)) map.addLayer({
    id: `${id}-circles`, type: 'circle', source: id,
    paint: {
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 4, 14, 9],
      'circle-color': ['match', ['downcase', ['get', 'status']], 'verified', '#16a36a', '#e59a22'],
      'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2,
      'circle-opacity': 0.92
    }
  });
  if (!map._roadguruHazardClickBound) {
    map.on('click', `${id}-circles`, event => {
      const feature = event.features?.[0];
      if (!feature) return;
      const p = feature.properties || {};
      new maplibregl.Popup({ offset: 10 }).setLngLat(event.lngLat)
        .setHTML(`<strong>${escapePopup(p.category)}</strong><br/>Status: ${escapePopup(p.status)}<br/><small>Community report · not an official inspection</small>`).addTo(map);
    });
    map.on('mouseenter', `${id}-circles`, () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', `${id}-circles`, () => { map.getCanvas().style.cursor = ''; });
    map._roadguruHazardClickBound = true;
  }
  updateHazards(map, reports);
}

function updateHazards(map, reports) {
  const source = map.getSource('roadguru-community-hazards');
  if (source) source.setData(hazardFeatureCollection(reports));
}

function escapePopup(value) {
  return String(value ?? '').replace(/[&<>\"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' }[ch]));
}

function updateRoute(map, route) {
  const id = 'roadguru-route';
  const data = {
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: route?.coords?.map(([lat, lon]) => [lon, lat]) || [] },
    properties: {}
  };
  if (map.getSource(id)) {
    map.getSource(id).setData(data);
  } else if (map.isStyleLoaded()) {
    map.addSource(id, { type: 'geojson', data });
    map.addLayer({
      id: `${id}-line`, type: 'line', source: id,
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#2878f0', 'line-width': 5, 'line-opacity': 0.95 }
    });
  }
  if (map._roadguruRouteMarkers) {
    map._roadguruRouteMarkers.forEach(marker => marker.remove());
    map._roadguruRouteMarkers = [];
  }
  if (route?.from && route?.to) {
    const makePin = (label, className) => {
      const el = document.createElement('div');
      el.className = `roadguru-route-pin ${className}`;
      el.title = label;
      return new maplibregl.Marker({ element: el }).setPopup(new maplibregl.Popup({ offset: 16 }).setText(label));
    };
    map._roadguruRouteMarkers = [
      makePin('Starting point', 'start').setLngLat([route.from.lon, route.from.lat]).addTo(map),
      makePin('Destination', 'destination').setLngLat([route.to.lon, route.to.lat]).addTo(map)
    ];
  }
}

function updateGps(map, position) {
  if (!position) return;
  const lngLat = [position.lon, position.lat];
  if (!map._roadguruGpsMarker) {
    const el = document.createElement('div');
    el.className = 'roadguru-gps-dot';
    map._roadguruGpsMarker = new maplibregl.Marker({ element: el })
      .setLngLat(lngLat).setPopup(new maplibregl.Popup({ offset: 18 }).setText('Current GPS position'))
      .addTo(map);
  } else {
    map._roadguruGpsMarker.setLngLat(lngLat);
  }
}
