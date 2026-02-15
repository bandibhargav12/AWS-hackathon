// ===================================
// JansAarthi - Impact Metrics Counter
// Animated count-up on scroll
// ====================================

class ImpactCounter {
    constructor() {
        this.counters = [];
        this.observer = null;
        this.init();
    }

    init() {
        this.setupObserver();
        this.observeCounters();
    }

    setupObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });
    }

    observeCounters() {
        document.querySelectorAll('[data-count-target]').forEach(counter => {
            this.observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.countTarget);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    }
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ImpactCounter();
    });
} else {
    new ImpactCounter();
}
