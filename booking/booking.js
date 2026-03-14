// ═══════════════════════════════════════
//  BOOKING PAGE — Translations & Logic
// ═══════════════════════════════════════

// Extend global translations
translations.en = Object.assign(translations.en, {
    "book_badge": "Appointment Booking",
    "book_title": "Schedule a Consultation",
    "book_subtitle": "Follow our simple multi-step process to book your visit with our top-rated specialists.",
    "step_select": "Select",
    "step_details": "Details",
    "step_confirm": "Confirm",
    "book_sec_appointment": "Choose Specialist & Schedule",
    "lbl_select_doctor": "SELECT SPECIALIST",
    "ph_select_doctor": "Choose a specialist...",
    "lbl_date": "SELECT DATE",
    "lbl_time": "AVAILABLE SLOTS",
    "btn_continue": "Continue",
    "book_sec_patient": "Personal Information",
    "lbl_patient_name": "PATIENT FULL NAME",
    "lbl_patient_phone": "CONTACT PHONE",
    "lbl_notes": "REASON FOR VISIT / MEDICAL NOTES",
    "btn_back": "Back",
    "btn_confirm_booking": "Finalize Booking",
    "modal_success_title": "Appointment Confirmed!",
    "modal_success_desc": "Your appointment has been successfully scheduled. You can view your upcoming appointments in your dashboard.",
    "btn_go_dashboard": "View Dashboard",
    "back_home": "Return to Homepage",
    "error_step1": "Please select a doctor, date, and time slot.",
    "error_step2": "Please provide your name and phone number."
});

translations.ar = Object.assign(translations.ar, {
    "book_badge": "حجز المواعيد",
    "book_title": "تحديد موعد استشارة",
    "book_subtitle": "اتبع خطواتنا البسيطة لحجز زيارتك مع أفضل المتخصصين لدينا.",
    "step_select": "اختر",
    "step_details": "البيانات",
    "step_confirm": "تأكيد",
    "book_sec_appointment": "اختر المتخصص والجدول الزمني",
    "lbl_select_doctor": "اختر المتخصص",
    "ph_select_doctor": "اختر متخصصاً...",
    "lbl_date": "اختر التاريخ",
    "lbl_time": "المواعيد المتاحة",
    "btn_continue": "استمرار",
    "book_sec_patient": "المعلومات الشخصية",
    "lbl_patient_name": "اسم المريض الكامل",
    "lbl_patient_phone": "رقم هاتف التواصل",
    "lbl_notes": "سبب الزيارة / ملاحظات طبية",
    "btn_back": "رجوع",
    "btn_confirm_booking": "تأكيد الحجز النهائي",
    "modal_success_title": "تم تأكيد الموعد!",
    "modal_success_desc": "تم تحديد موعدك بنجاح. يمكنك عرض مواعيدك القادمة في لوحة التحكم الخاصة بك.",
    "btn_go_dashboard": "عرض لوحة التحكم",
    "back_home": "العودة للرئيسية",
    "error_step1": "يرجى اختيار الطبيب والتاريخ والوقت.",
    "error_step2": "يرجى تقديم اسمك ورقم هاتفك."
});

// ═══════════════════════
//  Data & State
// ═══════════════════════

const mockDoctors = [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiologist", color: "#FF6B6B" },
    { id: 2, name: "Dr. Ahmed Ali", specialty: "Orthopedist", color: "#4D96FF" },
    { id: 3, name: "Dr. Emily Chen", specialty: "Dermatologist", color: "#6BCB77" },
    { id: 4, name: "Dr. Michael Smith", specialty: "Endocrinologist", color: "#FFD93D" },
    { id: 5, name: "Dr. Fatima Hassan", specialty: "Cardiologist", color: "#9575CD" },
    { id: 6, name: "Dr. James Wilson", specialty: "Neurologist", color: "#4FC3F7" }
];

let currentStep = 1;

// ═══════════════════════
//  Navigation Logic
// ═══════════════════════

