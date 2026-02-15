// ===================================
// JansAarthi - Dark Mode Toggle
// Smooth theme switching
// ====================================

class DarkModeToggle {
    constructor() {
        this.isDark = localStorage.getItem('darkMode') === 'true';
        this.init();
    }

    init() {
        this.createToggleButton();
        this.applyTheme();
        this.injectBiometricStyles();
    }

    async simulateBiometric() {
        return new Promise(resolve => {
            const overlay = document.createElement('div');
            overlay.style = "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(15, 23, 42, 0.95); z-index: 20000; display: flex; flex-direction: column; align-items: center; justify-content: center; backdrop-filter: blur(10px); color: white;";
            overlay.innerHTML = `
                <div class="bio-scanner">
                    <div class="bio-circle"></div>
                    <div class="bio-line"></div>
                    <i class="fas fa-user-shield" style="font-size: 3rem; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #6366f1;"></i>
                </div>
                <h2 style="margin-top: 2rem; font-weight: 800; letter-spacing: -0.02em;">Biometric Identity Vault</h2>
                <p style="color: #94a3b8;">Verifying secure session via FaceID...</p>
            `;
            document.body.appendChild(overlay);

            setTimeout(() => {
                overlay.querySelector('p').innerHTML = `<i class="fas fa-check-circle" style="color: #10b981;"></i> Identity Anchored Successfully`;
                setTimeout(() => {
                    overlay.remove();
                    resolve(true);
                }, 800);
            }, 2500);
        });
    }

    injectBiometricStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .bio-scanner { width: 200px; height: 200px; border: 2px solid rgba(99, 102, 241, 0.3); border-radius: 50%; position: relative; overflow: hidden; }
            .bio-circle { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 4px solid #6366f1; border-radius: 50%; border-top-color: transparent; animation: spin 2s linear infinite; }
            .bio-line { position: absolute; width: 100%; height: 2px; background: #6366f1; box-shadow: 0 0 15px #6366f1; top: 0; animation: scanMove 2s infinite ease-in-out; }
            @keyframes scanMove { 0%, 100% { top: 0; } 50% { top: 100%; } }
            @keyframes spin { to { transform: rotate(360deg); } }
        `;
        document.head.appendChild(style);
    }

    createToggleButton() {
        const toggle = document.createElement('button');
        toggle.className = 'dark-mode-toggle';
        toggle.innerHTML = `<i class="fas fa-${this.isDark ? 'sun' : 'moon'}"></i>`;
        toggle.title = this.isDark ? 'Light Mode' : 'Dark Mode';
        toggle.addEventListener('click', () => this.toggle());
        document.body.appendChild(toggle);
        this.toggleButton = toggle;
    }

    applyTheme() {
        if (this.isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }

    toggle() {
        this.isDark = !this.isDark;
        localStorage.setItem('darkMode', this.isDark);
        this.applyTheme();
        this.toggleButton.innerHTML = `<i class="fas fa-${this.isDark ? 'sun' : 'moon'}"></i>`;
        this.toggleButton.title = this.isDark ? 'Light Mode' : 'Dark Mode';
    }
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.darkModeToggle = new DarkModeToggle();
    });
} else {
    window.darkModeToggle = new DarkModeToggle();
}
