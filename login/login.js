// ═══════════════════════════════════════
//  LOGIN PAGE — Translations & Logic
// ═══════════════════════════════════════

// Extend global translations
translations.en = Object.assign(translations.en, {
    "login_title": "Welcome Back",
    "login_subtitle_form": "Enter your credentials to access your secure health portal",
    "select_role": "Access Level",
    "role_patient": "Patient",
    "role_doctor": "Doctor",
    "email_label": "Email Address",
    "password_label": "Password",
    "forgot_pass": "Forgot password?",
    "login_btn": "Sign In",
    "no_account": "Don't have an account?",
    "register_link": "Create Account",
    "back_home": "Back to Homepage",
    "login_visual_title": "Advanced Medical Intelligence",
    "login_visual_subtitle": "Empowering healthcare with state-of-the-art AI diagnostics and seamless patient-doctor connectivity.",
    "login_error": "Login failed. Please check your credentials and try again.",
    "btn_switch_lang": "العربية",
    "lang_text": "العربية"
});

translations.ar = Object.assign(translations.ar, {
    "login_title": "مرحباً بعودتك",
    "login_subtitle_form": "أدخل بياناتك للوصول إلى بوابتك الصحية الآمنة",
    "select_role": "مستوى الدخول",
    "role_patient": "مريض",
    "role_doctor": "طبيب",
    "email_label": "البريد الإلكتروني",
    "password_label": "كلمة المرور",
    "forgot_pass": "نسيت كلمة المرور؟",
    "login_btn": "تسجيل الدخول",
    "no_account": "ليس لديك حساب؟",
    "register_link": "إنشاء حساب",
    "back_home": "العودة للرئيسية",
    "login_visual_title": "ذكاء طبي متقدم",
    "login_visual_subtitle": "تمكين الرعاية الصحية من خلال تشخيصات الذكاء الاصطناعي الأحدث والتواصل السلس بين المريض والطبيب.",
    "login_error": "فشل تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.",
    "btn_switch_lang": "English",
    "lang_text": "English"
});

// ═══════════════════════
//  Interactive Elements
// ═══════════════════════

// Password Toggle
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    const icon = this.querySelector('i');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
});

// Scroll Reveal for Login
function initLoginReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// Manual Language Toggle (since login doesn't use the shared navbar yet)
function toggleLanguageManual() {
    const currentLang = localStorage.getItem('mediai_lang') || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    toggleLanguage(newLang);
    updateLangBtnText(newLang);
}

function updateLangBtnText(lang) {
    const btnText = document.getElementById('langText');
    if (btnText) {
        btnText.textContent = lang === 'en' ? 'العربية' : 'English';
    }
}

// ═══════════════════════
//  Auth Logic
// ═══════════════════════

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const form = e.target;
    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.querySelector('input[name="role"]:checked').value;
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner-border');

    // UI Loading State
    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    spinner.classList.remove('d-none');

    try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        // Use AuthStore to login
        const result = AuthStore.login(email, password, role);
        const lang = localStorage.getItem('mediai_lang') || 'en';

        if (result.success) {
            localStorage.setItem('mediai_auth_role', role);
            localStorage.setItem('mediai_user_email', email);
            localStorage.setItem('mediai_user_name', result.user.name);

            // Redirect based on role
            if (role === 'doctor') {
                window.location.href = '../doctor-dashboard/doctor-dashboard.html';
            } else {
                window.location.href = '../patient-dashboard/patient-dashboard.html';
            }
        } else {
            alert(lang === 'ar' ? result.message_ar : result.message_en);
        }
        
    } catch (error) {
        console.error('Login error:', error);
        alert(translations[localStorage.getItem('mediai_lang') || 'en'].login_error);
    } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('d-none');
        spinner.classList.add('d-none');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initLoginReveal();
    updateLangBtnText(localStorage.getItem('mediai_lang') || 'en');
});