window.nextStep = function(step) {
    const lang = localStorage.getItem('mediai_lang') || 'en';
    
    // Validation
    if (step === 2) {
        const time = document.querySelector('input[name="time"]:checked');
        if (!doc || !date || !time) return alert(translations[lang].error_step1);

        // Auth Check on Action (Before entering personal details)
        const role = localStorage.getItem('mediai_auth_role');
        if (!role) {
            window.location.href = `../login/login.html?redirect=../booking/booking.html?doc=${doc}`;
            return;
        }
    }
    
    if (step === 3) {
        const name = document.getElementById('patientName').value;
        const phone = document.getElementById('patientPhone').value;
        if (!name || !phone) return alert(translations[lang].error_step2);
        populateSummary();
    }

    currentStep = step;
    updateUI();
};

window.prevStep = function(step) {
    currentStep = step;
    updateUI();
};

function updateUI() {
    // Hide all steps
    document.querySelectorAll('.booking-step-content').forEach(el => el.classList.add('d-none'));
    // Show current
    document.getElementById(`step-${currentStep}`).classList.remove('d-none');
    
    // Update Stepper
    document.querySelectorAll('.step').forEach((el, idx) => {
        el.classList.remove('active', 'completed');
        if (idx + 1 < currentStep) el.classList.add('completed');
        if (idx + 1 === currentStep) el.classList.add('active');
    });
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

function populateSummary() {
    const docId = document.getElementById('doctorSelect').value;
    const doc = mockDoctors.find(d => d.id == docId);
    
    document.getElementById('sum-doctor').textContent = doc.name;
    document.getElementById('sum-specialty').textContent = doc.specialty;
    document.getElementById('sum-date').textContent = document.getElementById('appointmentDate').value;
    document.getElementById('sum-time').textContent = document.querySelector('input[name="time"]:checked').value;
    document.getElementById('sum-name').textContent = document.getElementById('patientName').value;
    document.getElementById('sum-phone').textContent = document.getElementById('patientPhone').value;
}

// ═══════════════════════
//  Event Handlers
// ═══════════════════════

document.getElementById('doctorSelect').addEventListener('change', function() {
    const doc = mockDoctors.find(d => d.id == this.value);
    const infoBox = document.getElementById('selectedDocInfo');
    const avatar = document.getElementById('docMiniAvatar');
    const name = document.getElementById('docMiniName');
    const spec = document.getElementById('docMiniSpec');
    
    if (doc) {
        infoBox.classList.remove('d-none');
        avatar.style.backgroundColor = doc.color;
        avatar.textContent = doc.name.split(' ').map(n => n[0]).join('').slice(1,3);
        name.textContent = doc.name;
        spec.textContent = doc.specialty;
    }
});

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('confirmBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner-border');

    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    spinner.classList.remove('d-none');

    try {
        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Save to fake local history
        const appointments = JSON.parse(localStorage.getItem('mediai_appointments') || '[]');
        const docId = document.getElementById('doctorSelect').value;
        const doc = mockDoctors.find(d => d.id == docId);
        
        appointments.push({
            id: Date.now(),
            doctorName: doc.name,
            specialty: doc.specialty,
            date: document.getElementById('appointmentDate').value,
            time: document.querySelector('input[name="time"]:checked').value,
            patientName: document.getElementById('patientName').value,
            status: 'Upcoming'
        });
        localStorage.setItem('mediai_appointments', JSON.stringify(appointments));

        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
        
    } catch (error) {
        console.error('Booking failed', error);
        alert('Booking error happened.');
    } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('d-none');
        spinner.classList.add('d-none');
    }
});

// ═══════════════════════
//  Initialization
// ═══════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // Populate Doctors
    const select = document.getElementById('doctorSelect');
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedId = urlParams.get('doc');

    mockDoctors.forEach(doc => {
        const opt = document.createElement('option');
        opt.value = doc.id;
        opt.textContent = doc.name + ' - ' + doc.specialty;
        if(doc.id == preselectedId) opt.selected = true;
        select.appendChild(opt);
    });
    
    if(preselectedId) select.dispatchEvent(new Event('change'));

    // Restrict past dates
    document.getElementById('appointmentDate').min = new Date().toISOString().split('T')[0];
    
    initReveals();
});
