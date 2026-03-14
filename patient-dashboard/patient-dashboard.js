// ═══════════════════════════════════════
//  DASHBOARD PAGE — Translations & Logic
// ═══════════════════════════════════════

// Extend global translations
translations.en = Object.assign(translations.en, {
    "dash_badge": "Patient Terminal",
    "welcome_back": "Welcome back,",
    "dash_intro": "Manage your medical appointments, AI diagnoses, and health progress from one central place.",
    "dash_stat_appt": "Upcoming Appointments",
    "dash_stat_diag": "AI Scans Performed",
    "dash_stat_health": "Current Health Status",
    "status_ready": "Ready",
    "status_stable": "Stable",
    "dash_upcoming": "Upcoming Appointments",
    "btn_book_new": "+ New",
    "dash_no_appts": "No upcoming appointments scheduled.",
    "dash_diagnoses": "Recent AI Analyses",
    "dash_btn_new_diag": "Scan Now",
    "lbl_result": "Result",
    "dash_notifications": "Notifications",
    "quick_actions": "Quick Actions",
    "view_all": "View All",
    "join_chat": "Join Chat",
    "cancel_appt": "Cancel"
});

translations.ar = Object.assign(translations.ar, {
    "dash_badge": "محطة المريض",
    "welcome_back": "مرحباً بك مجدداً،",
    "dash_intro": "إدارة مواعيدك الطبية، وتشخيصات الذكاء الاصطناعي، وتقدمك الصحي من مكان واحد.",
    "dash_stat_appt": "المواعيد القادمة",
    "dash_stat_diag": "عمليات فحص الذكاء الاصطناعي",
    "dash_stat_health": "الحالة الصحية الحالية",
    "status_ready": "جاهز",
    "status_stable": "مستقر",
    "dash_upcoming": "المواعيد القادمة",
    "btn_book_new": "+ جديد",
    "dash_no_appts": "لا توجد مواعيد قادمة مجدولة.",
    "dash_diagnoses": "تحليلات الذكاء الاصطناعي الأخيرة",
    "dash_btn_new_diag": "افحص الآن",
    "lbl_result": "النتيجة",
    "dash_notifications": "التنبيهات",
    "quick_actions": "إجراءات سريعة",
    "view_all": "عرض الكل",
    "join_chat": "انضم للمحادثة",
    "cancel_appt": "إلغاء"
});

// ═══════════════════════
//  Logic & Data
// ═══════════════════════

function updateClock() {
    const timeEl = document.getElementById('currentTime');
    const dateEl = document.getElementById('currentDate');
    const now = new Date();
    
    timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    dateEl.textContent = now.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

// Intersection Observer for reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

function initReveals() {
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });
}

async function loadDashboard() {
    const lang = localStorage.getItem('mediai_lang') || 'en';
    const appointments = JSON.parse(localStorage.getItem('mediai_appointments') || '[]');
    const diagnoses = [
        { date: '2026-03-10', type: 'X-Ray (Bone Fracture)', result: 'No Fracture Detected', status: 'Success' },
        { date: '2026-03-05', type: 'Skin Image (Dermatology)', result: 'Normal Mole', status: 'Success' }
    ];

    // Stats
    document.getElementById('stat-appointments').textContent = appointments.length;
    document.getElementById('stat-diagnoses').textContent = diagnoses.length;

    // Name
    const userName = localStorage.getItem('mediai_user_name') || 'Patient';
    document.getElementById('dashPatientName').textContent = userName;

    // Appointments Grid
    const apptGrid = document.getElementById('appointmentsGrid');
    const noAppts = document.getElementById('noAppts');

    if (appointments.length > 0) {
        noAppts.classList.add('d-none');
        apptGrid.innerHTML = '';
        
        appointments.forEach(app => {
            const initials = app.doctorName.split(' ').map(n => n[0]).join('').slice(1,3);
            const card = document.createElement('div');
            card.className = 'col-md-6 reveal-up';
            card.innerHTML = `
                <div class="glass-card p-3 appt-item-card h-100">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="appt-doc-avatar bg-primary">${initials}</div>
                            <div>
                                <p class="fw-bold mb-0 small">${app.doctorName}</p>
                                <p class="extra-small text-primary mb-0">${app.specialty}</p>
                            </div>
                        </div>
                        <span class="badge bg-soft-primary text-primary extra-small">${app.status}</span>
                    </div>
                    <div class="mb-3">
                        <div class="d-flex align-items-center gap-2 extra-small text-muted mb-1">
                            <i class="bi bi-calendar"></i> ${app.date}
                        </div>
                        <div class="d-flex align-items-center gap-2 extra-small text-muted">
                            <i class="bi bi-clock"></i> ${app.time}
                        </div>
                    </div>
                    <div class="d-flex gap-2">
                        <a href="../chat/chat.html" class="btn btn-primary btn-sm rounded-pill flex-grow-1 extra-small fw-bold">${translations[lang].join_chat}</a>
                        <button class="btn btn-outline-danger btn-sm rounded-pill px-3 extra-small fw-bold">${translations[lang].cancel_appt}</button>
                    </div>
                </div>
            `;
            apptGrid.appendChild(card);
        });
    }

    // Diagnoses Table
    const diagTable = document.getElementById('diagnosesTable');
    diagTable.innerHTML = '';
    
    diagnoses.forEach(diag => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="ps-4 small">${diag.date}</td>
            <td class="small fw-bold">${diag.type}</td>
            <td><span class="badge bg-soft-success text-success">${diag.result}</span></td>
            <td class="text-end pe-4">
                <button class="btn btn-link py-0 text-primary"><i class="bi bi-download"></i></button>
            </td>
        `;
        diagTable.appendChild(row);
    });

    initReveals();
}

// Auth Guard
document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('mediai_auth_role');
    if (!role) {
        window.location.href = '../login/login.html';
        return;
    }
    if (role === 'doctor') {
        window.location.href = '../doctor-dashboard/doctor-dashboard.html';
        return;
    }

    updateClock();
    setInterval(updateClock, 1000);
    loadDashboard();
});
