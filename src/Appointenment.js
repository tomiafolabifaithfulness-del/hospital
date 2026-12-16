import React, { useEffect, useState } from 'react';

const Appointenment = () => {
  const [appointments, setAppointments] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAppointments = () => {
      try {
        const savedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        if (!Array.isArray(savedAppointments)) {
          throw new Error('Stored appointments are invalid.');
        }
        setAppointments(savedAppointments);
        setError('');
      } catch {
        setError('Could not load appointments from browser storage.');
      }

    };

    loadAppointments();
    window.addEventListener('storage', loadAppointments);
    return () => window.removeEventListener('storage', loadAppointments);
  }, []);

  const updateStatus = (id, status) => {
    const updatedAppointments = appointments.map((appointment) =>
      appointment.id === id ? { ...appointment, status } : appointment
    );

    try {
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      setAppointments(updatedAppointments);
      setError('');
    } catch {
      setError('Could not update the appointment status. Check browser storage and try again.');
    }
  };

  const filteredAppointments = appointments.filter((appointment) =>
    String(appointment.id || '').toLowerCase().includes(searchId.trim().toLowerCase()) &&
    (statusFilter === 'All' ||
      String(appointment.status || 'Pending').toLowerCase() === statusFilter.toLowerCase())
  );

  return (
    <section>
      <h1 id="appointments-title">Appointments</h1>
      {error ? (
        <p role="alert">{error}</p>
      ) : appointments.length === 0 ? (
        <p id="appointments-empty">No appointments booked yet.</p>
      ) : (
        <>
          <label id="appointments-search-label" htmlFor="appointments-search">Search by appointment ID</label>
          <input
            id="appointments-search"
            type="search"
            value={searchId}
            onChange={(event) => setSearchId(event.target.value)}
            placeholder="Enter appointment ID"
          />
          <div className="appointment-filters" role="group" aria-label="Filter appointments by status">
            {['Pending', 'Completed', 'Canceled', 'All'].map((status) => (
              <button
                key={status}
                type="button"
                className={`appointment-filter${statusFilter === status ? ' is-active' : ''}`}
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
          {filteredAppointments.length === 0 ? (
            <p id="appointments-empty">No appointments match that ID.</p>
          ) : (
            <div id="appointments-table-wrapper">
              <table id="appointments-table">
                <thead>
                  <tr>
                    <th scope="col">Appointment ID</th>
                    <th scope="col">Patient</th>
                    <th scope="col">Date</th>
                    <th scope="col">Time</th>
                    <th scope="col">Reason</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appointment, index) => (
                    <tr key={appointment.id || index}>
                      <td>{appointment.id}</td>
                      <td>{appointment.patientName}</td>
                      <td>{appointment.date}</td>
                      <td>{appointment.time}</td>
                      <td>{appointment.reason}</td>
                      <td>
                        <select
                          id={`status-${appointment.id}`}
                          className={`appointment-status status-${(appointment.status || 'Pending').toLowerCase()}`}
                          aria-label={`Status for ${appointment.patientName}`}
                          value={appointment.status}
                          onChange={(event) => updateStatus(appointment.id, event.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Canceled">Canceled</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Appointenment;
