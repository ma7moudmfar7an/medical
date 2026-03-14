// ═══════════════════════════════════════
//  DOCTORS PAGE — Translations & Logic
// ═══════════════════════════════════════

// Extend global translations
translations.en = Object.assign(translations.en, {
    "doc_badge": "Medical Network",
    "doc_title": "Find a Specialist",
    "doc_subtitle": "Connect with verified medical professionals across various specialties and book your consultation instantly.",
    "ph_search_doc": "Search by doctor name or specialty...",
    "spec_all": "All Specialties",
    "spec_cardio": "Cardiologist",
    "spec_ortho": "Orthopedist",
    "spec_derm": "Dermatologist",
    "spec_endo": "Endocrinologist",
    "spec_neuro": "Neurologist",
    "docs_found": "specialists found",
    "sort_by": "Sort by:",
    "top_rated": "Top Rated",
    "most_exp": "Experience",
    "loading_docs": "Finding best specialists for you...",
    "no_docs_title": "No Doctors Found",
    "no_docs_sub": "Try adjusting your search filters or specialty.",
    "btn_book": "Book Appointment",
    "btn_chat": "Chat Now",
    "lbl_exp": "years experience",
    "available_today": "Available Today",
    "available_tomorrow": "Available Tomorrow",
    "verified": "Verified Specialist",
    "hosp_general": "MediAI General Hospital",
    "hosp_specialty": "Specialized Medical Center"
});

translations.ar = Object.assign(translations.ar, {
    "doc_badge": "الشبكة الطبية",
    "doc_title": "ابحث عن متخصص",
    "doc_subtitle": "تواصل مع ممارسين طبيين معتمدين عبر مختلف التخصصات واحجز استشارتك فوراً.",
    "ph_search_doc": "ابحث باسم الطبيب أو التخصص...",
    "spec_all": "جميع التخصصات",
    "spec_cardio": "طبيب قلب",
    "spec_ortho": "طبيب عظام",
    "spec_derm": "طبيب جلدية",
    "spec_endo": "طبيب غدد صماء",
    "spec_neuro": "طبيب أعصاب",
    "docs_found": "متخصص تم العثور عليهم",
    "sort_by": "ترتيب حسب:",
    "top_rated": "الأعلى تقييماً",
    "most_exp": "الخبرة",
    "loading_docs": "جارٍ البحث عن أفضل المتخصصين...",
    "no_docs_title": "لم يتم العثور على أطباء",
    "no_docs_sub": "حاول تغيير كلمات البحث أو التخصص.",
    "btn_book": "حجز موعد",
    "btn_chat": "تحدث الآن",
    "lbl_exp": "سنوات خبرة",
    "available_today": "متاح اليوم",
    "available_tomorrow": "متاح غداً",
    "verified": "متخصص معتمد",
    "hosp_general": "مستشفى ميدي آي العام",
    "hosp_specialty": "المركز الطبي التخصصي"
});

// ═══════════════════════
//  Specialist Data
// ═══════════════════════

const mockDoctors = [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiologist", rating: 4.9, exp: 12, hospital: "hosp_general", color: "#FF6B6B", available: "today", verified: true },
    { id: 2, name: "Dr. Ahmed Ali", specialty: "Orthopedist", rating: 4.8, exp: 15, hospital: "hosp_specialty", color: "#4D96FF", available: "tomorrow", verified: true },
    { id: 3, name: "Dr. Emily Chen", specialty: "Dermatologist", rating: 4.7, exp: 8, hospital: "hosp_general", color: "#6BCB77", available: "today", verified: true },
    { id: 4, name: "Dr. Michael Smith", specialty: "Endocrinologist", rating: 4.6, exp: 20, hospital: "hosp_specialty", color: "#FFD93D", available: "today", verified: false },
    { id: 5, name: "Dr. Fatima Hassan", specialty: "Cardiologist", rating: 5.0, exp: 10, hospital: "hosp_general", color: "#9575CD", available: "tomorrow", verified: true },
    { id: 6, name: "Dr. James Wilson", specialty: "Neurologist", rating: 4.5, exp: 5, hospital: "hosp_specialty", color: "#4FC3F7", available: "today", verified: true },
    { id: 7, name: "Dr. Robert Garcia", specialty: "Orthopedist", rating: 4.7, exp: 18, hospital: "hosp_general", color: "#FF8A65", available: "today", verified: true }
];

