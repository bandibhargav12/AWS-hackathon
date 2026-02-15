// ===== APP INITIALIZATION & INTEGRATION =====
// This file initializes all advanced features and makes them work together

class AppInitializer {
    constructor() {
        this.initialized = false;
        this.features = {};
    }

    async init() {
        try {
            console.log('🚀 Initializing JansAarthi Application...');

            // 1. Initialize Dark Mode
            this.initDarkMode();

            // 2. Initialize Notifications
            this.initNotifications();

            // 3. Initialize Performance Monitor
            this.initPerformanceMonitor();

            // 4. Initialize Advanced Features
            await this.initAdvancedFeatures();

            // 5. Initialize UI Enhancements
            this.initUIEnhancements();

            // 6. Setup Event Listeners
            this.setupEventListeners();

            this.initialized = true;
            console.log('✅ Application initialized successfully');
            
            return true;
        } catch (error) {
            console.error('❌ Initialization error:', error);
            return false;
        }
    }

    initDarkMode() {
        // Check if DarkModeManager is available
        if (window.DarkModeManager) {
            window.darkMode = new window.DarkModeManager();
            console.log('✅ Dark mode initialized');
        } else {
            console.warn('⚠️ DarkModeManager not available');
        }
    }

    initNotifications() {
        // Check if NotificationManager is available
        if (window.NotificationManager) {
            window.notify = new window.NotificationManager();
            console.log('✅ Notifications initialized');
        } else {
            console.warn('⚠️ NotificationManager not available');
        }
    }

    initPerformanceMonitor() {
        // Check if PerformanceMonitor is available
        if (window.PerformanceMonitor) {
            window.performanceMonitor = new window.PerformanceMonitor();
            console.log('✅ Performance monitor initialized');
        } else {
            console.warn('⚠️ PerformanceMonitor not available');
        }
    }

    async initAdvancedFeatures() {
        try {
            // Initialize recommendation engine
            if (window.AIRecommendationEngine) {
                this.features.recommendations = new window.AIRecommendationEngine();
                console.log('✅ AI Recommendations initialized');
            }

            // Initialize analytics tracker
            if (window.AnalyticsTracker) {
                this.features.analytics = new window.AnalyticsTracker();
                console.log('✅ Analytics tracker initialized');
            }

            // Initialize gamification
            if (window.GamificationSystem) {
                this.features.gamification = new window.GamificationSystem();
                console.log('✅ Gamification system initialized');
            }

            // Initialize cache manager
            if (window.CacheManager) {
                this.features.cache = new window.CacheManager();
                console.log('✅ Cache manager initialized');
            }

            // Make features globally accessible
            window.appFeatures = this.features;
        } catch (error) {
            console.error('Error initializing advanced features:', error);
        }
    }

    initUIEnhancements() {
        try {
            // Initialize scroll to top button
            if (window.ScrollManager) {
                new window.ScrollManager();
                console.log('✅ Scroll manager initialized');
            }

            // Initialize lazy loading
            if (window.LazyLoadManager) {
                window.lazyLoad = new window.LazyLoadManager();
                console.log('✅ Lazy load manager initialized');
            }

            // Enhance all forms
            document.querySelectorAll('form').forEach(form => {
                if (window.FormEnhancer && form.id) {
                    new window.FormEnhancer(`#${form.id}`);
                }
            });
            console.log('✅ Forms enhanced');
        } catch (error) {
            console.error('Error initializing UI enhancements:', error);
        }
    }

    setupEventListeners() {
        // Listen for theme changes
        window.addEventListener('themeChanged', (e) => {
            console.log('Theme changed to:', e.detail.theme);
        });

        // Log page interactions for analytics
        document.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) {
                const element = e.target.closest('a, button');
                if (window.appFeatures && window.appFeatures.analytics) {
                    window.appFeatures.analytics.trackEvent('click', {
                        element: element.tagName,
                        text: element.textContent.substring(0, 50),
                        href: element.href || element.id
                    });
                }
            }
        });

        console.log('✅ Event listeners setup');
    }

    // Get feature instance
    getFeature(name) {
        return this.features[name];
    }

    // Check if initialized
    isInitialized() {
        return this.initialized;
    }

    // Log status
    logStatus() {
        console.log('📊 Application Status:', {
            initialized: this.initialized,
            features: Object.keys(this.features),
            darkMode: !!window.darkMode,
            notifications: !!window.notify,
            performanceMonitor: !!window.performanceMonitor
        });
    }
}

// Initialize on document load
let appInitializer;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        appInitializer = new AppInitializer();
        appInitializer.init();
        window.appInitializer = appInitializer;
    });
} else {
    appInitializer = new AppInitializer();
    appInitializer.init();
    window.appInitializer = appInitializer;
}

// Export for modular use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppInitializer;
}

// Make globally available
window.AppInitializer = AppInitializer;
