# Earthquake Visualizer (React + Leaflet)

Casey can visualize recent global earthquake activity using USGS's public GeoJSON feed and an interactive Leaflet map.

## Tech Stack
- React + Vite (vanilla scaffold converted to React)
- Leaflet + react-leaflet
- Styling: simple inline CSS for clarity
- Data: USGS Earthquake API (no auth)

## Live Preview (Local)
- Dev server runs at `http://localhost:5173/`

## USGS API
- All-day GeoJSON feed: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`
- Note: The originally provided `all_day.geojso` is a typo and returns 404.

## Features
- Global interactive map centered for worldwide view
- Markers for earthquakes with popups showing magnitude, place, time, depth
- Loading and error states with a manual refresh button

## Getting Started
```bash
npm install
npm install react react-dom leaflet react-leaflet
npm run dev
```
Open `http://localhost:5173/` to view.

## Code Structure
- `src/App.jsx` — Main UI: header, status, map
- `src/hooks/useEarthquakes.js` — Fetches USGS GeoJSON (loading/error/refresh)
- `src/components/EarthquakeMap.jsx` — Leaflet map with markers and popups
- `src/main.jsx` — React entry point and Leaflet icon fix

## Deployment (Free Hosting)
- StackBlitz: Create a new project and upload this folder (or import from a repo), it will auto-run Vite React.
- CodeSandbox: Create Vite React sandbox and copy files over; install `leaflet` and `react-leaflet`.

## Level 1: Working with AI
- Share the link to this chat session so reviewers can see your approach and reasoning.

## Notes
- Responsiveness: Map uses `70vh` height to fit well on both desktop and mobile.
- Error handling: Network errors and empty results are handled with user-friendly notices.
- Testing: Manual verification via the live preview. Add unit tests for hooks/components as needed.