import React from 'react';

function Navigation({ activeTab, setActiveTab }) {
  const tabs = ['passenger', 'conductor', 'admin'];

  return (
    <nav className="main-nav">
      <div className="nav-container">
        <h1 className="logo">🚌 SmartBus</h1>
        <div className="nav-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              data-tab={tab}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;