// HMS Main App - Hospital Management System
let currentUser = null;
let currentPage = 'dashboard';

function switchTab(tab) {
  document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
  document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
  document.getElementById('tab-login').className = tab === 'login' ? 'flex-1 py-2 rounded-md font-medium bg-white shadow text-primary-700' : 'flex-1 py-2 rounded-md font-medium text-slate-500';
  document.getElementById('tab-register').className = tab === 'register' ? 'flex-1 py-2 rounded-md font-medium bg-white shadow text-primary-700' : 'flex-1 py-2 rounded-md font-medium text-slate-500';
}

document.getElementById('login-form').addEventListener('submit', e => {
  e.preventDefault();
  const u = document.getElementById('login-username').value.trim();
  const p = document.getElementById('login-password').value;
  const db = loadDB();
  const user = db.users.find(x => x.username === u && x.password === p && x.active);
  if (!user) { showToast('Invalid credentials', 'error'); return; }
  currentUser = user;
  localStorage.setItem('hms_session', JSON.stringify(user));
  showApp();
});

document.getElementById('register-form').addEventListener('submit', e => {
  e.preventDefault();
  const db = loadDB();
  const username = document.getElementById('reg-username').value.trim();
  if (db.users.find(u => u.username === username)) { showToast('Username exists', 'error'); return; }
  const patientId = getNextId('patients');
  const userId = getNextId('users');
  const age = document.getElementById('reg-age')?.value || '';
  const blood = document.getElementById('reg-blood')?.value || '';
  db.patients.push({ id: patientId, name: document.getElementById('reg-name').value.trim(), dob: '', age: age, gender: document.getElementById('reg-gender').value, bloodGroup: blood, phone: document.getElementById('reg-phone').value.trim(), email: document.getElementById('reg-email').value.trim(), address: '', emergency: '' });
  db.users.push({ id: userId, username, password: document.getElementById('reg-password').value, email: document.getElementById('reg-email').value.trim(), role: 'patient', name: document.getElementById('reg-name').value.trim(), active: true, patientId });
  saveDB(db);
  showToast('Account created! Please login.');
  switchTab('login');
});

function logout() {
  currentUser = null;
  localStorage.removeItem('hms_session');
  document.getElementById('app').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
}

function showApp() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('user-display-name').textContent = currentUser.name;
  document.getElementById('user-display-email').textContent = currentUser.email;
  document.getElementById('user-avatar').textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById('user-role-badge').textContent = currentUser.role.toUpperCase();
  document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  buildSidebar();
  navigate('dashboard');
}

const menus = {
  admin: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'patients', icon: 'fa-user-injured', label: 'Patients' },
    { id: 'doctors', icon: 'fa-user-md', label: 'Doctors' },
    { id: 'staff', icon: 'fa-user-nurse', label: 'Staff / Nurses' },
    { id: 'appointments', icon: 'fa-calendar-check', label: 'Appointments' },
    { id: 'admissions', icon: 'fa-bed', label: 'Admissions' },
    { id: 'wards', icon: 'fa-hospital', label: 'Wards' },
    { id: 'billing', icon: 'fa-file-invoice-dollar', label: 'Billing' },
    { id: 'reports', icon: 'fa-chart-bar', label: 'Reports' },
    { id: 'decision', icon: 'fa-sitemap', label: 'Decision Support' },
    { id: 'users', icon: 'fa-users-cog', label: 'Users' },
    { id: 'contact', icon: 'fa-phone-alt', label: 'Contact' }
  ],
  doctor: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'my-appointments', icon: 'fa-calendar-check', label: 'My Appointments' },
    { id: 'patients', icon: 'fa-user-injured', label: 'Patients' },
    { id: 'medical-records', icon: 'fa-notes-medical', label: 'Medical Records' },
    { id: 'prescriptions', icon: 'fa-prescription', label: 'Prescriptions' },
    { id: 'admissions', icon: 'fa-bed', label: 'Admissions' },
    { id: 'contact', icon: 'fa-phone-alt', label: 'Contact' }
  ],
  nurse: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'patients', icon: 'fa-user-injured', label: 'Patients' },
    { id: 'admissions', icon: 'fa-bed', label: 'Admissions' },
    { id: 'wards', icon: 'fa-hospital', label: 'Wards' },
    { id: 'appointments', icon: 'fa-calendar-check', label: 'Appointments' },
    { id: 'contact', icon: 'fa-phone-alt', label: 'Contact' }
  ],
  receptionist: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'patients', icon: 'fa-user-injured', label: 'Patients' },
    { id: 'appointments', icon: 'fa-calendar-check', label: 'Appointments' },
    { id: 'billing', icon: 'fa-file-invoice-dollar', label: 'Billing' },
    { id: 'wards', icon: 'fa-hospital', label: 'Wards' },
    { id: 'admissions', icon: 'fa-bed', label: 'Admissions' },
    { id: 'contact', icon: 'fa-phone-alt', label: 'Contact' }
  ],
  patient: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'book-appointment', icon: 'fa-calendar-plus', label: 'Book Appointment' },
    { id: 'my-appointments', icon: 'fa-calendar-check', label: 'My Appointments' },
    { id: 'my-prescriptions', icon: 'fa-prescription', label: 'My Prescriptions' },
    { id: 'my-records', icon: 'fa-notes-medical', label: 'Medical History' },
    { id: 'my-bills', icon: 'fa-file-invoice-dollar', label: 'My Bills' },
    { id: 'contact', icon: 'fa-phone-alt', label: 'Contact' }
  ]
};

function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  const items = menus[currentUser.role] || menus.admin;
  nav.innerHTML = items.map(m => `<a href="#" onclick="navigate('${m.id}');return false;" class="sidebar-link flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 transition" data-page="${m.id}"><i class="fas ${m.icon} w-5 text-center"></i><span>${m.label}</span></a>`).join('');
}

function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.sidebar-link').forEach(el => el.classList.toggle('active', el.dataset.page === page));
  const titles = { dashboard: 'Dashboard', patients: 'Patient Management', doctors: 'Doctor Management', staff: 'Staff & Nurses', appointments: 'Appointments', 'my-appointments': 'My Appointments', 'book-appointment': 'Book Appointment', admissions: 'Admissions', wards: 'Ward Management', billing: 'Billing', 'my-bills': 'My Bills', reports: 'Reports', decision: 'Decision Support Tool', users: 'User Management', 'medical-records': 'Medical Records', prescriptions: 'Prescriptions', 'my-prescriptions': 'My Prescriptions', 'my-records': 'Medical History', contact: 'Contact EverCare' };
  document.getElementById('page-title').textContent = titles[page] || page;
  renderPage(page);
}

function renderPage(page) {
  const c = document.getElementById('page-content');
  const db = loadDB();
  if (page === 'dashboard') c.innerHTML = renderDashboard(db);
  else if (page === 'patients') c.innerHTML = renderPatients(db);
  else if (page === 'doctors') c.innerHTML = renderDoctors(db);
  else if (page === 'staff') c.innerHTML = renderStaff(db);
  else if (page === 'appointments' || page === 'my-appointments') c.innerHTML = renderAppointments(db, page === 'my-appointments');
  else if (page === 'book-appointment') c.innerHTML = renderBookAppointment(db);
  else if (page === 'admissions') c.innerHTML = renderAdmissions(db);
  else if (page === 'wards') c.innerHTML = renderWards(db);
  else if (page === 'billing' || page === 'my-bills') c.innerHTML = renderBilling(db, page === 'my-bills');
  else if (page === 'reports') c.innerHTML = renderReports(db);
  else if (page === 'decision') c.innerHTML = renderDecisionTool();
  else if (page === 'users') c.innerHTML = renderUsers(db);
  else if (page === 'medical-records' || page === 'my-records') c.innerHTML = renderMedicalRecords(db, page === 'my-records');
  else if (page === 'prescriptions' || page === 'my-prescriptions') c.innerHTML = renderPrescriptions(db, page === 'my-prescriptions');
  else if (page === 'contact') c.innerHTML = renderContact();
}

