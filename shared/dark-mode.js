/**
 * MediAI Dark Mode Manager
 * Load this script ONCE per page in <head>.
 * Applies saved preference immediately (no flash).
 */
(function () {
    if (localStorage.getItem('mediAI_darkMode') === 'true') {
        document.documentElement.classList.add('dark-mode-early');
        document.addEventListener('DOMContentLoaded', function () {
            document.body.classList.add('dark-mode');
            _setDarkModeIcon(true);
        });
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            _setDarkModeIcon(false);
        });
    }
})();

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('mediAI_darkMode', isDark);
    _setDarkModeIcon(isDark);
}

function _setDarkModeIcon(isDark) {
    // Update all dark mode buttons on the page
    document.querySelectorAll('.dark-mode-btn, #darkModeBtn').forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
            icon.style.fontSize = '0.95rem';
        } else {
            btn.innerHTML = isDark
                ? `<i class="bi bi-sun-fill" style="font-size:0.95rem;"></i>`
                : `<i class="bi bi-moon-fill" style="font-size:0.95rem;"></i>`;
        }
        btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
}
