import { useState, useEffect } from 'react';
import { Circle, CircleMarker, MapContainer, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';

function MapUpdater({ center, hasLocation, path }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
    if (hasLocation) {
      map.setView(center, 16, { animate: true });
    } else if (path.length > 1) {
      map.fitBounds(path, { padding: [32, 32] });
    }
  }, [center[0], center[1], hasLocation, map, path]);

  return null;
}

export default function DeviceMap({ location, history = [], geofences = [] }) {
  const [showPath, setShowPath] = useState(true);
  const lat = typeof location?.latitude === 'number' ? location.latitude : parseFloat(location?.latitude);
  const lng = typeof location?.longitude === 'number' ? location.longitude : parseFloat(location?.longitude);
  const hasLocation = Number.isFinite(lat) && Number.isFinite(lng);
  
  const center = hasLocation ? [lat, lng] : [20.5937, 78.9629];
  const path = history
    .map((item) => [
      typeof item.latitude === 'number' ? item.latitude : parseFloat(item.latitude),
      typeof item.longitude === 'number' ? item.longitude : parseFloat(item.longitude)
    ])
    .filter((coords) => Number.isFinite(coords[0]) && Number.isFinite(coords[1]));
    
  const directionsUrl = hasLocation ? 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng : '#';

  return (
    <div className="relative h-[420px] overflow-hidden rounded-lg ring-1 ring-slate-200 dark:ring-slate-800">
      <MapContainer center={center} zoom={hasLocation ? 16 : 5} scrollWheelZoom className="z-0">
        <MapUpdater center={center} hasLocation={hasLocation} path={path} />
        <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {hasLocation ? (
          <CircleMarker center={center} radius={10} pathOptions={{ color: '#0f766e', fillColor: '#14b8a6', fillOpacity: 0.9, weight: 3 }}>
            <Popup>
              Live location<br />
              {lat.toFixed(6)}, {lng.toFixed(6)}
            </Popup>
          </CircleMarker>
        ) : null}
        {path.length > 1 && showPath ? <Polyline positions={path} pathOptions={{ color: '#0f766e', weight: 4 }} /> : null}
        {geofences.map((g) => <Circle key={g._id} center={[g.center.latitude, g.center.longitude]} radius={g.radiusMeters} pathOptions={{ color: '#e11d48' }} />)}
      </MapContainer>
      <div className="absolute right-3 top-3 z-[500] flex gap-2">
        {path.length > 1 ? (
          <button
            onClick={() => setShowPath(!showPath)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-soft hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            {showPath ? 'Hide Path' : 'Show Path'}
          </button>
        ) : null}
        {hasLocation ? (
          <a className="rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white shadow-soft" href={directionsUrl} target="_blank" rel="noreferrer">
            Directions
          </a>
        ) : null}
      </div>
    </div>
  );
}
