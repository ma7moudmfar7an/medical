translations.en = Object.assign(translations.en, {
    "badge_doctor_portal": "Doctor Portal",
    "nav_chat_patients": "Patient Chat",
    "nav_prof_dash": "Dashboard",
    "doc_dash_welcome": "Welcome, Doctor!",
    "stat_today": "Today's Appointments",
    "stat_reports": "New Patient Reports",
    "stat_urgent": "Urgent AI Flags",
    "doc_sched_title": "Today's Schedule",
    "btn_view_details": "View Details",
    "doc_reports_title": "Pending AI Reports Review",
    "th_patient": "Patient",
    "th_type": "Scan Type",
    "th_ai_result": "AI Result",
    "th_action": "Action",
    "btn_review": "Review"
});

translations.ar = Object.assign(translations.ar, {
    "badge_doctor_portal": "بوابة الطبيب",
    "nav_chat_patients": "محادثة المرضى",
    "nav_prof_dash": "لوحة التحكم",
    "doc_dash_welcome": "مرحباً أيها الطبيب!",
    "stat_today": "مواعيد اليوم",
    "stat_reports": "تقارير المرضى الجديدة",
    "stat_urgent": "تنبيهات الذكاء الاصطناعي العاجلة",
    "doc_sched_title": "جدول اليوم",
    "btn_view_details": "عرض التفاصيل",
    "doc_reports_title": "مراجعة تقارير الذكاء الاصطناعي المعلقة",
    "th_patient": "المريض",
    "th_type": "نوع الفحص",
    "th_ai_result": "نتيجة الذكاء الاصطناعي",
    "th_action": "إجراء",
    "btn_review": "مراجعة"
});

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const role = localStorage.getItem('mediai_auth_role');
    if (!role) {
        window.location.href = '../login/login.html';
        return;
    }
    
    // Redirect if patient tries to access doctor dashboard
    if (role === 'patient') {
        window.location.href = '../patient-dashboard/patient-dashboard.html';
        return;
    }

    // Personalization
    const userName = localStorage.getItem('mediai_user_name') || 'Doctor';
    const nameEl = document.getElementById('dashDoctorName');
    if (nameEl) nameEl.textContent = userName;
});

function logout() {
    localStorage.removeItem('mediai_auth_role');
    window.location.href = '../login/login.html';
}
