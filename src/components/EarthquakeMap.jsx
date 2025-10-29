import React from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Color scale by magnitude
function colorByMag(mag) {
  if (mag == null) return '#888';
  if (mag < 2) return '#4ade80';     // green (small)
  if (mag < 4.5) return '#f5a623';   // orange (medium)
  return '#ff4d4d';                  // red (strong)
}

// Size scale by magnitude
function radiusByMag(mag) {
  if (mag == null) return 4;
  return Math.max(4, Math.min(20, mag * 3));
}

function formatTime(epochMs) {
  try {
    return new Date(epochMs).toLocaleString();
  } catch {
    return 'Unknown time';
  }
}

export default function EarthquakeMap({ features = [] }) {
  const center = [20, 0];
  const zoom = 2;

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ height: '70vh', width: '100%' }}>
        <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
          />
          {features.map((f) => {
            const coords = f?.geometry?.coordinates; // [lon, lat, depth]
            if (!coords || coords.length < 2) return null;
            const [lon, lat, depth] = coords;
            const mag = f?.properties?.mag;
            const place = f?.properties?.place;
            const time = f?.properties?.time;
            const id = f?.id || `${lat}-${lon}-${time}`;
            const color = colorByMag(mag);
            const radius = radiusByMag(mag);

            return (
              <CircleMarker
                key={id}
                center={[lat, lon]}
                radius={radius}
                pathOptions={{ color, fillColor: color, fillOpacity: 0.7, weight: 1 }}
              >
                <Popup>
                  <div style={{ minWidth: 220 }}>
                    <div style={{ fontWeight: 600 }}>Magnitude: {mag ?? 'N/A'}</div>
                    <div>{place ?? 'Unknown location'}</div>
                    <div>Depth: {depth ?? 'N/A'} km</div>
                    <div>Time: {formatTime(time)}</div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>

      {/* Legend */}
      <div
        style={{
          position: 'absolute',
          bottom: 12,
          right: 12,
          zIndex: 400,
          background: 'rgba(255,255,255,.92)',
          border: '1px solid #e5eaf5',
          borderRadius: 10,
          padding: '8px 10px',
          fontSize: 12,
          color: '#333',
          boxShadow: '0 8px 18px rgba(50, 90, 160, .15)',
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Magnitude</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
          <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
          <span>Small &lt; 2</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
          <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#f5a623', display: 'inline-block' }} />
          <span>Medium 2–4.5</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
          <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#ff4d4d', display: 'inline-block' }} />
          <span>Strong ≥ 4.5</span>
        </div>
      </div>
    </div>
  );
}