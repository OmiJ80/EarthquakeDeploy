import React from 'react'
import EarthquakeMap from './components/EarthquakeMap.jsx';
import useEarthquakes from './hooks/useEarthquakes.js';

export default function App() {
  const { data, error, loading, refresh } = useEarthquakes();
  const features = data?.features ?? [];

  return (
    <div className="app" style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <header
        className="header"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
          marginBottom: 16,
        }}
      >
        <div>
          <h1
            className="title"
            style={{
              margin: 0,
              fontSize: 28,
              letterSpacing: 0.3,
              background: 'linear-gradient(90deg, #58a6ff, #7cddff)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Earthquake Visualizer
          </h1>
          <p className="subtitle" style={{ margin: 0, color: '#6f7b90' }}>
            USGS recent earthquakes (last 24 hours)
          </p>
        </div>
        <div className="toolbar" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn"
            onClick={refresh}
            disabled={loading}
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              border: '1px solid #d0d7ea',
              background: 'linear-gradient(180deg, #ecf1ff, #e4ebff)',
              cursor: 'pointer',
              boxShadow: '0 6px 18px rgba(32, 64, 160, .20)',
            }}
          >
            {loading ? 'Refreshing…' : 'Refresh Data'}
          </button>
          <span className="count" style={{ color: '#3b475f' }}>{features.length} events</span>
        </div>
      </header>

      {error && (
        <div
          className="notice error"
          style={{
            padding: 12,
            background: '#ffe8e8',
            border: '1px solid #ffb3b3',
            color: '#b00000',
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <strong>Could not load data.</strong> Please try again.
        </div>
      )}

      {!error && loading && (
        <div
          className="notice info"
          style={{
            padding: 12,
            background: '#eef6ff',
            border: '1px solid #bcd6ff',
            color: '#194aa6',
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          Loading recent earthquakes…
        </div>
      )}

      {!error && !loading && features.length === 0 && (
        <div
          className="notice warning"
          style={{
            padding: 12,
            background: '#fff9e6',
            border: '1px solid #ffe28a',
            color: '#8a5a00',
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          No earthquake results found.
        </div>
      )}

      <main
        className="card"
        style={{
          background: '#ffffff',
          border: '1px solid #e5eaf5',
          borderRadius: 16,
          boxShadow: '0 18px 40px rgba(50, 90, 160, .20)',
          overflow: 'hidden',
        }}
      >
        <EarthquakeMap features={features} />
      </main>

      <footer
        className="footer"
        style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, color: '#6f7b90' }}
      >
        <span>
          Data: <a href="https://earthquake.usgs.gov/" target="_blank" rel="noreferrer" style={{ color: '#194aa6' }}>USGS</a>
        </span>
        <span>Map: OpenStreetMap + Leaflet</span>
      </footer>
    </div>
  );
}