
import React from 'react';
import './App.css';
import CheckInForm from './components/CheckInForm';
import StatusTracker from './components/StatusTracker';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Gadget Groceries</h1>
        <p>Device Repair Tracker</p>
      </header>
      <main>
        <CheckInForm />
        <StatusTracker />
      </main>
      <footer>Contact: 0245463974 (Call / WhatsApp)</footer>
    </div>
  );
}

export default App;
