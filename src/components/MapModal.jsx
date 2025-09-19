import React, { useEffect, useRef } from 'react';

const busData = {
    'B01': { route: 'Downtown ↔ Airport', speed: 45, eta: '5 min', coords: [28.6139, 77.2090] },
    'B02': { route: 'Central ↔ Mall', speed: 35, eta: '12 min', coords: [28.7041, 77.1025] },
    'B03': { route: 'University ↔ Hospital', speed: 40, eta: '18 min', coords: [28.5355, 77.3910] }
};

function MapModal({ busId, closeModal }) {
  const mapRef = useRef(null);
  const busInfo = busData[busId];

  useEffect(() => {
    if (window.L && !mapRef.current) {
      const map = window.L.map('map-container-div').setView(busInfo.coords, 13);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
      }).addTo(map);

      window.L.marker(busInfo.coords).addTo(map)
        .bindPopup(`<b>Bus ${busId}</b><br>${busInfo.route}`)
        .openPopup();
      
      mapRef.current = map;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [busId, busInfo.coords, busInfo.route]);

  if (!busInfo) return null;

  return (
    <div className="modal active">
      <div className="modal-content map-modal-content">
        <div className="modal-header">
          <h3>Tracking Bus {busId}</h3>
          <button className="close-btn" onClick={closeModal}>&times;</button>
        </div>
        <div className="map-container">
          <div id="map-container-div" style={{ height: '500px', width: '100%' }}></div>
          <div className="map-info">
            <div className="bus-info-panel">
              <div className="bus-route-info"><span>🚌</span><span>{busInfo.route}</span></div>
              <div className="bus-speed-info"><span>🚀</span><span>Speed: {busInfo.speed} km/h</span></div>
              <div className="bus-eta-info"><span>⏱️</span><span>ETA: {busInfo.eta}</span></div>
            </div>
            <div className="map-controls">
              <button className="map-control-btn">Center Map</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapModal;