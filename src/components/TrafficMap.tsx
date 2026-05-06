import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const TrafficMap: React.FC = () => {
  const center: [number, number] = [40.7128, -74.0060]; // New York

  return (
    <div className="map-container glass-card">
      <div className="map-header">
        <h3>Geospatial Traffic Grid</h3>
        <span className="map-status">Network: Online</span>
      </div>
      <div className="leaflet-wrapper">
        <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <Circle 
            center={center} 
            pathOptions={{ color: '#ff4444', fillColor: '#ff4444', fillOpacity: 0.2 }} 
            radius={1000} 
          />
          <Marker position={[40.730610, -73.935242]}>
            <Popup>
              Heavy Congestion - Sector 7
            </Popup>
          </Marker>
          <Marker position={[40.7128, -74.0060]}>
            <Popup>
              Traffic Camera #402 - Active
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <style>{`
        .map-container {
          padding: 1.5rem;
          height: 500px;
          display: flex;
          flex-direction: column;
        }
        .map-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
        }
        .map-status {
          font-size: 0.75rem;
          color: var(--success);
        }
        .leaflet-wrapper {
          flex: 1;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }
        .leaflet-container {
          background: #0a0a0c !important;
        }
      `}</style>
    </div>
  );
};

export default TrafficMap;