function renderContact() {
  return `
  <div class="max-w-3xl">
    <div class="bg-white rounded-2xl shadow-sm border p-8">
      <div class="flex items-center gap-4 mb-6">
        <div class="w-14 h-14 rounded-2xl gradient-bg text-white flex items-center justify-center text-2xl">
          <i class="fas fa-hospital"></i>
        </div>
        <div>
          <h2 class="text-2xl font-bold text-teal-700">EverCare Hospital</h2>
          <p class="text-slate-500 text-sm">We are here to help you 24/7</p>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <div class="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
            <i class="fas fa-map-marker-alt text-teal-600 mt-1"></i>
            <div>
              <p class="font-medium">Address</p>
              <p class="text-sm text-slate-600">Plot 81, Block-E, Bashundhara R/A, Dhaka-1229, Bangladesh</p>
            </div>
          </div>
          <div class="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
            <i class="fas fa-phone text-teal-600 mt-1"></i>
            <div>
              <p class="font-medium">Phone</p>
              <p class="text-sm text-slate-600">+880 9612-345678</p>
              <p class="text-sm text-slate-600">Emergency: 10616</p>
            </div>
          </div>
          <div class="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
            <i class="fas fa-envelope text-teal-600 mt-1"></i>
            <div>
              <p class="font-medium">Email</p>
              <p class="text-sm text-slate-600">info@evercarebd.com</p>
              <p class="text-sm text-slate-600">appointment@evercarebd.com</p>
            </div>
          </div>
        </div>
        <div class="space-y-4">
          <div class="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
            <i class="fas fa-clock text-teal-600 mt-1"></i>
            <div>
              <p class="font-medium">Working Hours</p>
              <p class="text-sm text-slate-600">OPD: Sat–Thu 8:00 AM – 8:00 PM</p>
              <p class="text-sm text-slate-600">Emergency: 24 Hours Open</p>
            </div>
          </div>
          <div class="p-4 bg-teal-50 border border-teal-100 rounded-xl">
            <p class="font-medium text-teal-800 mb-2">Send a Message</p>
            <form onsubmit="event.preventDefault(); showToast('Message sent! We will contact you soon.'); this.reset();" class="space-y-2">
              <input name="name" placeholder="Your Name" required class="w-full border rounded-lg px-3 py-2 text-sm">
              <input name="phone" placeholder="Phone" class="w-full border rounded-lg px-3 py-2 text-sm">
              <textarea name="msg" rows="3" placeholder="Your message..." required class="w-full border rounded-lg px-3 py-2 text-sm"></textarea>
              <button type="submit" class="w-full gradient-bg text-white py-2 rounded-lg text-sm font-medium">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderDashboard(db) {
  const role = currentUser.role;
  let stats = '';
  if (role === 'admin' || role === 'receptionist') {
    stats = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
      ${statCard('Patients', db.patients.length, 'fa-user-injured', 'bg-blue-500', 'patients')}
      ${statCard('Doctors', db.doctors.length, 'fa-user-md', 'bg-teal-500', 'doctors')}
      ${statCard('Today Appts', db.appointments.filter(a => a.date === today()).length, 'fa-calendar', 'bg-indigo-500', 'appointments')}
      ${statCard('Pending Bills', db.bills.filter(b => b.status !== 'Paid').length, 'fa-file-invoice', 'bg-amber-500', 'billing')}
    </div>`;
  } else if (role === 'doctor') {
    stats = `<div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      ${statCard('My Scheduled', db.appointments.filter(a => a.doctorId === currentUser.doctorId && a.status === 'Scheduled').length, 'fa-calendar-check', 'bg-blue-500', 'my-appointments')}
      ${statCard('Prescriptions', db.prescriptions.filter(p => p.doctorId === currentUser.doctorId).length, 'fa-prescription', 'bg-teal-500', 'prescriptions')}
      ${statCard('Records', db.medicalRecords.filter(r => r.doctorId === currentUser.doctorId).length, 'fa-notes-medical', 'bg-indigo-500', 'medical-records')}
    </div>`;
  } else if (role === 'patient') {
    stats = `<div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      ${statCard('My Appointments', db.appointments.filter(a => a.patientId === currentUser.patientId).length, 'fa-calendar', 'bg-blue-500', 'my-appointments')}
      ${statCard('Prescriptions', db.prescriptions.filter(p => p.patientId === currentUser.patientId && p.status === 'Active').length, 'fa-pills', 'bg-teal-500', 'my-prescriptions')}
      ${statCard('Unpaid Bills', db.bills.filter(b => b.patientId === currentUser.patientId && b.status !== 'Paid').length, 'fa-file-invoice', 'bg-amber-500', 'my-bills')}
    </div>`;
  } else {
    stats = `<div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      ${statCard('Patients', db.patients.length, 'fa-user-injured', 'bg-blue-500', 'patients')}
      ${statCard('Available Beds', db.wards.reduce((s, w) => s + w.availableBeds, 0), 'fa-bed', 'bg-teal-500', 'wards')}
      ${statCard('Admissions', db.admissions.filter(a => a.status === 'Admitted').length, 'fa-hospital-user', 'bg-indigo-500', 'admissions')}
    </div>`;
  }

  // Analytics section mainly for admin/receptionist
  let analytics = '';
  if (role === 'admin' || role === 'receptionist') {
    const scheduled = db.appointments.filter(a => a.status === 'Scheduled').length;
    const completed = db.appointments.filter(a => a.status === 'Completed').length;
    const cancelled = db.appointments.filter(a => a.status === 'Cancelled').length;
    const revenue = db.bills.reduce((s, b) => s + (b.paid || 0), 0);
    const unpaidAmt = db.bills.filter(b => b.status !== 'Paid').reduce((s, b) => s + (b.total - (b.paid || 0)), 0);
    const occupiedBeds = db.wards.reduce((s, w) => s + (w.totalBeds - w.availableBeds), 0);
    const totalBeds = db.wards.reduce((s, w) => s + w.totalBeds, 0);

    analytics = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div class="bg-white rounded-2xl shadow-sm border p-5">
        <h3 class="font-semibold mb-4 flex items-center gap-2"><i class="fas fa-chart-pie text-teal-600"></i> Appointment Status</h3>
        <div class="h-56"><canvas id="apptChart"></canvas></div>
      </div>
      <div class="bg-white rounded-2xl shadow-sm border p-5">
        <h3 class="font-semibold mb-4 flex items-center gap-2"><i class="fas fa-chart-bar text-teal-600"></i> Revenue Overview</h3>
        <div class="h-56"><canvas id="revenueChart"></canvas></div>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      <div class="bg-white rounded-2xl border p-5">
        <p class="text-xs text-slate-500 uppercase tracking-wide">Total Revenue</p>
        <p class="text-2xl font-bold text-green-600 mt-1">৳${revenue.toLocaleString()}</p>
      </div>
      <div class="bg-white rounded-2xl border p-5">
        <p class="text-xs text-slate-500 uppercase tracking-wide">Outstanding</p>
        <p class="text-2xl font-bold text-amber-600 mt-1">৳${unpaidAmt.toLocaleString()}</p>
      </div>
      <div class="bg-white rounded-2xl border p-5">
        <p class="text-xs text-slate-500 uppercase tracking-wide">Bed Occupancy</p>
        <p class="text-2xl font-bold text-indigo-600 mt-1">${occupiedBeds}/${totalBeds}</p>
        <div class="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full bg-indigo-500 rounded-full" style="width:${totalBeds ? (occupiedBeds/totalBeds*100) : 0}%"></div>
        </div>
      </div>
    </div>`;
  }

  const recentAppts = `
  <div class="bg-white rounded-2xl shadow-sm border p-5">
    <h3 class="font-semibold text-lg mb-4 flex items-center gap-2"><i class="fas fa-calendar-day text-teal-600"></i> Recent Appointments</h3>
    <div class="space-y-3">
      ${db.appointments.slice(-6).reverse().map(a => {
        const p = db.patients.find(x => x.id === a.patientId);
        const d = db.doctors.find(x => x.id === a.doctorId);
        return `<div class="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-bold">${(p?.name||'?').charAt(0)}</div>
            <div>
              <p class="font-medium text-sm">${p?.name || 'Unknown'}</p>
              <p class="text-xs text-slate-500">${d?.name || ''} • ${a.date} ${a.time}</p>
            </div>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full ${statusColor(a.status)}">${a.status}</span>
        </div>`;
      }).join('') || '<p class="text-slate-400 text-sm">No appointments yet</p>'}
    </div>
  </div>`;

  setTimeout(() => {
    if (role === 'admin' || role === 'receptionist') {
      const scheduled = db.appointments.filter(a => a.status === 'Scheduled').length;
      const completed = db.appointments.filter(a => a.status === 'Completed').length;
      const cancelled = db.appointments.filter(a => a.status === 'Cancelled').length;
      const ctx1 = document.getElementById('apptChart');
      if (ctx1 && window.Chart) {
        new Chart(ctx1, {
          type: 'doughnut',
          data: {
            labels: ['Scheduled', 'Completed', 'Cancelled'],
            datasets: [{ data: [scheduled, completed, cancelled], backgroundColor: ['#3b82f6', '#10b981', '#ef4444'], borderWidth: 0 }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
        });
      }
      const paid = db.bills.filter(b => b.status === 'Paid').reduce((s,b)=>s+(b.paid||0),0);
      const unpaid = db.bills.filter(b => b.status !== 'Paid').reduce((s,b)=>s+(b.total-(b.paid||0)),0);
      const ctx2 = document.getElementById('revenueChart');
      if (ctx2 && window.Chart) {
        new Chart(ctx2, {
          type: 'bar',
          data: {
            labels: ['Collected', 'Outstanding'],
            datasets: [{ data: [paid, unpaid], backgroundColor: ['#10b981', '#f59e0b'], borderRadius: 8, barThickness: 48 }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
        });
      }
    }
  }, 100);

  return `
    <div class="mb-4">
      <h2 class="text-2xl font-bold">Welcome, ${currentUser.name}!</h2>
    </div>
    ${stats}
    ${analytics}
    <div class="grid grid-cols-1 ${role === 'admin' || role === 'receptionist' ? '' : 'lg:grid-cols-2'} gap-6">
      ${recentAppts}
    </div>`;
}


function statCard(title, value, icon, color, page) {
  const click = page ? `onclick="navigate('${page}')" style="cursor:pointer"` : '';
  return `<div ${click} class="bg-white rounded-xl shadow-sm border p-5 card-hover transition hover:border-blue-400 hover:ring-2 hover:ring-blue-200 hover:shadow-md ${page ? 'cursor-pointer' : ''}">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-slate-500">${title}</p>
        <p class="text-3xl font-bold mt-1">${value}</p>
      </div>
      <div class="w-12 h-12 rounded-xl ${color} text-white flex items-center justify-center text-xl">
        <i class="fas ${icon}"></i>
      </div>
    </div>
  </div>`;
}

function statusColor(s) {
  const map = { Scheduled: 'bg-blue-100 text-blue-700', Completed: 'bg-green-100 text-green-700', Cancelled: 'bg-red-100 text-red-700', Paid: 'bg-green-100 text-green-700', Unpaid: 'bg-red-100 text-red-700', Admitted: 'bg-indigo-100 text-indigo-700', Discharged: 'bg-green-100 text-green-700', Active: 'bg-green-100 text-green-700' };
  return map[s] || 'bg-slate-100 text-slate-600';
}

function today() { return new Date().toISOString().slice(0, 10); }

function renderPatients(db) {
  const canAdd = ['admin', 'receptionist', 'nurse'].includes(currentUser.role);
  return `<div class="flex justify-between items-center mb-5">
    <p class="text-slate-500">${db.patients.length} patients registered</p>
    ${canAdd ? `<button onclick="showPatientModal()" class="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium"><i class="fas fa-plus mr-1"></i> Add Patient</button>` : ''}
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    ${db.patients.map(p => {
      const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=${p.gender==='Female'?'ec4899':'3b82f6'}&color=fff&size=128`;
      const apptCount = db.appointments.filter(a => a.patientId === p.id).length;
      return `<div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 card-hover transition">
        <div class="flex items-center gap-4">
          <img src="${avatar}" class="w-16 h-16 rounded-full object-cover border-2 border-teal-100" alt="">
          <div class="flex-1 min-w-0">
            <h3 class="font-bold truncate">${p.name}</h3>
            <p class="text-xs text-slate-500">#${p.id} • ${p.gender} • ${p.bloodGroup || 'N/A'}</p>
            <p class="text-xs text-slate-400 mt-0.5"><i class="fas fa-phone text-teal-500 mr-1"></i>${p.phone || '-'}</p>
          </div>
        </div>
        <div class="mt-4 flex items-center justify-between text-xs">
          <span class="bg-slate-100 px-2 py-1 rounded">${apptCount} appointments</span>
          <button onclick="viewPatient(${p.id})" class="text-teal-600 font-medium hover:underline">View Profile →</button>
        </div>
      </div>`;
    }).join('')}
  </div>
  <div id="modal-root"></div>`;
}


function showPatientModal() {
  document.getElementById('modal-root').innerHTML = `<div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()"><div class="bg-white rounded-2xl w-full max-w-lg p-6"><h3 class="text-lg font-bold mb-4">Register New Patient</h3><form onsubmit="addPatient(event)" class="space-y-3"><input name="name" placeholder="Full Name" required class="w-full border rounded-lg px-3 py-2"><div class="grid grid-cols-2 gap-3"><input name="phone" placeholder="Phone" class="border rounded-lg px-3 py-2"><input name="email" type="email" placeholder="Email" class="border rounded-lg px-3 py-2"></div><div class="grid grid-cols-3 gap-3"><select name="gender" class="border rounded-lg px-3 py-2"><option>Male</option><option>Female</option><option>Other</option></select><input name="bloodGroup" placeholder="Blood" class="border rounded-lg px-3 py-2"><input name="dob" type="date" class="border rounded-lg px-3 py-2"></div><input name="address" placeholder="Address" class="w-full border rounded-lg px-3 py-2"><div class="flex gap-3 pt-2"><button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2 rounded-lg">Cancel</button><button type="submit" class="flex-1 gradient-bg text-white py-2 rounded-lg">Save</button></div></form></div></div>`;
}

function addPatient(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  db.patients.push({ id: getNextId('patients'), name: f.name.value, phone: f.phone.value, email: f.email.value, gender: f.gender.value, bloodGroup: f.bloodGroup.value, dob: f.dob.value, address: f.address.value, emergency: '' });
  saveDB(db);
  showToast('Patient registered');
  document.getElementById('modal-root').innerHTML = '';
  navigate('patients');
}

function viewPatient(id) {
  const db = loadDB();
  const p = db.patients.find(x => x.id === id);
  if (!p) return;
  const records = db.medicalRecords.filter(r => r.patientId === id);
  const appts = db.appointments.filter(a => a.patientId === id);
  const bills = db.bills.filter(b => b.patientId === id);
  const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=${p.gender==='Female'?'ec4899':'3b82f6'}&color=fff&size=128`;
  document.getElementById('modal-root').innerHTML = `
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()">
    <div class="bg-white rounded-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto shadow-2xl">
      <div class="flex items-center gap-4 mb-5">
        <img src="${avatar}" class="w-20 h-20 rounded-full border-4 border-teal-100">
        <div>
          <h3 class="text-xl font-bold">${p.name}</h3>
          <p class="text-sm text-slate-500">Patient ID #${p.id}</p>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-5 bg-slate-50 rounded-xl p-4">
        <div><span class="text-slate-400 text-xs">Gender</span><br><strong>${p.gender}</strong></div>
        <div><span class="text-slate-400 text-xs">Blood Group</span><br><strong>${p.bloodGroup || '-'}</strong></div>
        <div><span class="text-slate-400 text-xs">DOB</span><br><strong>${p.dob || '-'}</strong></div>
        <div><span class="text-slate-400 text-xs">Phone</span><br><strong>${p.phone || '-'}</strong></div>
        <div><span class="text-slate-400 text-xs">Email</span><br><strong class="truncate">${p.email || '-'}</strong></div>
        <div><span class="text-slate-400 text-xs">Address</span><br><strong>${p.address || '-'}</strong></div>
      </div>
      <h4 class="font-semibold mb-2 flex items-center gap-2"><i class="fas fa-calendar text-teal-600"></i> Appointments (${appts.length})</h4>
      <div class="space-y-2 mb-5 text-sm">${appts.length ? appts.map(a => {
        const d = db.doctors.find(x => x.id === a.doctorId);
        return `<div class="flex justify-between items-center bg-slate-50 p-3 rounded-lg"><div><p class="font-medium">${a.date} • ${a.time}</p><p class="text-xs text-slate-500">${d?.name || ''} — ${a.reason || ''}</p></div><span class="text-xs px-2 py-1 rounded-full ${statusColor(a.status)}">${a.status}</span></div>`;
      }).join('') : '<p class="text-slate-400 text-sm">No appointments</p>'}</div>
      <h4 class="font-semibold mb-2 flex items-center gap-2"><i class="fas fa-notes-medical text-teal-600"></i> Medical Records</h4>
      <div class="space-y-2 mb-5 text-sm">${records.length ? records.map(r => `<div class="bg-slate-50 p-3 rounded-lg"><strong>${r.diagnosis}</strong><span class="text-xs text-slate-400 ml-2">${r.date}</span><p class="text-slate-600 mt-1">${r.treatment || ''}</p></div>`).join('') : '<p class="text-slate-400 text-sm">No records</p>'}</div>
      <h4 class="font-semibold mb-2 flex items-center gap-2"><i class="fas fa-file-invoice-dollar text-teal-600"></i> Bills</h4>
      <div class="space-y-2 text-sm">${bills.length ? bills.map(b => `<div class="flex justify-between bg-slate-50 p-3 rounded-lg"><span>#${b.id} • ${b.billDate}</span><span class="font-medium">৳${b.total} <span class="text-xs ${statusColor(b.status)} px-1.5 py-0.5 rounded ml-1">${b.status}</span></span></div>`).join('') : '<p class="text-slate-400 text-sm">No bills</p>'}</div>
      <button onclick="document.getElementById('modal-root').innerHTML=''" class="mt-5 w-full border py-2.5 rounded-xl font-medium hover:bg-slate-50">Close</button>
    </div>
  </div>`;
}


function renderDoctors(db) {
  return `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">${db.doctors.map(d => { 
    const dept = db.departments.find(x => x.id === d.departmentId); 
    const img = d.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=0d9488&color=fff&size=128`;
    return `<div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden card-hover transition">
      <div class="h-40 bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center overflow-hidden">
        <img src="${img}" alt="${d.name}" class="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=0d9488&color=fff&size=128'">
      </div>
      <div class="p-5">
        <h3 class="font-bold text-lg">${d.name}</h3>
        <p class="text-sm text-teal-600 font-medium">${d.specialization}</p>
        <p class="text-xs text-slate-500 mt-1">${d.qualification}</p>
        <p class="text-xs text-slate-400">${dept?.name || ''}</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-base font-bold text-slate-800">৳${d.fee}</span>
          <span class="text-xs bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full">${d.days}</span>
        </div>
        <p class="text-xs text-slate-400 mt-2"><i class="far fa-clock mr-1"></i>${d.from} - ${d.to}</p>
      </div>
    </div>`; 
  }).join('')}</div>`;
}


function renderStaff(db) {
  return `<div class="bg-white rounded-xl shadow-sm border overflow-hidden"><table class="w-full text-sm"><thead class="bg-slate-50"><tr><th class="text-left px-4 py-3">Name</th><th class="text-left px-4 py-3">Position</th><th class="text-left px-4 py-3">Dept</th><th class="text-left px-4 py-3">Shift</th><th class="text-left px-4 py-3">Phone</th></tr></thead><tbody>${db.staff.map(s => { const dept = db.departments.find(x => x.id === s.departmentId); return `<tr class="border-t"><td class="px-4 py-3 font-medium">${s.name}</td><td class="px-4 py-3"><span class="bg-teal-100 text-teal-700 text-xs px-2 py-0.5 rounded">${s.position}</span></td><td class="px-4 py-3">${dept?.name || '-'}</td><td class="px-4 py-3">${s.shift}</td><td class="px-4 py-3">${s.phone}</td></tr>`; }).join('')}</tbody></table></div>`;
}

function renderAppointments(db, onlyMine) {
  let list = db.appointments;
  if (onlyMine) {
    if (currentUser.role === 'patient') list = list.filter(a => a.patientId === currentUser.patientId);
    if (currentUser.role === 'doctor') list = list.filter(a => a.doctorId === currentUser.doctorId);
  }
  const canManage = ['admin', 'receptionist', 'doctor'].includes(currentUser.role);
  const canCreate = ['admin', 'receptionist'].includes(currentUser.role);
  return `
  ${canCreate ? `<div class="mb-4"><button onclick="showCreateApptModal()" class="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium"><i class="fas fa-plus mr-1"></i> New Appointment</button></div>` : ''}
  <div class="bg-white rounded-xl shadow-sm border overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-600">
        <tr>
          <th class="text-left px-4 py-3">Date & Time</th>
          <th class="text-left px-4 py-3">Patient</th>
          <th class="text-left px-4 py-3">Doctor</th>
          <th class="text-left px-4 py-3">Reason</th>
          <th class="text-left px-4 py-3">Status</th>
          ${canManage ? '<th class="text-left px-4 py-3">Action</th>' : ''}
        </tr>
      </thead>
      <tbody>
        ${list.length ? list.slice().reverse().map(a => {
          const p = db.patients.find(x => x.id === a.patientId);
          const d = db.doctors.find(x => x.id === a.doctorId);
          const dimg = d?.image ? `<img src="${d.image}" class="w-8 h-8 rounded-full object-cover inline-block mr-2">` : '';
          return `<tr class="border-t hover:bg-slate-50">
            <td class="px-4 py-3"><div class="font-medium">${a.date}</div><div class="text-xs text-slate-400">${a.time}</div></td>
            <td class="px-4 py-3 font-medium">${p?.name || '-'}</td>
            <td class="px-4 py-3">${dimg}${d?.name || '-'}</td>
            <td class="px-4 py-3 text-slate-600">${a.reason || '-'}</td>
            <td class="px-4 py-3"><span class="text-xs px-2.5 py-1 rounded-full ${statusColor(a.status)}">${a.status}</span></td>
            ${canManage ? `<td class="px-4 py-3 space-x-2">${a.status === 'Scheduled' ? `<button onclick="updateApptStatus(${a.id},'Completed')" class="text-green-600 text-xs font-medium hover:underline">Complete</button><button onclick="updateApptStatus(${a.id},'Cancelled')" class="text-red-500 text-xs hover:underline">Cancel</button>` : '<span class="text-xs text-slate-400">—</span>'}</td>` : ''}
          </tr>`;
        }).join('') : '<tr><td colspan="6" class="px-4 py-10 text-center text-slate-400">No appointments found</td></tr>'}
      </tbody>
    </table>
  </div>
  <div id="modal-root"></div>`;
}

function showCreateApptModal() {
  const db = loadDB();
  document.getElementById('modal-root').innerHTML = `
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()">
    <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
      <h3 class="text-lg font-bold mb-4">Create Appointment</h3>
      <form onsubmit="staffCreateAppt(event)" class="space-y-3">
        <select name="patientId" required class="w-full border rounded-lg px-3 py-2.5"><option value="">Select Patient</option>${db.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select>
        <select name="doctorId" required class="w-full border rounded-lg px-3 py-2.5"><option value="">Select Doctor</option>${db.doctors.map(d => `<option value="${d.id}">${d.name} (${d.specialization})</option>`).join('')}</select>
        <div class="grid grid-cols-2 gap-3">
          <input type="date" name="date" required min="${today()}" class="border rounded-lg px-3 py-2.5">
          <input type="time" name="time" required class="border rounded-lg px-3 py-2.5">
        </div>
        <input name="reason" placeholder="Reason" class="w-full border rounded-lg px-3 py-2.5">
        <div class="flex gap-3 pt-1">
          <button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2.5 rounded-lg">Cancel</button>
          <button type="submit" class="flex-1 gradient-bg text-white py-2.5 rounded-lg font-medium">Create</button>
        </div>
      </form>
    </div>
  </div>`;
}

function staffCreateAppt(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  db.appointments.push({
    id: getNextId('appointments'),
    patientId: +f.patientId.value,
    doctorId: +f.doctorId.value,
    date: f.date.value,
    time: f.time.value,
    reason: f.reason.value,
    status: 'Scheduled',
    notes: ''
  });
  saveDB(db);
  showToast('Appointment created');
  document.getElementById('modal-root').innerHTML = '';
  navigate('appointments');
}


function updateApptStatus(id, status) {
  const db = loadDB();
  const a = db.appointments.find(x => x.id === id);
  if (a) { a.status = status; saveDB(db); showToast('Updated to ' + status); navigate(currentPage); }
}

function renderBookAppointment(db) {
  return `
  <div class="max-w-2xl">
    <div class="bg-white rounded-2xl shadow-sm border p-6 mb-6">
      <h3 class="font-bold text-lg mb-1">Book New Appointment</h3>
      <p class="text-sm text-slate-500 mb-5">Select a doctor and preferred time slot</p>
      <form onsubmit="bookAppointment(event)" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1.5">Choose Doctor</label>
          <div class="grid grid-cols-1 gap-3" id="doctor-select-list">
            ${db.doctors.map(d => {
              const img = d.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=0d9488&color=fff&size=80`;
              return `<label class="flex items-center gap-4 p-3 border rounded-xl cursor-pointer hover:border-teal-400 hover:bg-teal-50 transition has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50">
                <input type="radio" name="doctorId" value="${d.id}" required class="accent-teal-600">
                <img src="${img}" class="w-12 h-12 rounded-full object-cover">
                <div class="flex-1">
                  <p class="font-medium">${d.name}</p>
                  <p class="text-xs text-teal-600">${d.specialization} • ৳${d.fee}</p>
                  <p class="text-xs text-slate-400">${d.days} | ${d.from}-${d.to}</p>
                </div>
              </label>`;
            }).join('')}
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1.5">Date</label>
            <input type="date" name="date" required min="${today()}" class="w-full border rounded-xl px-3 py-2.5">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5">Time</label>
            <input type="time" name="time" required class="w-full border rounded-xl px-3 py-2.5">
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1.5">Reason / Symptoms</label>
          <textarea name="reason" rows="3" class="w-full border rounded-xl px-3 py-2.5" placeholder="Describe your problem briefly..."></textarea>
        </div>
        <button type="submit" class="w-full gradient-bg text-white py-3 rounded-xl font-semibold text-base">Confirm Appointment</button>
      </form>
    </div>
  </div>`;
}


function bookAppointment(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  if (!currentUser.patientId) { showToast('Only patients can book', 'error'); return; }
  const exists = db.appointments.find(a => a.patientId === currentUser.patientId && a.doctorId == f.doctorId.value && a.date === f.date.value && a.time === f.time.value && a.status === 'Scheduled');
  if (exists) { showToast('Slot already booked', 'error'); return; }
  db.appointments.push({ id: getNextId('appointments'), patientId: currentUser.patientId, doctorId: +f.doctorId.value, date: f.date.value, time: f.time.value, reason: f.reason.value, status: 'Scheduled', notes: '' });
  saveDB(db);
  showToast('Appointment booked!');
  navigate('my-appointments');
}

function renderAdmissions(db) {
  return `<div class="bg-white rounded-xl shadow-sm border overflow-hidden"><table class="w-full text-sm"><thead class="bg-slate-50"><tr><th class="text-left px-4 py-3">Patient</th><th class="text-left px-4 py-3">Ward</th><th class="text-left px-4 py-3">Type</th><th class="text-left px-4 py-3">Triage</th><th class="text-left px-4 py-3">Bed</th><th class="text-left px-4 py-3">Status</th></tr></thead><tbody>${db.admissions.map(a => { const p = db.patients.find(x => x.id === a.patientId); const w = db.wards.find(x => x.id === a.wardId); return `<tr class="border-t"><td class="px-4 py-3 font-medium">${p?.name || '-'}</td><td class="px-4 py-3">${w?.name || '-'}</td><td class="px-4 py-3">${a.type}</td><td class="px-4 py-3"><span class="text-xs px-2 py-0.5 rounded ${a.triage === 'Critical' ? 'bg-red-100 text-red-700' : a.triage === 'Urgent' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}">${a.triage}</span></td><td class="px-4 py-3">${a.bed || '-'}</td><td class="px-4 py-3"><span class="text-xs px-2 py-1 rounded-full ${statusColor(a.status)}">${a.status}</span></td></tr>`; }).join('') || '<tr><td colspan="6" class="px-4 py-8 text-center text-slate-400">No admissions</td></tr>'}</tbody></table></div>`;
}

function renderWards(db) {
  return `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">${db.wards.map(w => `<div class="bg-white rounded-xl shadow-sm border p-5"><div class="flex justify-between mb-3"><h3 class="font-bold">${w.name}</h3><span class="text-xs bg-slate-100 px-2 py-1 rounded">${w.type}</span></div><div class="space-y-2 text-sm"><div class="flex justify-between"><span class="text-slate-500">Total</span><span>${w.totalBeds}</span></div><div class="flex justify-between"><span class="text-slate-500">Available</span><span class="text-green-600 font-medium">${w.availableBeds}</span></div><div class="flex justify-between"><span class="text-slate-500">Charge/Day</span><span>৳${w.charge}</span></div></div><div class="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-teal-500 rounded-full" style="width:${((w.totalBeds - w.availableBeds) / w.totalBeds * 100)}%"></div></div></div>`).join('')}</div>`;
}

function renderBilling(db, onlyMine) {
  let list = onlyMine ? db.bills.filter(b => b.patientId === currentUser.patientId) : db.bills;
  const canCreate = ['admin', 'receptionist'].includes(currentUser.role);
  const isPatient = currentUser.role === 'patient';
  const totalPaid = list.reduce((s,b) => s + (b.paid||0), 0);
  const totalDue = list.reduce((s,b) => s + (b.total - (b.paid||0)), 0);
  return `
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
    <div class="bg-white rounded-xl border p-4"><p class="text-xs text-slate-500">Total Bills</p><p class="text-2xl font-bold">${list.length}</p></div>
    <div class="bg-white rounded-xl border p-4"><p class="text-xs text-slate-500">Collected</p><p class="text-2xl font-bold text-green-600">৳${totalPaid.toLocaleString()}</p></div>
    <div class="bg-white rounded-xl border p-4"><p class="text-xs text-slate-500">Outstanding</p><p class="text-2xl font-bold text-amber-600">৳${totalDue.toLocaleString()}</p></div>
  </div>
  ${canCreate ? `<div class="mb-4"><button onclick="showBillModal()" class="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium"><i class="fas fa-plus mr-1"></i> Create Bill</button></div>` : ''}
  <div class="bg-white rounded-xl shadow-sm border overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-600">
        <tr>
          <th class="text-left px-4 py-3">Bill #</th>
          ${!isPatient ? '<th class="text-left px-4 py-3">Patient</th>' : ''}
          <th class="text-left px-4 py-3">Date</th>
          <th class="text-left px-4 py-3">Doctor Fee</th>
          <th class="text-left px-4 py-3">Room</th>
          <th class="text-left px-4 py-3">Medicine</th>
          <th class="text-left px-4 py-3">Total</th>
          <th class="text-left px-4 py-3">Status</th>
          <th class="text-left px-4 py-3">Action</th>
        </tr>
      </thead>
      <tbody>
        ${list.length ? list.map(b => {
          const p = db.patients.find(x => x.id === b.patientId);
          let actionBtn = '<span class="text-xs text-slate-400">—</span>';
          if (b.status !== 'Paid') {
            if (canCreate) actionBtn = `<button onclick="markBillPaid(${b.id})" class="text-green-600 text-xs font-medium hover:underline">Mark Paid</button>`;
            if (isPatient) actionBtn = `<button onclick="payBill(${b.id})" class="gradient-bg text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:opacity-90"><i class="fas fa-credit-card mr-1"></i>Pay Now</button>`;
          } else {
            actionBtn = '<span class="text-xs text-green-600 font-medium">Paid ✓</span>';
          }
          return `<tr class="border-t hover:bg-slate-50">
            <td class="px-4 py-3 font-medium">#${b.id}</td>
            ${!isPatient ? `<td class="px-4 py-3">${p?.name || '-'}</td>` : ''}
            <td class="px-4 py-3">${b.billDate}</td>
            <td class="px-4 py-3">৳${b.doctorFee||0}</td>
            <td class="px-4 py-3">৳${b.roomCharge||0}</td>
            <td class="px-4 py-3">৳${b.medicineCharge||0}</td>
            <td class="px-4 py-3 font-bold">৳${b.total.toLocaleString()}</td>
            <td class="px-4 py-3"><span class="text-xs px-2 py-1 rounded-full ${statusColor(b.status)}">${b.status}</span></td>
            <td class="px-4 py-3">${actionBtn}</td>
          </tr>`;
        }).join('') : '<tr><td colspan="9" class="px-4 py-10 text-center text-slate-400">No bills found</td></tr>'}
      </tbody>
    </table>
  </div>
  <div id="modal-root"></div>`;
}

