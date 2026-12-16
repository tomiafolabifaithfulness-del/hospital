import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

const Register = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('');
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
    const patient = {
      id: `PAT-${Date.now()}`,
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      dateOfBirth: formData.get('dateOfBirth'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      gender: formData.get('gender'),
      address: formData.get('address'),
    };

    try {
      const savedPatients = JSON.parse(localStorage.getItem('patients') || '[]');
      if (!Array.isArray(savedPatients)) {
        throw new Error('Stored patient records are invalid.');
      }

      localStorage.setItem('patients', JSON.stringify([...savedPatients, patient]));
    } catch {
      setStatus('Could not save patient details. Check browser storage and try again.');
      return;
    }

    navigate('/patients');
  };

  return (
    <div>
      <p id="reg">Register patient</p>
      <p>Fields marked * are required.</p>

      <form className="res" onSubmit={handleSubmit} onChange={() => setStatus('')}>
        <div>
          <label htmlFor="first-name">First name *</label>
          <input id="first-name" name="firstName" type="text" placeholder="e.g. Faithfulness" required />
        </div>
        <div>
          <label htmlFor="last-name">Last name *</label>
          <input id="last-name" name="lastName" type="text" placeholder="e.g. Tomi-Afolabi" required />
        </div>
        <div>
          <label htmlFor="date-of-birth">Date of birth *</label>
          <input id="date-of-birth" name="dateOfBirth" type="date" max={today} required />
        </div>
        <div>
          <label htmlFor="phone">Phone number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="081 353 413 28"
            pattern="[+]?[0-9][0-9 ()-]{5,18}[0-9]"
            title="Enter a phone number using digits, spaces, parentheses, or hyphens."
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email address *</label>
          <input id="email" name="email" type="email" placeholder="ayofaith2010@gmail.com" required />
        </div>
        <div>
          <label htmlFor="gender">Gender *</label>
          <select id="gender" name="gender" required defaultValue="">
            <option value="" disabled>Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
        <div id="address-field">
          <label htmlFor="address">Home address *</label>
          <input id="address" name="address" type="text" placeholder="Street, city, postal code" required />
        </div>

        <p id="th">The patient ID is assigned automatically after registration</p>
        <div id="lol"></div>
        {status && <p id="register-status" role="alert">{status}</p>}
        <button id="but" type="submit">Register patient</button>
      </form>
    </div>
  );
};

export default Register;
