import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

const Bookapp = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const date = new Date();
  const today = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const appointment = {
      id: `APT-${Date.now()}`,
      patientName: formData.get('patientName'),
      date: formData.get('date'),
      time: formData.get('time'),
      reason: formData.get('reason'),
      status: 'Pending',
    };

    try {
      const savedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      if (!Array.isArray(savedAppointments)) {
        throw new Error('Stored appointments are invalid.');
      }

      localStorage.setItem('appointments', JSON.stringify([...savedAppointments, appointment]));
    } catch {
      setError('Could not save the appointment. Check browser storage and try again.');
      return;
    }

    navigate('/appointments');
  };

  return (
    <section>
      <h1 id="booking-title">Book appointment</h1>
      <p>Fields marked * are required.</p>

      <form id="booking-form" onSubmit={handleSubmit} onChange={() => setError('')}>
        <div>
          <label htmlFor="appointment-patient">Patient name *</label>
          <input id="appointment-patient" name="patientName" type="text" required />
        </div>
        <div>
          <label htmlFor="appointment-date">Appointment date *</label>
          <input id="appointment-date" name="date" type="date" min={today} required />
        </div>
        <div>
          <label htmlFor="appointment-time">Appointment time *</label>
          <input id="appointment-time" name="time" type="time" required />
        </div>
        <div>
          <label htmlFor="appointment-reason">Reason for visit *</label>
          <input id="appointment-reason" name="reason" type="text" required />
        </div>
        {error && <p id="booking-error" role="alert">{error}</p>}
        <button id="booking-submit" type="submit">Book appointment</button>
      </form>
    </section>
  );
};

export default Bookapp;