function payBill(id) {
  const db = loadDB();
  const b = db.bills.find(x => x.id === id);
  if (!b || b.status === 'Paid') return;
  document.getElementById('modal-root').innerHTML = `
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()">
    <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
      <h3 class="text-lg font-bold mb-1">Pay Bill #${b.id}</h3>
      <p class="text-slate-500 text-sm mb-4">Amount due: <strong class="text-teal-700 text-lg">৳${(b.total - (b.paid||0)).toLocaleString()}</strong></p>
      <form onsubmit="confirmPay(event, ${b.id})" class="space-y-3">
        <div>
          <label class="block text-sm font-medium mb-1">Payment Method</label>
          <select name="method" required class="w-full border rounded-lg px-3 py-2.5">
            <option value="bKash">bKash</option>
            <option value="Nagad">Nagad</option>
            <option value="Card">Credit / Debit Card</option>
            <option value="Cash">Cash at Counter</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Transaction ID / Note (optional)</label>
          <input name="trx" placeholder="e.g. TXN123456" class="w-full border rounded-lg px-3 py-2.5">
        </div>
        <div class="flex gap-3 pt-2">
          <button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2.5 rounded-lg">Cancel</button>
          <button type="submit" class="flex-1 gradient-bg text-white py-2.5 rounded-lg font-medium">Confirm Payment</button>
        </div>
      </form>
    </div>
  </div>`;
}

