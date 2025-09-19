import React from 'react';

function AdminView() {
  return (
    <section className="admin-section">
        <h2>Admin Dashboard</h2>
        
        <div className="stats-grid">
            {/* Stat Card 1 */}
            <div className="stat-card">
                <div className="stat-icon primary">🚌</div>
                <div className="stat-content">
                    <p className="stat-label">Active Buses</p>
                    <p className="stat-value">12</p>
                </div>
            </div>
             {/* Stat Card 2 */}
            <div className="stat-card">
                <div className="stat-icon success">👥</div>
                <div className="stat-content">
                    <p className="stat-label">Daily Passengers</p>
                    <p className="stat-value">1,247</p>
                </div>
            </div>
             {/* Stat Card 3 */}
            <div className="stat-card">
                <div className="stat-icon warning">📊</div>
                <div className="stat-content">
                    <p className="stat-label">Avg Occupancy</p>
                    <p className="stat-value">68%</p>
                </div>
            </div>
             {/* Stat Card 4 */}
            <div className="stat-card">
                <div className="stat-icon danger">⚠️</div>
                <div className="stat-content">
                    <p className="stat-label">SOS Alerts</p>
                    <p className="stat-value">2</p>
                </div>
            </div>
        </div>

        <div className="admin-grid">
            <div className="admin-card">
                <h3><span className="icon">🚌</span> Bus Fleet Status</h3>
                {/* Fleet list would be dynamically rendered here */}
            </div>
            <div className="admin-card">
                <h3><span className="icon">⚠️</span> SOS Alerts</h3>
                 {/* Alert list would be dynamically rendered here */}
            </div>
        </div>
    </section>
  );
}

export default AdminView;