const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let patients = [{ id: 1, name: 'John Doe', age: 45, gender: 'Male', contact: '555-0001', email: 'john@example.com' }];
let doctors = [{ id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiology', contact: '555-1001', email: 'sarah@hospital.com' }];
let appointments = [{ id: 1, patientId: 1, doctorId: 1, date: '2024-01-15', time: '10:00', status: 'Scheduled' }];
let pharmacy = [{ id: 1, medicine: 'Aspirin', quantity: 500, price: 5.99, expiry: '2025-12-31' }];
let labTests = [{ id: 1, patientId: 1, testName: 'Blood Test', status: 'Pending', date: '2024-01-15' }];
let billing = [{ id: 1, patientId: 1, amount: 250.00, status: 'Paid', date: '2024-01-15' }];
let beds = [{ id: 1, ward: 'ICU', bedNumber: '101', status: 'Occupied', patientId: 1 }];

app.get('/api/patients', (req, res) => res.json(patients));
app.post('/api/patients', (req, res) => {
  const patient = { id: patients.length + 1, ...req.body };
  patients.push(patient);
  res.status(201).json(patient);
});

app.get('/api/doctors', (req, res) => res.json(doctors));
app.post('/api/doctors', (req, res) => {
  const doctor = { id: doctors.length + 1, ...req.body };
  doctors.push(doctor);
  res.status(201).json(doctor);
});

app.get('/api/appointments', (req, res) => res.json(appointments));
app.post('/api/appointments', (req, res) => {
  const appointment = { id: appointments.length + 1, ...req.body, status: 'Scheduled' };
  appointments.push(appointment);
  res.status(201).json(appointment);
});

app.get('/api/pharmacy', (req, res) => res.json(pharmacy));
app.post('/api/pharmacy', (req, res) => {
  const item = { id: pharmacy.length + 1, ...req.body };
  pharmacy.push(item);
  res.status(201).json(item);
});

app.get('/api/lab-tests', (req, res) => res.json(labTests));
app.post('/api/lab-tests', (req, res) => {
  const test = { id: labTests.length + 1, ...req.body, status: 'Pending' };
  labTests.push(test);
  res.status(201).json(test);
});

app.get('/api/billing', (req, res) => res.json(billing));
app.post('/api/billing', (req, res) => {
  const bill = { id: billing.length + 1, ...req.body };
  billing.push(bill);
  res.status(201).json(bill);
});

app.get('/api/beds', (req, res) => res.json(beds));
app.put('/api/beds/:id', (req, res) => {
  const bed = beds.find(b => b.id === parseInt(req.params.id));
  if (bed) {
    Object.assign(bed, req.body);
    res.json(bed);
  } else {
    res.status(404).json({ error: 'Bed not found' });
  }
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    totalPatients: patients.length,
    totalDoctors: doctors.length,
    appointmentsToday: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length,
    occupiedBeds: beds.filter(b => b.status === 'Occupied').length,
    pendingTests: labTests.filter(t => t.status === 'Pending').length
  });
});

app.listen(PORT, () => console.log(`HMS Backend running on port ${PORT}`));

module.exports = app;