// ═══════════════════════
//  Rendering Logic
// ═══════════════════════

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').slice(1, 3);
}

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

async function loadDoctors() {
    const grid = document.getElementById('doctorsGrid');
    const loading = document.getElementById('loadingDoctors');
    const noResults = document.getElementById('noResults');
    const countEl = document.getElementById('resultsCount');
    
    const searchTerm = document.getElementById('docSearch').value.toLowerCase();
    const filter = document.getElementById('specFilter').value;
    const lang = localStorage.getItem('mediai_lang') || 'en';

    grid.innerHTML = '';
    loading.classList.remove('d-none');
    noResults.classList.add('d-none');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    let filtered = mockDoctors.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm) || doc.specialty.toLowerCase().includes(searchTerm);
        const matchesFilter = filter === 'all' || doc.specialty === filter;
        return matchesSearch && matchesFilter;
    });

    loading.classList.add('d-none');
    countEl.textContent = filtered.length;

    if (filtered.length === 0) {
        noResults.classList.remove('d-none');
        return;
    }

    filtered.forEach(doc => {
        const initials = getInitials(doc.name);
        const specKey = 'spec_' + doc.specialty.substring(0, 5).toLowerCase();
        const translatedSpec = translations[lang][specKey] || doc.specialty;
        const availKey = 'available_' + doc.available;
        const hospName = translations[lang][doc.hospital] || doc.hospital;

        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4 reveal-up';
        card.innerHTML = `
            <div class="card h-100 doctor-card border-0 shadow-sm bg-white p-3">
                <div class="card-body text-center">
                    <div class="doctor-avatar-box mb-3 ${doc.verified ? 'verified' : ''}" style="background-color: ${doc.color}">
                        ${initials}
                    </div>
                    
                    <span class="availability-badge bg-soft-${doc.available === 'today' ? 'success text-success' : 'warning text-warning'} mb-3">
                        ${translations[lang][availKey]}
                    </span>
                    
                    <h5 class="fw-bold mb-1">${doc.name}</h5>
                    <p class="text-primary fw-semibold small mb-3">${translatedSpec}</p>
                    
                    <div class="rating-stars mb-4">
                        ${renderStars(doc.rating)}
                        <span class="text-muted small ms-1">(${doc.rating})</span>
                    </div>

                    <div class="doctor-meta mb-4">
                        <div class="doctor-meta-item">
                            <i class="bi bi-briefcase"></i>
                            <span>${doc.exp} ${translations[lang].lbl_exp}</span>
                        </div>
                        <div class="doctor-meta-item">
                            <i class="bi bi-geo-alt"></i>
                            <span class="text-truncate">${hospName}</span>
                        </div>
                    </div>

                    <div class="d-grid gap-2">
                        <a href="../booking/booking.html?doc=${doc.id}" class="btn btn-primary rounded-pill py-2 fw-bold small">${translations[lang].btn_book}</a>
                        <a href="../chat/chat.html?doc=${doc.id}" class="btn btn-outline-light text-dark border-0 bg-light rounded-pill py-2 fw-bold small">${translations[lang].btn_chat}</a>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    initReveals();
}

// ═══════════════════════
//  Event Listeners
// ═══════════════════════

document.getElementById('docSearch').addEventListener('input', () => {
    // Debounce search
    clearTimeout(window.searchTimer);
    window.searchTimer = setTimeout(loadDoctors, 300);
});

document.getElementById('specFilter').addEventListener('change', loadDoctors);
document.getElementById('filterBtn').addEventListener('click', loadDoctors);

// Auth Guard Check
document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('mediai_auth_role');
    if (!role) {
        window.location.href = '../login/login.html?redirect=../doctors/doctors.html';
    }
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadDoctors();
    initReveals();
});