function confirmPay(e, id) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  const b = db.bills.find(x => x.id === id);
  if (b) {
    b.paid = b.total;
    b.status = 'Paid';
    b.method = f.method.value;
    b.trx = f.trx.value || '';
    saveDB(db);
    showToast('Payment successful! Thank you.');
    document.getElementById('modal-root').innerHTML = '';
    navigate('my-bills');
  }
}

function showBillModal() {
  const db = loadDB();
  document.getElementById('modal-root').innerHTML = `
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()">
    <div class="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl">
      <h3 class="text-lg font-bold mb-4">Create New Bill</h3>
      <form onsubmit="createBill(event)" class="space-y-3">
        <select name="patientId" required class="w-full border rounded-lg px-3 py-2.5">
          <option value="">Select Patient</option>
          ${db.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
        </select>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="text-xs text-slate-500">Doctor Fee</label><input type="number" name="doctorFee" value="1000" class="w-full border rounded-lg px-3 py-2"></div>
          <div><label class="text-xs text-slate-500">Room Charge</label><input type="number" name="roomCharge" value="0" class="w-full border rounded-lg px-3 py-2"></div>
          <div><label class="text-xs text-slate-500">Medicine</label><input type="number" name="medicineCharge" value="0" class="w-full border rounded-lg px-3 py-2"></div>
          <div><label class="text-xs text-slate-500">Test Charge</label><input type="number" name="testCharge" value="0" class="w-full border rounded-lg px-3 py-2"></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2.5 rounded-lg">Cancel</button>
          <button type="submit" class="flex-1 gradient-bg text-white py-2.5 rounded-lg font-medium">Create Bill</button>
        </div>
      </form>
    </div>
  </div>`;
}

