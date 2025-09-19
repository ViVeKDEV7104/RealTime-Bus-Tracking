import React, { useState } from 'react';

function ConductorView() {
    const [status, setStatus] = useState('in-transit'); // 'in-transit' or 'at-stop'
    const [occupancy, setOccupancy] = useState('low');

    return (
        <section className="conductor-section">
            <h2>Conductor Panel</h2>
            
            <div className="conductor-card">
                <div className="conductor-header">
                    <div>
                        <h3>Bus B01</h3>
                        <p>Downtown ↔ Airport</p>
                    </div>
                    <div className={`status-badge ${status}`}>
                        {status === 'in-transit' ? 'In Transit' : 'At Stop'}
                    </div>
                </div>
                <div className="location-info">
                    <span className="icon">📍</span>
                    <span>Current: Central Station</span>
                </div>
            </div>

            <div className="conductor-card">
                <h4>Quick Actions</h4>
                <div className="action-buttons">
                    <button className="action-btn arrived" onClick={() => setStatus('at-stop')} disabled={status === 'at-stop'}>
                        <span className="icon">▶️</span> Arrived
                    </button>
                    <button className="action-btn departed" onClick={() => setStatus('in-transit')} disabled={status === 'in-transit'}>
                        <span className="icon">⏹️</span> Departed
                    </button>
                </div>

                <div className="occupancy-controls">
                    <h5><span className="icon">👥</span> Update Occupancy</h5>
                    <div className="occupancy-buttons">
                        <button className={`occupancy-btn low ${occupancy === 'low' ? 'active' : ''}`} onClick={() => setOccupancy('low')}>🟢 Low</button>
                        <button className={`occupancy-btn medium ${occupancy === 'medium' ? 'active' : ''}`} onClick={() => setOccupancy('medium')}>🟡 Medium</button>
                        <button className={`occupancy-btn full ${occupancy === 'full' ? 'active' : ''}`} onClick={() => setOccupancy('full')}>🔴 Full</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ConductorView;