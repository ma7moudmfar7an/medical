/**
 * MediAI Shared Navbar — injects into <div id="navbar-placeholder">
 * Handles: active link detection, role-based profile URL, logout
 */
(function () {
    const PAGES = [
        { key: 'home',      href: 'home/home.html',                    label_en: 'Home',               label_ar: 'الرئيسية' },
        { key: 'diagnosis', href: 'diagnosis/diagnosis.html',           label_en: 'AI Diagnosis',       label_ar: 'التشخيص الذكي' },
        { key: 'doctors',   href: 'doctors/doctors.html',               label_en: 'Doctors',            label_ar: 'الأطباء' },
        { key: 'booking',   href: 'booking/booking.html',               label_en: 'Appointments',       label_ar: 'المواعيد' },
        { key: 'chat',      href: 'chat/chat.html',                     label_en: 'Chat',               label_ar: 'المحادثة' },
        { key: 'ai-tools',  href: 'ai-tools/ai-tools.html',             label_en: 'AI Tools',           label_ar: 'الأدوات' },
    ];

    function getRelativePath(targetHref) {
        const currentPath = window.location.pathname.replace(/\\/g, '/');
        // Determine depth from medical-ai folder
        const parts = currentPath.split('/');
        const medIdx = parts.findIndex(p => p === 'medical-ai');
        if (medIdx === -1) return '../' + targetHref;
        const depth = parts.length - medIdx - 2; // -2 for medical-ai and the file
        const prefix = depth <= 0 ? './' : '../'.repeat(depth > 1 ? 1 : 1);
        return prefix + targetHref;
    }

    function getCurrentPage() {
        const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
        for (const p of PAGES) {
            if (path.includes(p.key)) return p.key;
        }
        return '';
    }

    function getDashboardHref() {
        const role = localStorage.getItem('mediai_auth_role') || 'patient';
        const base = role === 'doctor' ? 'doctor-dashboard/doctor-dashboard.html' : 'patient-dashboard/patient-dashboard.html';
        return getRelativePath(base);
    }

    function getLang() {
        return localStorage.getItem('mediai_lang') || 'en';
    }

    function buildNavbar() {
        const lang     = getLang();
        const isAr     = lang === 'ar';
        const current  = getCurrentPage();
        const dash     = getDashboardHref();
        const role     = localStorage.getItem('mediai_auth_role');
        const isGuest  = !role;

        const navLinks = PAGES.map(p => {
            const href  = getRelativePath(p.href);
            const label = isAr ? p.label_ar : p.label_en;
            const active = current === p.key ? ' active' : '';
            return `<li class="nav-item"><a class="nav-link${active}" href="${href}" data-nav-key="${p.key}">${label}</a></li>`;
        }).join('\n');

        const profileLabel = isAr ? 'ملفي' : 'Profile';
        const logoutLabel  = isAr ? 'خروج' : 'Logout';
        const loginLabel   = isAr ? 'دخول' : 'Login';
        const registerLabel = isAr ? 'إنشاء حساب' : 'Register';
        const langLabel    = isAr ? 'EN' : 'عربي';
        const homeHref     = getRelativePath('home/home.html');
        const loginHref    = getRelativePath('login/login.html');
        const registerHref = getRelativePath('register/register.html');

        let authButtons = '';
        if (isGuest) {
            authButtons = `
                <a href="${loginHref}" class="btn btn-outline-primary rounded-pill px-4" style="font-size:0.88rem;">${loginLabel}</a>
                <a href="${registerHref}" class="btn btn-primary rounded-pill px-4" style="font-size:0.88rem;">${registerLabel}</a>
            `;
        } else {
            authButtons = `
                <a href="${dash}" class="nav-link fw-semibold px-2" id="navProfileBtn">
                    <i class="bi bi-person-circle me-1"></i>${profileLabel}
                </a>
                <button class="btn btn-primary rounded-pill px-4" style="font-size:0.88rem;" onclick="logout()" id="navLogoutBtn">${logoutLabel}</button>
            `;
        }

        return `
<nav class="navbar navbar-expand-lg sticky-top" id="mainNavbar">
  <div class="container">
    <a class="navbar-brand" href="${homeHref}">
      <span class="brand-icon"><i class="bi bi-heart-pulse-fill" style="font-size:1rem;"></i></span>
      MediAI
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 mt-3 mt-lg-0">
        ${navLinks}
      </ul>
      <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0 pb-3 pb-lg-0 flex-wrap">
        <button class="dark-mode-btn" onclick="toggleDarkMode()" title="Toggle Dark Mode" id="darkModeBtn">
          <i class="bi bi-moon-fill" style="font-size:0.95rem;"></i>
        </button>
        <div class="dropdown">
          <button class="lang-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <i class="bi bi-globe2"></i>
            <span id="langBtnLabel">${langLabel}</span>
          </button>
          <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
            <li><a class="dropdown-item fw-medium py-2" href="#" onclick="toggleLanguage('en'); return false;">English</a></li>
            <li><a class="dropdown-item fw-medium py-2" href="#" onclick="toggleLanguage('ar'); return false;">العربية</a></li>
          </ul>
        </div>
        ${authButtons}
      </div>
    </div>
  </div>
</nav>`;
    }

    function inject() {
        const placeholder = document.getElementById('navbar-placeholder');
        if (placeholder) {
            placeholder.innerHTML = buildNavbar();
        }
    }

    // Public helpers expected by every page
    window.logout = function () {
        localStorage.removeItem('mediai_auth_role');
        localStorage.removeItem('mediai_user');
        const loginPath = getRelativePath('login/login.html');
        window.location.href = loginPath;
    };

    // Re-render navbar labels when language changes
    document.addEventListener('languageChanged', function () {
        inject();
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', inject);
    } else {
        inject();
    }
})();
