-- =====================================================
-- Hospital Management System (HMS) - Database Schema
-- Based on SRS, DFD Lab Report, Feasibility Report
-- Entities: Patient, Doctor, Nurse/Staff, Admin, Receptionist,
--           Department, Appointment, Medical_Record,
--           Prescription, Ward, Billing, User (Auth)
-- =====================================================

PRAGMA foreign_keys = ON;

-- ==================== USERS & AUTH ====================
CREATE TABLE IF NOT EXISTS users (
    user_id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username        VARCHAR(50)  NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    email           VARCHAR(100) NOT NULL UNIQUE,
    role            VARCHAR(20)  NOT NULL CHECK(role IN ('patient','doctor','nurse','receptionist','admin','staff')),
    is_active       BOOLEAN      DEFAULT 1,
    created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP,
    last_login      DATETIME
);

-- ==================== DEPARTMENT ====================
CREATE TABLE IF NOT EXISTS departments (
    department_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name VARCHAR(100) NOT NULL UNIQUE,
    location        VARCHAR(100),
    phone           VARCHAR(15),
    description     TEXT
);

-- ==================== PATIENT ====================
CREATE TABLE IF NOT EXISTS patients (
    patient_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER UNIQUE,
    name            VARCHAR(100) NOT NULL,
    date_of_birth   DATE,
    gender          VARCHAR(10)  CHECK(gender IN ('Male','Female','Other')),
    blood_group     VARCHAR(5),
    phone           VARCHAR(15),
    email           VARCHAR(100),
    address         VARCHAR(200),
    emergency_contact VARCHAR(15),
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ==================== DOCTOR ====================
CREATE TABLE IF NOT EXISTS doctors (
    doctor_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER UNIQUE,
    name            VARCHAR(100) NOT NULL,
    specialization  VARCHAR(100),
    qualification   VARCHAR(100),
    phone           VARCHAR(15),
    email           VARCHAR(100),
    department_id   INTEGER,
    consultation_fee DECIMAL(10,2) DEFAULT 0,
    available_days  VARCHAR(100),  -- e.g. 'Mon,Tue,Wed'
    available_from  TIME,
    available_to    TIME,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- ==================== NURSE / STAFF ====================
CREATE TABLE IF NOT EXISTS staff (
    staff_id        INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER UNIQUE,
    name            VARCHAR(100) NOT NULL,
    position        VARCHAR(50)  NOT NULL,  -- Nurse, Receptionist, Lab Tech, etc.
    phone           VARCHAR(15),
    email           VARCHAR(100),
    department_id   INTEGER,
    shift           VARCHAR(20),  -- Morning, Evening, Night
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- ==================== WARD ====================
CREATE TABLE IF NOT EXISTS wards (
    ward_id         INTEGER PRIMARY KEY AUTOINCREMENT,
    ward_name       VARCHAR(100) NOT NULL,
    ward_type       VARCHAR(50)  CHECK(ward_type IN ('General','ICU','Pediatric','Maternity','Private','Emergency')),
    total_beds      INTEGER      DEFAULT 0,
    available_beds  INTEGER      DEFAULT 0,
    charge_per_day  DECIMAL(10,2) DEFAULT 0,
    department_id   INTEGER,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- ==================== APPOINTMENT ====================
CREATE TABLE IF NOT EXISTS appointments (
    appointment_id  INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    doctor_id       INTEGER NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME  NOT NULL,
    reason          VARCHAR(200),
    status          VARCHAR(20) DEFAULT 'Scheduled' 
                    CHECK(status IN ('Scheduled','Completed','Cancelled','No-Show')),
    created_by      INTEGER,  -- user_id who created
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    notes           TEXT,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id)  REFERENCES doctors(doctor_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id)
);

-- ==================== MEDICAL RECORD ====================
CREATE TABLE IF NOT EXISTS medical_records (
    record_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    doctor_id       INTEGER,
    appointment_id  INTEGER,
    diagnosis       TEXT,
    symptoms        TEXT,
    treatment       TEXT,
    notes           TEXT,
    record_date     DATE DEFAULT (DATE('now')),
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)     REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id)      REFERENCES doctors(doctor_id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id)
);

-- ==================== PRESCRIPTION ====================
CREATE TABLE IF NOT EXISTS prescriptions (
    prescription_id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    doctor_id       INTEGER NOT NULL,
    appointment_id  INTEGER,
    medicine_name   VARCHAR(150) NOT NULL,
    dosage          VARCHAR(100),
    frequency       VARCHAR(50),   -- e.g. 1-0-1
    duration        VARCHAR(50),   -- e.g. 7 days
    instructions    TEXT,
    prescribed_date DATE DEFAULT (DATE('now')),
    status          VARCHAR(20) DEFAULT 'Active',
    FOREIGN KEY (patient_id)     REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id)      REFERENCES doctors(doctor_id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id)
);

