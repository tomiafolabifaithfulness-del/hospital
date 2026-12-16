import React, { useEffect, useState } from 'react';

const Patients = () => {
  const [patients, setPatients] = useState([]);
 const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const query = searchTerm.trim().toLowerCase();

  useEffect(() => {
    const loadPatients = () => {
      try {
        const savedPatients = JSON.parse(localStorage.getItem('patients') || '[]');
        if (!Array.isArray(savedPatients)) {
          throw new Error('Stored patient records are invalid.');
        }
        setPatients(savedPatients);
        setError('');
      } catch {
        setError('Could not load patient records from browser storage.');
      }

    };

    loadPatients();
    window.addEventListener('storage', loadPatients);
    return () => window.removeEventListener('storage', loadPatients);
  }, []);

  const filteredPatients = patients.filter((patient) =>{
   const id = String(patient.id || '').toLowerCase();
  const lastName = String(patient.lastName || '').toLowerCase();

   return id.includes(query) || lastName.includes(query);
});

  return (
    <section id="patient-list">
      <h1 id="patients-title">Patients</h1>
      {error ? (
        <p role="alert">{error}</p>
      ) : patients.length === 0 ? (
        <p id="patient-empty">No patients registered yet.</p>
      ) : (
        <>
         <label id="patients-search-label" htmlFor="patients-search">
  Search by patient ID or last name
</label>

<input
  id="patients-search"
  type="search"
  value={searchTerm}
  onChange={(event) => setSearchTerm(event.target.value)}
  placeholder="Enter patient ID or last name"
/>
          {filteredPatients.length === 0 ? (
            <p id="patient-empty">No patients match that ID.</p>
          ) : (
            <div id="patients-table-wrapper">
              <table id="patients-table">
                <thead>
                  <tr>
                    <th scope="col">Patient ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Date of birth</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Email</th>
                    <th scope="col">Gender</th>
                    <th scope="col">Home address</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.id}</td>
                      <td>{patient.firstName} {patient.lastName}</td>
                      <td>{patient.dateOfBirth}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.email}</td>
                      <td>{patient.gender}</td>
                      <td>{patient.address}</td>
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

export default Patients;