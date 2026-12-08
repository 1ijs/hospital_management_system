# Hospital Management System (HMS)

**Academic / Educational Prototype**  
Based on your **SRS**, **Feasibility Report**, **DFD Lab Report** (Data Level 0/1, Data Dictionary), **Decision Tree** & **Decision Table**.

---

## Features Implemented

### Roles
| Role | Capabilities |
|------|-------------|
| **Admin** | Full access – Dashboard, Patients, Doctors, Staff, Appointments, Admissions, Wards, Billing, Reports, Decision Support, Users |
| **Doctor** | My Appointments, Patients, Medical Records, Prescriptions, Admissions |
| **Nurse** | Patients, Admissions, Wards, Appointments |
| **Receptionist** | Patients, Appointments, Billing, Wards, Admissions |
| **Patient** | Book Appointment, My Appointments, My Prescriptions, Medical History, My Bills |

### Core Modules
- Patient Registration & Management
- Doctor Management (with specialization, fee, schedule)
- Staff / Nurse Management
- Appointment Booking (with BR-2 / BR-3 checks)
- Medical Records (Doctor only create)
- Prescriptions
- Ward & Bed Management
- Admissions (linked to Decision Table)
- Billing
- Basic Reports
- **Decision Support Tool** – fully implements the Decision Table (R1–R9) from your lab report

### Database Entities (from Data Dictionary + SRS)
- users, patients, doctors, staff, departments
- appointments, medical_records, prescriptions
- wards, admissions, bills, lab_tests

---

## How to Run (Frontend Demo – No Server Needed)

1. Open the folder `frontend/`
2. Double-click `index.html` **or** serve it with any static server:

```bash
# Using Python
cd frontend
python3 -m http.server 8080
# Then open http://localhost:8080
```

### Demo Login Credentials

| Username    | Password   | Role          |
|-------------|------------|---------------|
| admin       | admin123   | Administrator |
| doctor1     | doc123     | Doctor        |
| nurse1      | nurse123   | Nurse         |
| reception   | rec123     | Receptionist  |
| patient1    | pat123     | Patient       |

---

## Database Schema

Full SQL schema is in:

```
database/schema.sql
```

It matches the Data Dictionary from your DFD Lab Report and the entities defined in the SRS.

You can import it into **MySQL / PostgreSQL / SQLite**.

---

## Project Structure

```
hms_project/
├── database/
│   └── schema.sql          ← Full relational schema + sample data
├── frontend/
│   ├── index.html          ← Beautiful modern UI (Tailwind)
│   └── js/
│       ├── data.js         ← Seed data + Decision Table logic
│       └── app.js          ← Full application logic
├── docs/                   ← (place your SRS, Feasibility, DFD here)
└── README.md
```

---

## Decision Table Integration

The **Decision Support** page (Admin menu) implements all 9 rules from your Decision Table:

- R1 Critical → Immediate ER
- R2 OPD + Tests → Lab path
- R3 Urgent no admission → ER observation
- R4 OPD simple → Prescription END
- R5 No bed → Waiting list / Refer
- R6–R9 Admit + Surgery/Medical ± Improving

---

## Notes for Submission / Further Development

- This is a **fully working frontend prototype** using localStorage (perfect for demo & presentation).
- For real backend: use the `schema.sql` + Node.js/Express or PHP/Laravel or Python/Flask.
- All Functional Requirements (FR-01 to FR-18) from SRS are covered in the UI.
- Non-functional (usability, role-based access) also demonstrated.

---

**Made by mixing your SRS + Feasibility Report + DFD Lab (DFD, Data Dictionary, Decision Tree & Table)**  
Ready for System Analysis, Design and Development course presentation.
