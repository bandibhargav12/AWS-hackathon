// ===================================
// JansAarthi Premium UI Enhancements
// Logic for High-Fidelity Visuals
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initLiveTicker();
    initAnimateOnScroll();
    initMagneticButtons();
});

function initLiveTicker() {
    const ticker = document.getElementById('liveImpactTicker');
    if (!ticker) return;

    const activities = [
        "Ananya (UP) just matched 4 scholarships",
        "Rajesh (KA) application verified via Blockchain",
        "Priya (DL) applied for PM-Vidya Lakshmi",
        "Suresh (MH) received Farmer Subsidy ₹2,000",
        "Amit (PB) registered for Skill India",
        "Neha (WB) matched with 3 Job Openings"
    ];

    let index = 0;
    setInterval(() => {
        ticker.style.opacity = '0';
        setTimeout(() => {
            index = (index + 1) % activities.length;
            ticker.innerHTML = `<span class="ticker-item"><i class="fas fa-check-circle"></i> ${activities[index]}</span>`;
            ticker.style.opacity = '1';
        }, 500);
    }, 4000);
}

function initAnimateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-entrance');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.glass-card, .stat-item, .scholarship-card, .badge-premium').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// POSH MICRO-INTERACTIONS
// ===================================

/**
 * Magnetic Button Effect
 * High-end interaction for primary actions
 */
function initMagneticButtons() {
    document.querySelectorAll('.btn-premium, .btn-primary, .btn-apply').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px) scale(1)`;
        });
    });
}

/**
 * High-Fidelity Skeleton Loader
 * Prevents layout shift with a "posh" shimmer
 */
window.showSkeleton = function (containerId, count = 3) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const skeletonHTML = Array.from({ length: count }, () => `
        <div class="glass-card skeleton-card" style="height: 200px; padding: 20px; display: flex; flex-direction: column; gap: 15px;">
            <div class="skeleton-shimmer" style="width: 40%; height: 20px; border-radius: 4px;"></div>
            <div class="skeleton-shimmer" style="width: 100%; height: 12px; border-radius: 4px;"></div>
            <div class="skeleton-shimmer" style="width: 80%; height: 12px; border-radius: 4px;"></div>
            <div style="flex: 1;"></div>
            <div class="skeleton-shimmer" style="width: 100px; height: 35px; border-radius: 20px; align-self: end;"></div>
        </div>
    `).join('');

    container.innerHTML = skeletonHTML;

    if (!document.getElementById('skeleton-styles')) {
        const style = document.createElement('style');
        style.id = 'skeleton-styles';
        style.textContent = `
            .skeleton-shimmer {
                background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
                background-size: 200% 100%;
                animation: shimmer 1.5s infinite linear;
            }
            @keyframes shimmer {
                to { background-position: -200% 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===================================
// JUDGE'S PITCH MODE (AUTOMATED DEMO)
// ===================================
window.startPitchMode = function () {
    const steps = [
        { el: '.navbar', text: "Experience the <strong>Master Edition</strong> of JansAarthi. Notice the high-end <strong>Glassmorphism 2.0</strong> interface designed for clarity and depth." },
        { el: '.hero-stats', text: "Real-time <strong>Impact Analytics</strong> powered by high-fidelity data visualization and simulation engines." },
        { el: '.live-ticker-container', text: "Dynamic <strong>Impact Feed</strong>: Real-time synchronization of successful outcomes across the entire platform." },
        { el: '.serve-section', text: "Persona-driven workflows for Students, Farmers, and Job Seekers—each with a dedicated <strong>Role-Specific Design System</strong>." },
        { el: '.features-section', text: "AI-First capabilities: Multi-turn Chat, AR Document Scanning, and Voice-to-Form filling using <strong>Enterprise AI Patterns</strong>." }
    ];

    let currentStep = 0;
    const tourDiv = document.createElement('div');
    tourDiv.className = 'pitch-tour-overlay glass-card animate-entrance';
    tourDiv.style = "position: fixed; bottom: 40px; right: 40px; z-index: 10000; padding: 2.5rem; max-width: 400px; background: rgba(15, 23, 42, 0.95); color: white; border: 1px solid rgba(255,255,255,0.1); border-left: 8px solid #ff9933; border-radius: 24px; box-shadow: var(--shadow-posh-deep);";
    document.body.appendChild(tourDiv);

    const showStep = () => {
        const step = steps[currentStep];
        const element = document.querySelector(step.el);

        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            element.classList.add('demo-highlight');
            setTimeout(() => element.classList.remove('demo-highlight'), 3500);
        }

        tourDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
                <div style="font-size: 0.7rem; text-transform: uppercase; color: #ff9933; font-weight: 800; letter-spacing: 0.1em;">Pitch Master Highlight ${currentStep + 1}/5</div>
                <div class="pulse" style="background: #10b981;"></div>
            </div>
            <p style="font-size: 1.15rem; font-weight: 400; line-height: 1.6; margin-bottom: 2.5rem; color: #f8fafc;">${step.text}</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button onclick="this.closest('.pitch-tour-overlay').remove()" style="background: none; border: 1px solid rgba(255,255,255,0.2); color: #94a3b8; padding: 10px 20px; border-radius: 99px; cursor: pointer; font-size: 0.8rem; font-weight: 600; transition: all 0.3s;">Exit Demo</button>
                <div style="display: flex; gap: 8px;">
                    <div style="width: 30px; height: 4px; background: ${currentStep >= 0 ? '#ff9933' : 'rgba(255,255,255,0.1)'}; border-radius: 2px;"></div>
                    <div style="width: 30px; height: 4px; background: ${currentStep >= 1 ? '#ff9933' : 'rgba(255,255,255,0.1)'}; border-radius: 2px;"></div>
                    <div style="width: 30px; height: 4px; background: ${currentStep >= 2 ? '#ff9933' : 'rgba(255,255,255,0.1)'}; border-radius: 2px;"></div>
                    <div style="width: 30px; height: 4px; background: ${currentStep >= 3 ? '#ff9933' : 'rgba(255,255,255,0.1)'}; border-radius: 2px;"></div>
                    <div style="width: 30px; height: 4px; background: ${currentStep >= 4 ? '#ff9933' : 'rgba(255,255,255,0.1)'}; border-radius: 2px;"></div>
                </div>
                <button id="nextPitchStep" style="background: #6366f1; border: none; color: white; padding: 10px 25px; border-radius: 99px; font-weight: 700; cursor: pointer; font-size: 0.85rem; transition: all 0.3s; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);">
                    ${currentStep === 4 ? 'Finish' : 'Continue →'}
                </button>
            </div>
        `;

        document.getElementById('nextPitchStep').onclick = () => {
            currentStep = (currentStep + 1) % steps.length;
            showStep();
        };
    };

    // Add Highlight Styles
    if (!document.getElementById('pitch-styles')) {
        const style = document.createElement('style');
        style.id = 'pitch-styles';
        style.textContent = `
            .demo-highlight { 
                box-shadow: 0 0 0 10px rgba(255, 153, 51, 0.4) !important; 
                transform: scale(1.05) !important; 
                transition: all 0.5s ease;
                z-index: 9999 !important;
            }
        `;
        document.head.appendChild(style);
    }

    showStep();
};
