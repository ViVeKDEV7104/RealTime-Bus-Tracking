import React, { useState, useEffect, useRef } from 'react';

function SOSSection() {
  const [isActivating, setIsActivating] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const countdownIntervalRef = useRef(null);

  useEffect(() => {
    if (isActivating && countdown > 0) {
      countdownIntervalRef.current = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      clearInterval(countdownIntervalRef.current);
      alert('SOS ACTIVATED! Authorities have been notified.');
      // In a real app, you would reset the state here
    }
    
    return () => clearInterval(countdownIntervalRef.current);
  }, [isActivating, countdown]);

  const handleSOSPress = () => {
    setIsActivating(true);
  };

  const cancelSOS = () => {
    setIsActivating(false);
    setCountdown(5);
  };

  return (
    <section className="sos-section">
      <div className={`sos-card ${isActivating ? 'emergency' : ''}`}>
        <div className="sos-content">
          <div className="sos-button-container">
            <button 
              className="sos-button"
              onMouseDown={handleSOSPress} 
              onMouseUp={cancelSOS} 
              onTouchStart={handleSOSPress}
              onTouchEnd={cancelSOS}
              disabled={isActivating}
            >
              <span className="sos-icon">⚠️</span>
            </button>
          </div>
          <h3>Emergency SOS</h3>
          <p>Press and hold for emergency assistance. Alerts will be sent.</p>
          
          {isActivating && (
            <div className="sos-cancel">
              <p className="warning-text">Activating in {countdown} seconds...</p>
              <button className="cancel-button" onClick={cancelSOS}>Cancel</button>
            </div>
          )}

          <div className="sos-features">
            <div className="feature-item"><span className="icon">📞</span><span>Calls 911</span></div>
            <div className="feature-item"><span className="icon">🛡️</span><span>Shares Location</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SOSSection;