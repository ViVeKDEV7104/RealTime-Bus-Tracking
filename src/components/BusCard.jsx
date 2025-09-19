import React from 'react';

const getOccupancyDetails = (level) => {
    const details = {
        low: { className: 'low', text: '🟢 Low' },
        medium: { className: 'medium', text: '🟡 Medium' },
        full: { className: 'full', text: '🔴 Full' },
    };
    return details[level] || { className: '', text: '' };
};

function BusCard({ bus, onTrack }) {
    const { className, text } = getOccupancyDetails(bus.occupancy);

    return (
        <div className="bus-card">
            <div className="bus-header">
                <div className="bus-number">{bus.id}</div>
                <div className={`occupancy-badge ${className}`}>{text}</div>
            </div>
            <h3>{bus.route}</h3>
            <div className="bus-info">
                <div className="info-item">
                    <span className="icon">⏱️</span>
                    <span>ETA: {bus.eta} min</span>
                </div>
                <div className="info-item">
                    <span className="icon">📍</span>
                    <span>{bus.location}</span>
                </div>
            </div>
            <button className="track-button" onClick={() => onTrack(bus.id)}>
                Track Bus
            </button>
        </div>
    );
}

export default BusCard;