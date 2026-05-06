import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Custom Marker Icons for different traffic levels
const createIcon = (color: string) => L.divIcon({
  className: 'custom-marker',
  html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px ${color};"></div>`,
  iconSize: [18, 18],
});

const TrafficMap: React.FC = () => {
  const [nodes, setNodes] = useState([
    { id: 1, pos: [40.7128, -74.0060] as [number, number], level: 'heavy', label: 'Times Square Node' },
    { id: 2, pos: [40.7306, -73.9352] as [number, number], level: 'medium', label: 'Queensboro Node' },
    { id: 3, pos: [40.7589, -73.9851] as [number, number], level: 'light', label: 'Broadway Node' },
    { id: 4, pos: [40.7829, -73.9654] as [number, number], level: 'heavy', label: 'Central Park North' },
  ]);

  // Simulate real-time node updates
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        level: Math.random() > 0.7 ? (Math.random() > 0.5 ? 'heavy' : 'light') : node.level
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'heavy': return '#ef4444';
      case 'medium': return '#f59e0b';
      default: return '#10b981';
    }
  };

  return (
    <div className="map-container glass-card">
      <div className="map-header">
        <div className="map-title-section">
           <h3>Live Geospatial Grid</h3>
           <p>Real-time node status and flow vectors</p>
        </div>
        <div className="map-legend">
           <div className="legend-item"><span className="dot red"></span> Heavy</div>
           <div className="legend-item"><span className="dot orange"></span> Moderate</div>
           <div className="legend-item"><span className="dot green"></span> Smooth</div>
        </div>
      </div>
      
      <div className="leaflet-wrapper">
        <MapContainer center={[40.7128, -74.0060]} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {nodes.map(node => (
            <React.Fragment key={node.id}>
              <Circle 
                center={node.pos} 
                pathOptions={{ 
                  color: getLevelColor(node.level), 
                  fillColor: getLevelColor(node.level), 
                  fillOpacity: 0.15,
                  weight: 1
                }} 
                radius={800} 
              />
              <Marker position={node.pos} icon={createIcon(getLevelColor(node.level))}>
                <Popup>
                  <div className="popup-content">
                    <strong>{node.label}</strong>
                    <p>Status: <span style={{color: getLevelColor(node.level)}}>{node.level.toUpperCase()}</span></p>
                    <p>Latency: 12ms</p>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}
        </MapContainer>
      </div>

      <style>{`
        .map-container {
          padding: 2rem;
          height: 600px;
          display: flex;
          flex-direction: column;
        }
        .map-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        .map-title-section h3 { font-size: 1.4rem; font-weight: 800; margin-bottom: 0.2rem; }
        .map-title-section p { font-size: 0.9rem; color: var(--text-secondary); }
        .map-legend { display: flex; gap: 1rem; }
        .legend-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); }
        .dot { width: 8px; height: 8px; border-radius: 50%; }
        .dot.red { background: var(--danger); box-shadow: 0 0 8px var(--danger); }
        .dot.orange { background: var(--warning); box-shadow: 0 0 8px var(--warning); }
        .dot.green { background: var(--success); box-shadow: 0 0 8px var(--success); }
        .leaflet-wrapper {
          flex: 1;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
        }
        .popup-content { font-family: var(--font-main); padding: 5px; }
        .popup-content strong { display: block; margin-bottom: 5px; color: #fff; }
        .popup-content p { margin: 2px 0; font-size: 0.8rem; color: #ccc; }
        .leaflet-popup-content-wrapper {
          background: rgba(10, 10, 15, 0.95) !important;
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          color: white !important;
        }
        .leaflet-popup-tip { background: rgba(10, 10, 15, 0.95) !important; }
      `}</style>
    </div>
  );
};

export default TrafficMap;
