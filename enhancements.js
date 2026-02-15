// Dark Mode Manager & Enhanced Features

class DarkModeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        document.documentElement.setAttribute('data-theme', this.theme);
        this.setupToggle();
        this.setupSystemPreference();
    }

    toggle() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        
        // Dispatch event for other components
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: this.theme } }));
    }

    setTheme(theme) {
        if (['light', 'dark'].includes(theme)) {
            this.theme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        }
    }

    getTheme() {
        return this.theme;
    }

    setupToggle() {
        const toggleBtn = document.getElementById('darkModeToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
            this.updateToggleIcon();
        }
    }

    updateToggleIcon() {
        const toggleBtn = document.getElementById('darkModeToggle');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = this.theme === 'dark' 
                    ? 'fas fa-sun' 
                    : 'fas fa-moon';
            }
        }
    }

    setupSystemPreference() {
        if (window.matchMedia) {
            const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
            darkModeQuery.addListener((e) => {
                if (localStorage.getItem('theme') === null) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.metrics = {};
    }

    startMeasure(label) {
        this.metrics[label] = {
            start: performance.now(),
            marked: false
        };
    }

    endMeasure(label) {
        if (this.metrics[label]) {
            const duration = performance.now() - this.metrics[label].start;
            this.metrics[label].duration = duration;
            
            if (duration > 1000) {
                console.warn(`⚠️ ${label} took ${duration.toFixed(2)}ms`);
            }
            
            return duration;
        }
    }

    logMetrics() {
        console.log('📊 Performance Metrics:');
        Object.entries(this.metrics).forEach(([label, data]) => {
            if (data.duration) {
                console.log(`  ${label}: ${data.duration.toFixed(2)}ms`);
            }
        });
    }

    getMetrics() {
        return this.metrics;
    }
}

// Notification System
class NotificationManager {
    constructor() {
        this.container = this.createContainer();
        this.notifications = [];
    }

    createContainer() {
        let container = document.getElementById('notificationContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notificationContainer';
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
        return container;
    }

    show(message, type = 'info', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const iconMap = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${iconMap[type]}"></i>
                <span>${message}</span>
                <button class="notification-close" aria-label="Close notification">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.close(notification);
        });

        this.container.appendChild(notification);
        this.notifications.push(notification);

        if (duration > 0) {
            setTimeout(() => this.close(notification), duration);
        }

        return notification;
    }

    close(notification) {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            notification.remove();
            this.notifications = this.notifications.filter(n => n !== notification);
        }, 300);
    }

    success(message, duration = 3000) {
        return this.show(message, 'success', duration);
    }

    error(message, duration = 5000) {
        return this.show(message, 'error', duration);
    }

    warning(message, duration = 4000) {
        return this.show(message, 'warning', duration);
    }

    info(message, duration = 3000) {
        return this.show(message, 'info', duration);
    }
}

// Scroll-to-Top Button Manager
class ScrollManager {
    constructor() {
        this.button = this.createButton();
        this.init();
    }

    createButton() {
        const btn = document.createElement('button');
        btn.id = 'scrollToTopBtn';
        btn.className = 'scroll-to-top';
        btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        btn.style.display = 'none';
        document.body.appendChild(btn);
        return btn;
    }

    init() {
        window.addEventListener('scroll', () => this.toggleButton());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    toggleButton() {
        if (window.pageYOffset > 300) {
            this.button.style.display = 'flex';
        } else {
            this.button.style.display = 'none';
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Lazy Load Images
class LazyLoadManager {
    constructor() {
        this.observer = this.createObserver();
    }

    createObserver() {
        return new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('lazy-loaded');
                    this.observer.unobserve(img);
                }
            });
        });
    }

    observe(element) {
        const images = element.querySelectorAll('img[data-src]');
        images.forEach(img => this.observer.observe(img));
    }
}

// Modal Manager
class ModalManager {
    static open(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Prevent scroll on body
            document.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.close(modalId);
                }
            });
        }
    }

    static close(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    static closeAll() {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    }
}