-- ==================== ADMISSION (from Decision Tree) ====================
CREATE TABLE IF NOT EXISTS admissions (
    admission_id    INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    ward_id         INTEGER,
    doctor_id       INTEGER,
    admission_date  DATETIME DEFAULT CURRENT_TIMESTAMP,
    discharge_date  DATETIME,
    admission_type  VARCHAR(30) CHECK(admission_type IN ('Emergency','Urgent','OPD','Elective')),
    triage_level    VARCHAR(20) CHECK(triage_level IN ('Critical','Urgent','Non-Urgent')),
    bed_number      VARCHAR(20),
    status          VARCHAR(20) DEFAULT 'Admitted' 
                    CHECK(status IN ('Admitted','Discharged','Transferred','Deceased')),
    reason          TEXT,
    notes           TEXT,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (ward_id)    REFERENCES wards(ward_id),
    FOREIGN KEY (doctor_id)  REFERENCES doctors(doctor_id)
);

-- ==================== BILLING ====================
CREATE TABLE IF NOT EXISTS bills (
    bill_id         INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    appointment_id  INTEGER,
    admission_id    INTEGER,
    bill_date       DATE DEFAULT (DATE('now')),
    doctor_fee      DECIMAL(10,2) DEFAULT 0,
    room_charge     DECIMAL(10,2) DEFAULT 0,
    medicine_charge DECIMAL(10,2) DEFAULT 0,
    test_charge     DECIMAL(10,2) DEFAULT 0,
    other_charges   DECIMAL(10,2) DEFAULT 0,
    discount        DECIMAL(10,2) DEFAULT 0,
    total_amount    DECIMAL(10,2) DEFAULT 0,
    paid_amount     DECIMAL(10,2) DEFAULT 0,
    payment_status  VARCHAR(20) DEFAULT 'Unpaid' 
                    CHECK(payment_status IN ('Paid','Unpaid','Partial','Waived')),
    payment_method  VARCHAR(30),
    created_by      INTEGER,
    notes           TEXT,
    FOREIGN KEY (patient_id)     REFERENCES patients(patient_id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id),
    FOREIGN KEY (admission_id)   REFERENCES admissions(admission_id),
    FOREIGN KEY (created_by)     REFERENCES users(user_id)
);

-- ==================== LAB TESTS (simple) ====================
CREATE TABLE IF NOT EXISTS lab_tests (
    test_id         INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id      INTEGER NOT NULL,
    doctor_id       INTEGER,
    test_name       VARCHAR(100) NOT NULL,
    test_date       DATE DEFAULT (DATE('now')),
    result          TEXT,
    status          VARCHAR(20) DEFAULT 'Pending' 
                    CHECK(status IN ('Pending','Completed','Cancelled')),
    charge          DECIMAL(10,2) DEFAULT 0,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id)  REFERENCES doctors(doctor_id)
);