function createBill(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  const doctorFee = +f.doctorFee.value || 0;
  const roomCharge = +f.roomCharge.value || 0;
  const medicineCharge = +f.medicineCharge.value || 0;
  const testCharge = +f.testCharge.value || 0;
  const total = doctorFee + roomCharge + medicineCharge + testCharge;
  db.bills.push({
    id: getNextId('bills'),
    patientId: +f.patientId.value,
    billDate: today(),
    doctorFee, roomCharge, medicineCharge, testCharge,
    other: 0, discount: 0, total, paid: 0,
    status: 'Unpaid', method: ''
  });
  saveDB(db);
  showToast('Bill created successfully');
  document.getElementById('modal-root').innerHTML = '';
  navigate('billing');
}

function markBillPaid(id) {
  const db = loadDB();
  const b = db.bills.find(x => x.id === id);
  if (b) {
    b.paid = b.total;
    b.status = 'Paid';
    b.method = 'Cash';
    saveDB(db);
    showToast('Bill marked as Paid');
    navigate('billing');
  }
}


function renderMedicalRecords(db, onlyMine) {
  let list = onlyMine ? db.medicalRecords.filter(r => r.patientId === currentUser.patientId) : db.medicalRecords;
  const canAdd = currentUser.role === 'doctor';
  return `${canAdd ? `<div class="mb-4"><button onclick="showRecordModal()" class="gradient-bg text-white px-4 py-2 rounded-lg text-sm"><i class="fas fa-plus mr-1"></i> Add Record</button></div>` : ''}<div class="space-y-4">${list.slice().reverse().map(r => { const p = db.patients.find(x => x.id === r.patientId); const d = db.doctors.find(x => x.id === r.doctorId); return `<div class="bg-white rounded-xl shadow-sm border p-5"><h3 class="font-bold">${r.diagnosis}</h3><p class="text-sm text-slate-500">${p?.name || ''} • ${d?.name || ''} • ${r.date}</p><div class="mt-3 text-sm"><span class="text-slate-500">Symptoms:</span> ${r.symptoms || '-'} <br><span class="text-slate-500">Treatment:</span> ${r.treatment || '-'}</div></div>`; }).join('') || '<p class="text-slate-400 text-center py-8">No records</p>'}</div><div id="modal-root"></div>`;
}

