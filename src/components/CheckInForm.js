
import React, { useState } from 'react';

function CheckInForm() {
  const [formData, setFormData] = useState({ name: '', device: '', problem: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const serviceId = 'GG-' + Math.floor(Math.random() * 10000);
    alert('Service ID: ' + serviceId);
    // In real app: Send data to Firebase
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Check-In</h2>
      <input name="name" placeholder="Customer Name" onChange={handleChange} required />
      <input name="device" placeholder="Device Type" onChange={handleChange} required />
      <input name="problem" placeholder="Problem Description" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default CheckInForm;
