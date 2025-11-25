import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [view, setView] = useState('dashboard');
  const [dashboard, setDashboard] = useState({});
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [pharmacy, setPharmacy] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [beds, setBeds] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const res = await axios.get('/api/dashboard');
    setDashboard(res.data);
  };

  const loadPatients = async () => {
    const res = await axios.get('/api/patients');
    setPatients(res.data);
  };

  const loadDoctors = async () => {
    const res = await axios.get('/api/doctors');
    setDoctors(res.data);
  };

  const loadAppointments = async () => {
    const res = await axios.get('/api/appointments');
    setAppointments(res.data);
  };

  const loadPharmacy = async () => {
    const res = await axios.get('/api/pharmacy');
    setPharmacy(res.data);
  };

  const loadLabTests = async () => {
    const res = await axios.get('/api/lab-tests');
    setLabTests(res.data);
  };

  const loadBeds = async () => {
    const res = await axios.get('/api/beds');
    setBeds(res.data);
  };

  const handleViewChange = (newView) => {
    setView(newView);
    if (newView === 'patients') loadPatients();
    if (newView === 'doctors') loadDoctors();
    if (newView === 'appointments') loadAppointments();
    if (newView === 'pharmacy') loadPharmacy();
    if (newView === 'lab') loadLabTests();
    if (newView === 'beds') loadBeds();
    if (newView === 'dashboard') loadDashboard();
  };

  const addPatient = async () => {
    const name = prompt('Patient Name:');
    const age = prompt('Age:');
    const gender = prompt('Gender:');
    const contact = prompt('Contact:');
    const email = prompt('Email:');
    if (name && age && gender && contact && email) {
      await axios.post('/api/patients', { name, age: parseInt(age), gender, contact, email });
      loadPatients();
    }
  };

  const addDoctor = async () => {
    const name = prompt('Doctor Name:');
    const specialty = prompt('Specialty:');
    const contact = prompt('Contact:');
    const email = prompt('Email:');
    if (name && specialty && contact && email) {
      await axios.post('/api/doctors', { name, specialty, contact, email });
      loadDoctors();
    }
  };

  const addAppointment = async () => {
    const patientId = prompt('Patient ID:');
    const doctorId = prompt('Doctor ID:');
    const date = prompt('Date (YYYY-MM-DD):');
    const time = prompt('Time (HH:MM):');
    if (patientId && doctorId && date && time) {
      await axios.post('/api/appointments', { patientId: parseInt(patientId), doctorId: parseInt(doctorId), date, time });
      loadAppointments();
    }
  };

  return (
    <div className="App">
      <header>
        <h1>Hospital Management System</h1>
        <nav>
          <button onClick={() => handleViewChange('dashboard')}>Dashboard</button>
          <button onClick={() => handleViewChange('patients')}>Patients</button>
          <button onClick={() => handleViewChange('doctors')}>Doctors</button>
          <button onClick={() => handleViewChange('appointments')}>Appointments</button>
          <button onClick={() => handleViewChange('pharmacy')}>Pharmacy</button>
          <button onClick={() => handleViewChange('lab')}>Lab Tests</button>
          <button onClick={() => handleViewChange('beds')}>Beds</button>
        </nav>
      </header>

      <main>
        {view === 'dashboard' && (
          <div className="dashboard">
            <h2>Dashboard</h2>
            <div className="cards">
              <div className="card"><h3>Total Patients</h3><p>{dashboard.totalPatients}</p></div>
              <div className="card"><h3>Total Doctors</h3><p>{dashboard.totalDoctors}</p></div>
              <div className="card"><h3>Appointments Today</h3><p>{dashboard.appointmentsToday}</p></div>
              <div className="card"><h3>Occupied Beds</h3><p>{dashboard.occupiedBeds}</p></div>
              <div className="card"><h3>Pending Tests</h3><p>{dashboard.pendingTests}</p></div>
            </div>
          </div>
        )}

        {view === 'patients' && (
          <div>
            <h2>Patients</h2>
            <button onClick={addPatient}>Add Patient</button>
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Contact</th><th>Email</th></tr></thead>
              <tbody>
                {patients.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.contact}</td><td>{p.email}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {view === 'doctors' && (
          <div>
            <h2>Doctors</h2>
            <button onClick={addDoctor}>Add Doctor</button>
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Specialty</th><th>Contact</th><th>Email</th></tr></thead>
              <tbody>
                {doctors.map(d => <tr key={d.id}><td>{d.id}</td><td>{d.name}</td><td>{d.specialty}</td><td>{d.contact}</td><td>{d.email}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {view === 'appointments' && (
          <div>
            <h2>Appointments</h2>
            <button onClick={addAppointment}>Add Appointment</button>
            <table>
              <thead><tr><th>ID</th><th>Patient ID</th><th>Doctor ID</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
              <tbody>
                {appointments.map(a => <tr key={a.id}><td>{a.id}</td><td>{a.patientId}</td><td>{a.doctorId}</td><td>{a.date}</td><td>{a.time}</td><td>{a.status}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {view === 'pharmacy' && (
          <div>
            <h2>Pharmacy Inventory</h2>
            <table>
              <thead><tr><th>ID</th><th>Medicine</th><th>Quantity</th><th>Price</th><th>Expiry</th></tr></thead>
              <tbody>
                {pharmacy.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.medicine}</td><td>{p.quantity}</td><td>${p.price}</td><td>{p.expiry}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {view === 'lab' && (
          <div>
            <h2>Lab Tests</h2>
            <table>
              <thead><tr><th>ID</th><th>Patient ID</th><th>Test Name</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {labTests.map(t => <tr key={t.id}><td>{t.id}</td><td>{t.patientId}</td><td>{t.testName}</td><td>{t.status}</td><td>{t.date}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {view === 'beds' && (
          <div>
            <h2>Bed Management</h2>
            <table>
              <thead><tr><th>ID</th><th>Ward</th><th>Bed Number</th><th>Status</th><th>Patient ID</th></tr></thead>
              <tbody>
                {beds.map(b => <tr key={b.id}><td>{b.id}</td><td>{b.ward}</td><td>{b.bedNumber}</td><td>{b.status}</td><td>{b.patientId || 'N/A'}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;