-- ==================== INDEXES for performance ====================
CREATE INDEX IF NOT EXISTS idx_patients_name ON patients(name);
CREATE INDEX IF NOT EXISTS idx_doctors_spec ON doctors(specialization);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_patient ON appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_bills_patient ON bills(patient_id);
CREATE INDEX IF NOT EXISTS idx_medical_patient ON medical_records(patient_id);

-- ==================== SAMPLE DATA ====================
INSERT OR IGNORE INTO departments (department_name, location, phone) VALUES
('Cardiology', 'Building A - Floor 2', '01710000001'),
('Neurology', 'Building A - Floor 3', '01710000002'),
('Orthopedics', 'Building B - Floor 1', '01710000003'),
('Pediatrics', 'Building C - Floor 1', '01710000004'),
('Emergency', 'Ground Floor', '01710000005'),
('General Medicine', 'Building A - Floor 1', '01710000006'),
('Gynecology', 'Building C - Floor 2', '01710000007'),
('Radiology', 'Building B - Floor 2', '01710000008');

INSERT OR IGNORE INTO wards (ward_name, ward_type, total_beds, available_beds, charge_per_day, department_id) VALUES
('General Ward A', 'General', 40, 15, 1500.00, 6),
('ICU Ward', 'ICU', 12, 3, 8000.00, 5),
('Pediatric Ward', 'Pediatric', 25, 10, 2000.00, 4),
('Maternity Ward', 'Maternity', 20, 8, 2500.00, 7),
('Private Cabin 1', 'Private', 10, 4, 5000.00, 6),
('Emergency Observation', 'Emergency', 15, 6, 3000.00, 5);

-- Default Admin user (password: admin123 - hash will be set by backend)
-- In production use proper bcrypt. For demo we will handle in backend.
INSERT OR IGNORE INTO users (username, password_hash, email, role) VALUES
('admin', '$2b$10$placeholder', 'admin@hospital.com', 'admin');

-- Sample Doctors (will link users later)
INSERT OR IGNORE INTO doctors (name, specialization, qualification, phone, email, department_id, consultation_fee, available_days, available_from, available_to) VALUES
('Dr. Rahman Ahmed', 'Cardiology', 'MBBS, MD (Cardiology)', '01711111111', 'rahman@hospital.com', 1, 1200.00, 'Sun,Mon,Tue,Wed,Thu', '09:00', '14:00'),
('Dr. Fatima Begum', 'Neurology', 'MBBS, FCPS (Neurology)', '01712222222', 'fatima@hospital.com', 2, 1500.00, 'Sun,Mon,Wed,Thu', '10:00', '15:00'),
('Dr. Karim Hossain', 'Orthopedics', 'MBBS, MS (Ortho)', '01713333333', 'karim@hospital.com', 3, 1000.00, 'Sat,Sun,Mon,Tue', '09:00', '13:00'),
('Dr. Nasrin Sultana', 'Pediatrics', 'MBBS, DCH', '01714444444', 'nasrin@hospital.com', 4, 800.00, 'Sun,Mon,Tue,Wed,Thu,Fri', '08:00', '12:00'),
('Dr. Alamgir Khan', 'Emergency Medicine', 'MBBS, MD', '01715555555', 'alamgir@hospital.com', 5, 1000.00, 'All Days', '00:00', '23:59');

-- Sample Staff
INSERT OR IGNORE INTO staff (name, position, phone, email, department_id, shift) VALUES
('Nurse Ayesha', 'Nurse', '01716666666', 'ayesha@hospital.com', 5, 'Morning'),
('Nurse Rina', 'Nurse', '01717777777', 'rina@hospital.com', 1, 'Evening'),
('Receptionist Kamal', 'Receptionist', '01718888888', 'kamal@hospital.com', 6, 'Morning'),
('Lab Tech Hasan', 'Lab Technician', '01719999999', 'hasan@hospital.com', 8, 'Morning');

COMMIT;