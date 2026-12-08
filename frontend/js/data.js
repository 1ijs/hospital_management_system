// =====================================================
// Hospital Management System - Seed Data & Storage
// Based on SRS + DFD Data Dictionary + Decision Table
// =====================================================

const DB_KEY = 'hms_database_v6';

const defaultDB = {
  users: [
    { id: 1, username: 'admin', password: 'admin123', email: 'admin@hospital.com', role: 'admin', name: 'System Admin', active: true },
    { id: 2, username: 'doctor1', password: 'doc123', email: 'rahman@hospital.com', role: 'doctor', name: 'Dr. Rahman Ahmed', active: true, doctorId: 1 },
    { id: 3, username: 'doctor2', password: 'doc123', email: 'fatima@hospital.com', role: 'doctor', name: 'Dr. Fatima Begum', active: true, doctorId: 2 },
    { id: 4, username: 'nurse1', password: 'nurse123', email: 'ayesha@hospital.com', role: 'nurse', name: 'Nurse Ayesha', active: true, staffId: 1 },
    { id: 5, username: 'reception', password: 'rec123', email: 'kamal@hospital.com', role: 'receptionist', name: 'Receptionist Kamal', active: true, staffId: 3 },
    { id: 6, username: 'patient1', password: 'pat123', email: 'karim.patient@email.com', role: 'patient', name: 'Karim Hossain', active: true, patientId: 1 },
    { id: 7, username: 'patient2', password: 'pat123', email: 'salma.patient@email.com', role: 'patient', name: 'Salma Akter', active: true, patientId: 2 }
  ],
  departments: [
    { id: 1, name: 'Cardiology', location: 'Building A - Floor 2', phone: '01710000001' },
    { id: 2, name: 'Neurology', location: 'Building A - Floor 3', phone: '01710000002' },
    { id: 3, name: 'Orthopedics', location: 'Building B - Floor 1', phone: '01710000003' },
    { id: 4, name: 'Pediatrics', location: 'Building C - Floor 1', phone: '01710000004' },
    { id: 5, name: 'Emergency', location: 'Ground Floor', phone: '01710000005' },
    { id: 6, name: 'General Medicine', location: 'Building A - Floor 1', phone: '01710000006' },
    { id: 7, name: 'Gynecology', location: 'Building C - Floor 2', phone: '01710000007' },
    { id: 8, name: 'Radiology', location: 'Building B - Floor 2', phone: '01710000008' }
  ],
  doctors: [
    { id: 1, name: 'Dr. Rahman Ahmed', specialization: 'Cardiology', qualification: 'MBBS, MD (Cardiology)', phone: '01711111111', email: 'rahman@hospital.com', departmentId: 1, fee: 1200, days: 'Sun-Thu', from: '09:00', to: '14:00', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face' },
    { id: 2, name: 'Dr. Fatima Begum', specialization: 'Neurology', qualification: 'MBBS, FCPS', phone: '01712222222', email: 'fatima@hospital.com', departmentId: 2, fee: 1500, days: 'Sun,Mon,Wed,Thu', from: '10:00', to: '15:00', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face' },
    { id: 3, name: 'Dr. Karim Hossain', specialization: 'Orthopedics', qualification: 'MBBS, MS (Ortho)', phone: '01713333333', email: 'karim@hospital.com', departmentId: 3, fee: 1000, days: 'Sat-Tue', from: '09:00', to: '13:00', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop&crop=face' },
    { id: 4, name: 'Dr. Nasrin Sultana', specialization: 'Pediatrics', qualification: 'MBBS, DCH', phone: '01714444444', email: 'nasrin@hospital.com', departmentId: 4, fee: 800, days: 'Sun-Fri', from: '08:00', to: '12:00', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop&crop=face' },
    { id: 5, name: 'Dr. Alamgir Khan', specialization: 'Emergency Medicine', qualification: 'MBBS, MD', phone: '01715555555', email: 'alamgir@hospital.com', departmentId: 5, fee: 1000, days: 'All Days', from: '00:00', to: '23:59', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop&crop=face' }
  ],

  staff: [
    { id: 1, name: 'Nurse Ayesha', position: 'Nurse', phone: '01716666666', email: 'ayesha@hospital.com', departmentId: 5, shift: 'Morning' },
    { id: 2, name: 'Nurse Rina', position: 'Nurse', phone: '01717777777', email: 'rina@hospital.com', departmentId: 1, shift: 'Evening' },
    { id: 3, name: 'Receptionist Kamal', position: 'Receptionist', phone: '01718888888', email: 'kamal@hospital.com', departmentId: 6, shift: 'Morning' },
    { id: 4, name: 'Lab Tech Hasan', position: 'Lab Technician', phone: '01719999999', email: 'hasan@hospital.com', departmentId: 8, shift: 'Morning' }
  ],
  patients: [
    { id: 1, name: 'Karim Hossain', dob: '1985-03-15', gender: 'Male', bloodGroup: 'B+', phone: '01811111111', email: 'karim.patient@email.com', address: 'Mirpur, Dhaka', emergency: '01819999999' },
    { id: 2, name: 'Salma Akter', dob: '1992-07-22', gender: 'Female', bloodGroup: 'A+', phone: '01812222222', email: 'salma.patient@email.com', address: 'Gulshan, Dhaka', emergency: '01818888888' },
    { id: 3, name: 'Rahim Uddin', dob: '1978-11-05', gender: 'Male', bloodGroup: 'O+', phone: '01813333333', email: 'rahim@email.com', address: 'Dhanmondi, Dhaka', emergency: '01817777777' }
  ],
  wards: [
    { id: 1, name: 'General Ward A', type: 'General', totalBeds: 40, availableBeds: 15, charge: 1500, departmentId: 6 },
    { id: 2, name: 'ICU Ward', type: 'ICU', totalBeds: 12, availableBeds: 3, charge: 8000, departmentId: 5 },
    { id: 3, name: 'Pediatric Ward', type: 'Pediatric', totalBeds: 25, availableBeds: 10, charge: 2000, departmentId: 4 },
    { id: 4, name: 'Maternity Ward', type: 'Maternity', totalBeds: 20, availableBeds: 8, charge: 2500, departmentId: 7 },
    { id: 5, name: 'Private Cabin', type: 'Private', totalBeds: 10, availableBeds: 4, charge: 5000, departmentId: 6 },
    { id: 6, name: 'Emergency Observation', type: 'Emergency', totalBeds: 15, availableBeds: 6, charge: 3000, departmentId: 5 }
  ],
  appointments: [
    { id: 1, patientId: 1, doctorId: 1, date: '2026-11-20', time: '10:00', reason: 'Chest pain follow-up', status: 'Scheduled', notes: '' },
    { id: 2, patientId: 2, doctorId: 2, date: '2026-11-21', time: '11:30', reason: 'Headache & dizziness', status: 'Scheduled', notes: '' },
    { id: 3, patientId: 3, doctorId: 3, date: '2026-11-19', time: '09:30', reason: 'Knee pain', status: 'Completed', notes: 'Prescribed painkillers' }
  ],
  medicalRecords: [
    { id: 1, patientId: 1, doctorId: 1, appointmentId: 1, diagnosis: 'Mild angina', symptoms: 'Chest discomfort on exertion', treatment: 'Rest, medication, lifestyle change', date: '2026-11-10', notes: 'Follow up in 2 weeks' },
    { id: 2, patientId: 3, doctorId: 3, appointmentId: 3, diagnosis: 'Osteoarthritis (knee)', symptoms: 'Pain while walking', treatment: 'Physio + NSAID', date: '2026-11-19', notes: '' }
  ],
  prescriptions: [
    { id: 1, patientId: 1, doctorId: 1, medicine: 'Aspirin 75mg', dosage: '1 tablet', frequency: 'Once daily', duration: '30 days', instructions: 'After meal', date: '2026-11-10', status: 'Active' },
    { id: 2, patientId: 1, doctorId: 1, medicine: 'Atorvastatin 10mg', dosage: '1 tablet', frequency: 'Nightly', duration: '30 days', instructions: 'At bedtime', date: '2026-11-10', status: 'Active' },
    { id: 3, patientId: 3, doctorId: 3, medicine: 'Naproxen 500mg', dosage: '1 tablet', frequency: 'Twice daily', duration: '7 days', instructions: 'With food', date: '2026-11-19', status: 'Active' }
  ],
  admissions: [
    { id: 1, patientId: 1, wardId: 1, doctorId: 1, admissionDate: '2026-11-12', type: 'Urgent', triage: 'Urgent', bed: 'A-12', status: 'Discharged', reason: 'Cardiac observation', dischargeDate: '2026-11-15' }
  ],
  bills: [
    { id: 1, patientId: 1, appointmentId: 1, billDate: '2026-11-15', doctorFee: 1200, roomCharge: 4500, medicineCharge: 850, testCharge: 2000, other: 0, discount: 0, total: 8550, paid: 8550, status: 'Paid', method: 'Cash' },
    { id: 2, patientId: 3, appointmentId: 3, billDate: '2026-11-19', doctorFee: 1000, roomCharge: 0, medicineCharge: 320, testCharge: 0, other: 0, discount: 0, total: 1320, paid: 0, status: 'Unpaid', method: '' }
  ],
  nextIds: {
    users: 8, patients: 4, doctors: 6, staff: 5, appointments: 4,
    medicalRecords: 3, prescriptions: 4, admissions: 2, bills: 3, wards: 7, departments: 9
  }
};

function loadDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    localStorage.setItem(DB_KEY, JSON.stringify(defaultDB));
    return JSON.parse(JSON.stringify(defaultDB));
  }
  return JSON.parse(raw);
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function getNextId(entity) {
  const db = loadDB();
  const id = db.nextIds[entity] || 1;
  db.nextIds[entity] = id + 1;
  saveDB(db);
  return id;
}

// Decision Table logic (from DFD Lab Report)
function evaluateDecisionTable(entryPath, testsNeeded, admissionNeeded, bedAvailable, surgeryNeeded, patientImproving) {
  // R1 Critical
  if (entryPath === 'Critical') {
    return { rule: 'R1', action: 'Immediate ER treatment, then move to ICU or OT' };
  }
  // R2 OPD tests
  if (entryPath === 'OPD' && testsNeeded === 'Y') {
    return { rule: 'R2', action: 'Lab / radiology tests; return to doctor with reports; re-check table' };
  }
  // R3 Urgent no admission
  if (entryPath === 'Urgent' && admissionNeeded === 'N') {
    return { rule: 'R3', action: 'ER observation and doctor evaluation; prescription, pharmacy, follow-up; END' };
  }
  // R4 OPD no tests no admission
  if (entryPath === 'OPD' && testsNeeded === 'N' && admissionNeeded === 'N') {
    return { rule: 'R4', action: 'Prescription, pharmacy, follow-up date; END' };
  }
  // R5 No bed
  if ((entryPath === 'Urgent' || entryPath === 'OPD') && admissionNeeded === 'Y' && bedAvailable === 'N') {
    return { rule: 'R5', action: 'Put on waiting list, or refer to another hospital' };
  }
  // R6 Admit + Surgery + Improving
  if (admissionNeeded === 'Y' && bedAvailable === 'Y' && surgeryNeeded === 'Y' && patientImproving === 'Y') {
    return { rule: 'R6', action: 'Admit; pre-op tests, OT schedule, surgery, post-op/ICU; discharge planning, billing, summary, follow-up; END' };
  }
  // R7 Admit + Surgery + Not improving
  if (admissionNeeded === 'Y' && bedAvailable === 'Y' && surgeryNeeded === 'Y' && patientImproving === 'N') {
    return { rule: 'R7', action: 'Admit; surgery path; specialist consult or ICU; reassess, then re-check improvement' };
  }
  // R8 Admit + Medical + Improving
  if (admissionNeeded === 'Y' && bedAvailable === 'Y' && surgeryNeeded === 'N' && patientImproving === 'Y') {
    return { rule: 'R8', action: 'Admit; medical treatment (medicines, daily care); discharge planning, billing, summary, follow-up; END' };
  }
  // R9 Admit + Medical + Not improving
  if (admissionNeeded === 'Y' && bedAvailable === 'Y' && surgeryNeeded === 'N' && patientImproving === 'N') {
    return { rule: 'R9', action: 'Admit; medical treatment; specialist consult or ICU; reassess, then re-check improvement' };
  }
  return { rule: 'Default', action: 'Continue evaluation / consult senior doctor' };
}