function showRecordModal() {
  const db = loadDB();
  document.getElementById('modal-root').innerHTML = `<div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()"><div class="bg-white rounded-2xl w-full max-w-lg p-6"><h3 class="font-bold text-lg mb-4">Add Medical Record</h3><form onsubmit="addRecord(event)" class="space-y-3"><select name="patientId" required class="w-full border rounded-lg px-3 py-2"><option value="">Select Patient</option>${db.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select><input name="diagnosis" placeholder="Diagnosis" required class="w-full border rounded-lg px-3 py-2"><textarea name="symptoms" placeholder="Symptoms" class="w-full border rounded-lg px-3 py-2" rows="2"></textarea><textarea name="treatment" placeholder="Treatment" class="w-full border rounded-lg px-3 py-2" rows="2"></textarea><div class="flex gap-3"><button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2 rounded-lg">Cancel</button><button type="submit" class="flex-1 gradient-bg text-white py-2 rounded-lg">Save</button></div></form></div></div>`;
}

function addRecord(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  db.medicalRecords.push({ id: getNextId('medicalRecords'), patientId: +f.patientId.value, doctorId: currentUser.doctorId, diagnosis: f.diagnosis.value, symptoms: f.symptoms.value, treatment: f.treatment.value, notes: '', date: today() });
  saveDB(db);
  showToast('Record added');
  document.getElementById('modal-root').innerHTML = '';
  navigate('medical-records');
}

function renderPrescriptions(db, onlyMine) {
  let list = onlyMine ? db.prescriptions.filter(p => p.patientId === currentUser.patientId) : db.prescriptions;
  const canAdd = currentUser.role === 'doctor';
  return `${canAdd ? `<div class="mb-4"><button onclick="showRxModal()" class="gradient-bg text-white px-4 py-2 rounded-lg text-sm"><i class="fas fa-plus mr-1"></i> New Prescription</button></div>` : ''}<div class="grid grid-cols-1 md:grid-cols-2 gap-4">${list.slice().reverse().map(rx => { const p = db.patients.find(x => x.id === rx.patientId); const d = db.doctors.find(x => x.id === rx.doctorId); return `<div class="bg-white rounded-xl shadow-sm border p-5"><div class="flex justify-between"><h3 class="font-bold text-primary-700">${rx.medicine}</h3><span class="text-xs px-2 py-1 rounded-full ${statusColor(rx.status)}">${rx.status}</span></div><p class="text-sm text-slate-500 mt-1">${p?.name || ''} • ${d?.name || ''}</p><div class="mt-3 grid grid-cols-3 gap-2 text-sm"><div><span class="text-slate-400 text-xs">Dosage</span><br>${rx.dosage}</div><div><span class="text-slate-400 text-xs">Freq</span><br>${rx.frequency}</div><div><span class="text-slate-400 text-xs">Duration</span><br>${rx.duration}</div></div><p class="text-xs text-slate-400 mt-2">${rx.date}</p></div>`; }).join('') || '<p class="text-slate-400 col-span-2 text-center py-8">No prescriptions</p>'}</div><div id="modal-root"></div>`;
}

function showRxModal() {
  const db = loadDB();
  document.getElementById('modal-root').innerHTML = `<div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onclick="if(event.target===this)this.remove()"><div class="bg-white rounded-2xl w-full max-w-lg p-6"><h3 class="font-bold text-lg mb-4">Create Prescription</h3><form onsubmit="addRx(event)" class="space-y-3"><select name="patientId" required class="w-full border rounded-lg px-3 py-2"><option value="">Select Patient</option>${db.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select><input name="medicine" placeholder="Medicine" required class="w-full border rounded-lg px-3 py-2"><div class="grid grid-cols-3 gap-3"><input name="dosage" placeholder="Dosage" class="border rounded-lg px-3 py-2"><input name="frequency" placeholder="Frequency" class="border rounded-lg px-3 py-2"><input name="duration" placeholder="Duration" class="border rounded-lg px-3 py-2"></div><textarea name="instructions" placeholder="Instructions" class="w-full border rounded-lg px-3 py-2" rows="2"></textarea><div class="flex gap-3"><button type="button" onclick="document.getElementById('modal-root').innerHTML=''" class="flex-1 border py-2 rounded-lg">Cancel</button><button type="submit" class="flex-1 gradient-bg text-white py-2 rounded-lg">Prescribe</button></div></form></div></div>`;
}

function addRx(e) {
  e.preventDefault();
  const f = e.target;
  const db = loadDB();
  db.prescriptions.push({ id: getNextId('prescriptions'), patientId: +f.patientId.value, doctorId: currentUser.doctorId, medicine: f.medicine.value, dosage: f.dosage.value, frequency: f.frequency.value, duration: f.duration.value, instructions: f.instructions.value, date: today(), status: 'Active' });
  saveDB(db);
  showToast('Prescription created');
  document.getElementById('modal-root').innerHTML = '';
  navigate('prescriptions');
}