// Form Enhancement
class FormEnhancer {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.addValidation();
        this.addErrorDisplay();
        this.addLoadingState();
    }

    addValidation() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    validateField(field) {
        // Add validation logic here
        if (field.required && !field.value.trim()) {
            this.showError(field, 'This field is required');
            return false;
        }

        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showError(field, 'Please enter a valid email');
                return false;
            }
        }

        if (field.type === 'password' && field.value) {
            if (field.value.length < 8) {
                this.showError(field, 'Password must be at least 8 characters');
                return false;
            }
        }

        return true;
    }

    showError(field, message) {
        field.classList.add('error');
        let errorEl = field.nextElementSibling;
        if (!errorEl || !errorEl.classList.contains('form-error')) {
            errorEl = document.createElement('span');
            errorEl.className = 'form-error';
            field.parentNode.insertBefore(errorEl, field.nextSibling);
        }
        errorEl.textContent = message;
    }

    clearError(field) {
        field.classList.remove('error');
        const errorEl = field.nextElementSibling;
        if (errorEl && errorEl.classList.contains('form-error')) {
            errorEl.textContent = '';
        }
    }

    addLoadingState() {
        this.form.addEventListener('submit', (e) => {
            const submitBtn = this.form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner"></span> Loading...';
            }
        });
    }

    isValid() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        let isValid = true;
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        return isValid;
    }
}

// Analytics Enhanced
class AnalyticsEnhanced {
    static trackPageView(pageName) {
        if (window.gtag) {
            gtag('pageview', {
                page_path: pageName,
                page_title: document.title
            });
        }
    }

    static trackEvent(eventName, eventData = {}) {
        if (window.gtag) {
            gtag('event', eventName, eventData);
        }
    }

    static trackException(description, isFatal = false) {
        if (window.gtag) {
            gtag('event', 'exception', {
                description: description,
                fatal: isFatal
            });
        }
    }
}

// Initialize all managers on page load
document.addEventListener('DOMContentLoaded', () => {
    // Dark mode
    window.darkMode = new DarkModeManager();

    // Performance monitoring
    window.performanceMonitor = new PerformanceMonitor();

    // Notifications
    window.notify = new NotificationManager();

    // Scroll to top
    window.scrollManager = new ScrollManager();

    // Lazy loading
    window.lazyLoad = new LazyLoadManager();
    window.lazyLoad.observe(document.body);

    // Form enhancement
    document.querySelectorAll('form').forEach(form => {
        new FormEnhancer(`#${form.id}`);
    });

    // Add CSS for new components
    const style = document.createElement('style');
    style.textContent = `
        /* Notification Styles */
        .notification-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
        }

        .notification {
            background: white;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            animation: slideInRight 0.3s ease-out;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .notification-success {
            border-left: 4px solid #22c55e;
            background: rgba(34, 197, 94, 0.05);
        }

        .notification-error {
            border-left: 4px solid #ef4444;
            background: rgba(239, 68, 68, 0.05);
        }

        .notification-warning {
            border-left: 4px solid #f59e0b;
            background: rgba(245, 158, 11, 0.05);
        }

        .notification-info {
            border-left: 4px solid #0ea5e9;
            background: rgba(14, 165, 233, 0.05);
        }

        .notification-close {
            margin-left: auto;
            background: none;
            border: none;
            cursor: pointer;
            color: #9ca3af;
            padding: 0;
            display: flex;
            align-items: center;
        }

        /* Scroll to Top Button */
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #FF9933 0%, #E68A2E 100%);
            color: white;
            border: none;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 999;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }

        .scroll-to-top:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        /* Lazy Load Image */
        img[data-src] {
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        img.lazy-loaded {
            opacity: 1;
        }

        /* Loading Spinner */
        .spinner {
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            animation: spin 0.8s linear infinite;
            display: inline-block;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    console.log('✅ All enhancement managers initialized');
});

// Export for module usage
export { 
    DarkModeManager, 
    PerformanceMonitor, 
    NotificationManager,
    ScrollManager,
    LazyLoadManager,
    ModalManager,
    FormEnhancer,
    AnalyticsEnhanced
};
