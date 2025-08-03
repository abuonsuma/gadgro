
import React, { useState } from 'react';

function StatusTracker() {
  const [trackId, setTrackId] = useState('');
  const [status, setStatus] = useState('');

  const handleTrack = () => {
    // In real app: Fetch from Firebase
    setStatus('Status for ' + trackId + ': Repairing');
  };

  return (
    <div>
      <h2>Track Repair</h2>
      <input value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Enter Service ID" />
      <button onClick={handleTrack}>Track</button>
      <p>{status}</p>
    </div>
  );
}

export default StatusTracker;
