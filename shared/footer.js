// ═══════════════════════════════════════
//  SHARED FOOTER COMPONENT
// ═══════════════════════════════════════

(function() {
    const footerHTML = `
    <footer class="footer py-5 mt-auto">
        <div class="container">
            <div class="row g-4">
                <div class="col-lg-4">
                    <div class="footer-brand mb-4 d-flex align-items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-heptagon-half" viewBox="0 0 16 16">
                          <path d="M7.779.052a.5.5 0 0 1 .442 0l6.015 2.888a.5.5 0 0 1 .26.368l1.48 6.5c.023.1-.005.203-.075.276l-4.43 4.606a.5.5 0 0 1-.36.16H4.887a.5.5 0 0 1-.36-.16L.098 10.084a.5.5 0 0 1-.075-.276l1.48-6.5a.5.5 0 0 1 .26-.368L7.779.052zM8 1.106 2.373 3.81 1.05 9.588 5.178 13.88H8V1.106z"/>
                        </svg>
                        <span class="fw-bold fs-4">MediAI</span>
                    </div>
                    <p class="text-muted small mb-4" data-lang="footer_about">
                        MediAI is an advanced healthcare platform leveraging artificial intelligence to provide instant medical insights and connect patients with top specialists.
                    </p>
                    <div class="social-links d-flex gap-3">
                        <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
                        <a href="#" class="social-icon"><i class="bi bi-twitter-x"></i></a>
                        <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
                        <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
                    </div>
                </div>
                
                <div class="col-6 col-lg-2">
                    <h6 class="fw-bold mb-4" data-lang="footer_platform">Platform</h6>
                    <ul class="list-unstyled footer-links">
                        <li><a href="../home/home.html" data-lang="nav_home">Home</a></li>
                        <li><a href="../diagnosis/diagnosis.html" data-lang="nav_diagnosis">AI Diagnosis</a></li>
                        <li><a href="../doctors/doctors.html" data-lang="nav_doctors">Doctors</a></li>
                        <li><a href="../booking/booking.html" data-lang="nav_appointments">Appointments</a></li>
                    </ul>
                </div>
                
                <div class="col-6 col-lg-2">
                    <h6 class="fw-bold mb-4" data-lang="footer_resources">Resources</h6>
                    <ul class="list-unstyled footer-links">
                        <li><a href="../ai-tools/ai-tools.html" data-lang="nav_tools">AI Tools</a></li>
                        <li><a href="#" data-lang="footer_help">Help Center</a></li>
                        <li><a href="#" data-lang="footer_privacy">Privacy Policy</a></li>
                        <li><a href="#" data-lang="footer_terms">Terms of Service</a></li>
                    </ul>
                </div>
                
                <div class="col-lg-4">
                    <h6 class="fw-bold mb-4" data-lang="footer_contact">Contact Us</h6>
                    <div class="contact-item d-flex gap-3 mb-3">
                        <div class="contact-icon"><i class="bi bi-geo-alt"></i></div>
                        <p class="small text-muted mb-0">123 MedStreet, Health City, CA 90210</p>
                    </div>
                    <div class="contact-item d-flex gap-3 mb-3">
                        <div class="contact-icon"><i class="bi bi-envelope"></i></div>
                        <p class="small text-muted mb-0">support@mediai.com</p>
                    </div>
                    <div class="contact-item d-flex gap-3">
                        <div class="contact-icon"><i class="bi bi-phone"></i></div>
                        <p class="small text-muted mb-0">+1 (800) MEDI-AI</p>
                    </div>
                </div>
            </div>
            <hr class="my-5 opacity-10">
            <div class="row align-items-center">
                <div class="col-md-6 text-center text-md-start">
                    <p class="small text-muted mb-0">&copy; 2026 MediAI. All rights reserved.</p>
                </div>
                <div class="col-md-6 text-center text-md-end mt-3 mt-md-0">
                    <p class="small text-muted mb-0" data-lang="footer_disclaimer">Notice: Preliminary AI diagnosis only. Consult a doctor.</p>
                </div>
            </div>
        </div>
    </footer>
    `;

    function injectFooter() {
        const placeholder = document.getElementById('footer-placeholder');
        if (placeholder) {
            placeholder.innerHTML = footerHTML;
            
            // Re-apply translations for the injected content
            if (typeof updatePageTranslations === 'function') {
                const lang = localStorage.getItem('mediai_lang') || 'en';
                updatePageTranslations(lang);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectFooter);
    } else {
        injectFooter();
    }
})();
