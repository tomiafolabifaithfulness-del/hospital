import { useEffect, useState } from 'react';
import './App.css';
import Medical from './Medical.png'
import person from './Person.png'
import users from './Users.png'
import grid from './Grid.png'
import book from './Book.png'
import vector from './Vector.png'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Login from './Login.js';
import Register from './Register.js';
import Patients from './Patients.js';
import Appointments from './Appointenment.js';
import BookAppointment from './Bookapp.js';
import res from './res.png'
import plus from './plus.png'

function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('isAuthenticated') === 'true'
  );
  const [stats, setStats] = useState({
    patients: 0,
    appointments: 0,
    pending: 0,
    completed: 0,
  });
  const [appointments, setAppointments] = useState([]);
  const [dashboardError, setDashboardError] = useState('');

  useEffect(() => {
    const loadStats = () => {
      try {
        const patients = JSON.parse(localStorage.getItem('patients') || '[]');
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        if (!Array.isArray(patients) || !Array.isArray(appointments)) {
          throw new Error('Stored dashboard data is invalid.');
        }

        setStats({
          patients: patients.length,
          appointments: appointments.length,
          pending: appointments.filter((appointment) => appointment.status === 'Pending').length,
          completed: appointments.filter((appointment) => appointment.status === 'Completed').length,
        });
        setAppointments(appointments);
        setDashboardError('');
      } catch {
        setDashboardError('Could not load dashboard totals from browser storage.');
      }
    };

    loadStats();
    window.addEventListener('storage', loadStats);
    return () => window.removeEventListener('storage', loadStats);
  }, [pathname]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    navigate('/');
  };

  if (!isAuthenticated) {
    return (
      <Login
        onLogin={() => {
          sessionStorage.setItem('isAuthenticated', 'true');
          setIsAuthenticated(true);
          navigate('/');
        }}
      />
    );
  }

  return (
    <div className="app-layout">
     <aside>
      <div id="sidebar">
        <img id="medical" src={Medical} alt="menu" />
        <span>Clearwell</span>
        <p id="hospital-desk">Hospital desk</p>


        <div id="sidebar-links">
          <Link id="dashboard" to="/">
            <img id="grid" src={grid} alt="grid" />
            Dashboard
          </Link>
          <Link id="register" to="/register">
            <img id="person" src={person} alt="person" />
            Register patient
          </Link>
          <Link id="patients" to="/patients">
            <img id="users" src={users} alt="users" />
            Patients
          </Link>
          <Link id="appointments" to="/appointments">
            <img id="vector" src={vector} alt="vector" />
            Appointments
          </Link>
          <Link id="book-appointment" to="/book-appointment">
            <img id="book" src={book} alt="book" />
            Book appointment
          </Link>
        </div>
        <button id="logout-button" type="button" onClick={handleLogout}>
          Log out
        </button>
      </div>
     </aside>

    <main className="page-content">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
        </Routes>

       {pathname === '/' && (
          <div>
            <p id="dash">Dashboard</p>
           <nav id="nav">
            <Link id="bp" to="/book-appointment">
              <img id="plus" src={plus} alt="plus" />
              Book appointment
            </Link>
            <Link id="rp" to="/register">
              <img id="res" src={res} alt="users" />
             Register patients
            </Link>
          </nav>

          {dashboardError && <p role="alert">{dashboardError}</p>}
          <section id="section">
            <div id="total-patients">
              <p>Total Patients</p>
              <strong>{stats.patients}</strong>
            </div>
            <div id="total-appointments">
              <p>Total Appointments</p>
              <strong>{stats.appointments}</strong>
            </div>
            <div id="pending-appointments">
              <p>Pending Appointments</p>
              <strong>{stats.pending}</strong>
            </div>
            <div id="completed-appointments">
              <p>Completed Appointments</p>
              <strong>{stats.completed}</strong>
            </div>
          </section>

          <section id="dashboard-agenda">
            <h2>Appointments</h2>
            {appointments.length === 0 ? (
              <p>No appointments booked yet.</p>
            ) : (
              <ul>
                {appointments.map((appointment, index) => (
                  <li key={appointment.id || index}>
                    <strong>{appointment.patientName}</strong>
                    <span>{appointment.reason}</span>
                    <span className={`dashboard-status status-${(appointment.status || 'Pending').toLowerCase()}`}>
                      {appointment.status || 'Pending'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          </div>
        )}
      </main>
    </div>
  );
}

export default App;
