import React, { useState } from 'react';
import Navigation from './components/Navigation.jsx';
import PassengerView from './components/PassengerView.jsx';
import ConductorView from './components/ConductorView.jsx';
import AdminView from './components/AdminView.jsx';

// Import your main stylesheet
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('passenger');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'conductor':
        return <ConductorView />;
      case 'admin':
        return <AdminView />;
      case 'passenger':
      default:
        return <PassengerView />;
    }
  };

  return (
    <div className="app-container">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <div className={`tab-content active`}>
          {renderActiveTab()}
        </div>
      </main>
    </div>
  );
}

export default App;