function renderDecisionTool() {
  return `<div class="max-w-3xl"><div class="bg-white rounded-xl shadow-sm border p-6 mb-6"><h3 class="font-bold text-lg mb-2"><i class="fas fa-sitemap text-primary-600 mr-2"></i>Patient Pathway Decision Support</h3><p class="text-sm text-slate-500 mb-5">From Decision Tree & Decision Table (DFD Lab Report)</p><form onsubmit="runDecision(event)" class="space-y-4"><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-medium mb-1">Entry Path</label><select name="entry" class="w-full border rounded-lg px-3 py-2"><option value="Critical">Critical</option><option value="Urgent">Urgent</option><option value="OPD">OPD</option></select></div><div><label class="block text-sm font-medium mb-1">Tests Needed?</label><select name="tests" class="w-full border rounded-lg px-3 py-2"><option value="-">-</option><option value="Y">Yes</option><option value="N">No</option></select></div><div><label class="block text-sm font-medium mb-1">Admission Needed?</label><select name="admission" class="w-full border rounded-lg px-3 py-2"><option value="-">-</option><option value="Y">Yes</option><option value="N">No</option></select></div><div><label class="block text-sm font-medium mb-1">Bed Available?</label><select name="bed" class="w-full border rounded-lg px-3 py-2"><option value="-">-</option><option value="Y">Yes</option><option value="N">No</option></select></div><div><label class="block text-sm font-medium mb-1">Surgery Needed?</label><select name="surgery" class="w-full border rounded-lg px-3 py-2"><option value="-">-</option><option value="Y">Yes</option><option value="N">No</option></select></div><div><label class="block text-sm font-medium mb-1">Patient Improving?</label><select name="improving" class="w-full border rounded-lg px-3 py-2"><option value="-">-</option><option value="Y">Yes</option><option value="N">No</option></select></div></div><button type="submit" class="gradient-bg text-white px-6 py-2.5 rounded-lg font-medium">Evaluate Rule</button></form><div id="decision-result" class="mt-5 hidden"></div></div><div class="bg-white rounded-xl shadow-sm border p-6"><h3 class="font-bold mb-3">Decision Table Reference</h3><div class="overflow-x-auto text-xs"><table class="w-full"><thead><tr class="bg-slate-800 text-white"><th class="px-2 py-2 text-left">Rule</th><th class="px-2 py-2 text-left">Entry</th><th class="px-2 py-2">Tests</th><th class="px-2 py-2">Admit</th><th class="px-2 py-2">Bed</th><th class="px-2 py-2">Surg</th><th class="px-2 py-2">Impr</th><th class="px-2 py-2 text-left">Action</th></tr></thead><tbody><tr class="border-b"><td class="px-2 py-1.5 font-medium">R1</td><td>Critical</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="px-2">Immediate ER → ICU/OT</td></tr><tr class="border-b bg-slate-50"><td class="px-2 py-1.5 font-medium">R2</td><td>OPD</td><td>Y</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="px-2">Lab tests → recheck</td></tr><tr class="border-b"><td class="px-2 py-1.5 font-medium">R3</td><td>Urgent</td><td>-</td><td>N</td><td>-</td><td>-</td><td>-</td><td class="px-2">ER obs → Rx → END</td></tr><tr class="border-b bg-slate-50"><td class="px-2 py-1.5 font-medium">R4</td><td>OPD</td><td>N</td><td>N</td><td>-</td><td>-</td><td>-</td><td class="px-2">Prescription → END</td></tr><tr class="border-b"><td class="px-2 py-1.5 font-medium">R5</td><td>Urgent/OPD</td><td>-</td><td>Y</td><td>N</td><td>-</td><td>-</td><td class="px-2">Waiting list / Refer</td></tr><tr class="border-b bg-slate-50"><td class="px-2 py-1.5 font-medium">R6</td><td>Urgent/OPD</td><td>-</td><td>Y</td><td>Y</td><td>Y</td><td>Y</td><td class="px-2">Admit + Surgery → END</td></tr><tr class="border-b"><td class="px-2 py-1.5 font-medium">R7</td><td>Urgent/OPD</td><td>-</td><td>Y</td><td>Y</td><td>Y</td><td>N</td><td class="px-2">Admit + Surgery + reassess</td></tr><tr class="border-b bg-slate-50"><td class="px-2 py-1.5 font-medium">R8</td><td>Urgent/OPD</td><td>-</td><td>Y</td><td>Y</td><td>N</td><td>Y</td><td class="px-2">Admit + Medical → END</td></tr><tr class="border-b"><td class="px-2 py-1.5 font-medium">R9</td><td>Urgent/OPD</td><td>-</td><td>Y</td><td>Y</td><td>N</td><td>N</td><td class="px-2">Admit + Medical + reassess</td></tr></tbody></table></div></div></div>`;
}

function runDecision(e) {
  e.preventDefault();
  const f = e.target;
  const result = evaluateDecisionTable(f.entry.value, f.tests.value, f.admission.value, f.bed.value, f.surgery.value, f.improving.value);
  const el = document.getElementById('decision-result');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-xl p-5"><p class="text-sm text-slate-500 mb-1">Matched Rule</p><p class="text-2xl font-bold text-primary-700 mb-2">${result.rule}</p><p class="text-slate-700"><strong>Action:</strong> ${result.action}</p></div>`;
}

function renderReports(db) {
  const totalRevenue = db.bills.reduce((s, b) => s + (b.paid || 0), 0);
  const unpaid = db.bills.filter(b => b.status !== 'Paid').reduce((s, b) => s + (b.total - b.paid), 0);
  return `<div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">${statCard('Total Patients', db.patients.length, 'fa-users', 'bg-blue-500')}${statCard('Revenue', '৳' + totalRevenue.toLocaleString(), 'fa-money-bill', 'bg-green-500')}${statCard('Outstanding', '৳' + unpaid.toLocaleString(), 'fa-exclamation-circle', 'bg-amber-500')}</div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6"><div class="bg-white rounded-xl shadow-sm border p-5"><h3 class="font-semibold mb-4">Appointments by Status</h3>${['Scheduled', 'Completed', 'Cancelled'].map(s => `<div class="flex justify-between mb-2"><span>${s}</span><span class="font-medium">${db.appointments.filter(a => a.status === s).length}</span></div>`).join('')}</div><div class="bg-white rounded-xl shadow-sm border p-5"><h3 class="font-semibold mb-4">Ward Occupancy</h3>${db.wards.map(w => `<div class="mb-3"><div class="flex justify-between text-sm mb-1"><span>${w.name}</span><span>${w.totalBeds - w.availableBeds}/${w.totalBeds}</span></div><div class="h-2 bg-slate-100 rounded-full"><div class="h-full bg-teal-500 rounded-full" style="width:${((w.totalBeds - w.availableBeds) / w.totalBeds * 100)}%"></div></div></div>`).join('')}</div></div>`;
}

function renderUsers(db) {
  return `<div class="bg-white rounded-xl shadow-sm border overflow-hidden"><table class="w-full text-sm"><thead class="bg-slate-50"><tr><th class="text-left px-4 py-3">Username</th><th class="text-left px-4 py-3">Name</th><th class="text-left px-4 py-3">Role</th><th class="text-left px-4 py-3">Email</th><th class="text-left px-4 py-3">Status</th></tr></thead><tbody>${db.users.map(u => `<tr class="border-t"><td class="px-4 py-3 font-medium">${u.username}</td><td class="px-4 py-3">${u.name}</td><td class="px-4 py-3"><span class="text-xs px-2 py-0.5 rounded bg-slate-100">${u.role}</span></td><td class="px-4 py-3">${u.email}</td><td class="px-4 py-3">${u.active ? '<span class="text-green-600">Active</span>' : 'Inactive'}</td></tr>`).join('')}</tbody></table></div>`;
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-icon').className = type === 'error' ? 'fas fa-exclamation-circle text-red-400' : 'fas fa-check-circle text-green-400';
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}

(function init() {
  const session = localStorage.getItem('hms_session');
  if (session) { currentUser = JSON.parse(session); showApp(); }
})();
