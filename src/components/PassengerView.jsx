import React, { useState } from 'react';
import BusCard from './BusCard.jsx';
import SOSSection from './SOSSection.jsx';
import MapModal from './MapModal.jsx';
import QRScannerModal from './QRScannerModal.jsx';

// Dummy bus data - in a real app, this would come from an API
const busData = [
  { id: 'B01', route: 'Downtown ↔ Airport', occupancy: 'low', eta: 5, location: '5th Avenue' },
  { id: 'B02', route: 'Central ↔ Mall', occupancy: 'medium', eta: 12, location: 'Central Station' },
  { id: 'B03', route: 'University ↔ Hospital', occupancy: 'full', eta: 18, location: 'Main Street' },
];

function PassengerView() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isQRModalOpen, setQRModalOpen] = useState(false);
  const [isMapModalOpen, setMapModalOpen] = useState(false);
  const [trackedBusId, setTrackedBusId] = useState(null);

  const handleLogin = (event) => {
    event.preventDefault();
    console.log('Logging in...');
    setIsLoggedIn(true);
  };
  
  const handleTrackBus = (busId) => {
    setTrackedBusId(busId);
    setMapModalOpen(true);
  };

  if (!isLoggedIn) {
    return (
      <section className="login-section" style={{ padding: '2rem', background: '#f8fafc', borderRadius: '1rem' }}>
        <h2>Login</h2>
        <form id="login-form" onSubmit={handleLogin}>
          <label htmlFor="user-type">Select User Type:</label>
          <select id="user-type" name="user-type" required>
            <option value="">--Select--</option>
            <option value="passenger">Passenger</option>
            <option value="conductor">Conductor</option>
          </select>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" required />
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
          <button type="submit">Login</button>
        </form>
      </section>
    );
  }

  return (
    <>
      <section id="passenger-panel">
        <section className="hero-section">
          <div className="hero-content">
            <h1>Smart Transit for Small Cities</h1>
            <p>GPS-free bus tracking with real-time updates, WhatsApp integration, and emergency safety features</p>
            <button className="cta-button" onClick={() => setQRModalOpen(true)}>
              <span className="icon" role="img" aria-label="phone">📱</span>
              Scan QR to Track Bus
            </button>
          </div>
        </section>

        <section className="bus-section">
          <h2>Live Bus Status</h2>
          <div className="bus-grid">
            {busData.map(bus => <BusCard key={bus.id} bus={bus} onTrack={handleTrackBus} />)}
          </div>
        </section>
        
        <section className="whatsapp-section">
            <div className="whatsapp-card">
                <h3><span role="img" aria-label="phone">📱</span> WhatsApp Integration</h3>
                <p>Get bus updates via WhatsApp - no app needed!</p>
                <div className="whatsapp-demo">
                    <div className="chat-bubble user">Bus 3?</div>
                    <div className="chat-bubble bot">🚌 Bus B03: ETA 18 min, 🔴 Full occupancy. Next bus B04 in 25 min with 🟢 Low occupancy.</div>
                </div>
                <button className="whatsapp-button">Try WhatsApp Bot</button>
            </div>
        </section>
        
        <SOSSection />
      </section>

      {isQRModalOpen && <QRScannerModal closeModal={() => setQRModalOpen(false)} />}
      {isMapModalOpen && <MapModal busId={trackedBusId} closeModal={() => setMapModalOpen(false)} />}
    </>
  );
}

export default PassengerView;