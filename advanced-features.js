// ===== AI RECOMMENDATIONS ENGINE =====
// Intelligent scheme recommendations based on user profile

class AIRecommendationEngine {
    constructor() {
        this.weights = {
            eligibility: 0.4,
            popularity: 0.2,
            recency: 0.2,
            userPreference: 0.2
        };
    }

    // Calculate compatibility score
    calculateScore(scheme, userProfile) {
        let score = 0;

        // Eligibility match
        const eligibilityScore = this.matchEligibility(scheme, userProfile);
        score += eligibilityScore * this.weights.eligibility;

        // Popularity score
        const popularityScore = this.getPopularityScore(scheme);
        score += popularityScore * this.weights.popularity;

        // Recency score
        const recencyScore = this.getRecencyScore(scheme);
        score += recencyScore * this.weights.recency;

        // User preference match
        const preferenceScore = this.matchPreferences(scheme, userProfile);
        score += preferenceScore * this.weights.userPreference;

        return Math.round(score * 100) / 100;
    }

    matchEligibility(scheme, userProfile) {
        const { eligibility } = scheme;
        if (!eligibility) return 0.5;

        let matches = 0;
        let total = 0;

        if (eligibility.minAge) {
            total++;
            if (userProfile.age >= eligibility.minAge) matches++;
        }
        if (eligibility.maxAge) {
            total++;
            if (userProfile.age <= eligibility.maxAge) matches++;
        }
        if (eligibility.education) {
            total++;
            if (this.hasEducation(userProfile.education, eligibility.education)) matches++;
        }

        return total > 0 ? matches / total : 0.5;
    }

    getPopularityScore(scheme) {
        // Based on saves and applications
        const basePopularity = 0.5;
        if (!scheme.savesCount) return basePopularity;
        return Math.min(1, basePopularity + (scheme.savesCount / 1000) * 0.5);
    }

    getRecencyScore(scheme) {
        const daysSinceCreated = this.getDaysDifference(new Date(scheme.createdAt), new Date());
        // Newer schemes score higher
        if (daysSinceCreated <= 30) return 1.0;
        if (daysSinceCreated <= 90) return 0.8;
        if (daysSinceCreated <= 365) return 0.6;
        return 0.4;
    }

    matchPreferences(scheme, userProfile) {
        if (!userProfile.interests || !scheme.tags) return 0.5;
        const matches = scheme.tags.filter(tag => userProfile.interests.includes(tag)).length;
        return Math.min(1, matches / Math.max(scheme.tags.length, 1));
    }

    // Get top N recommendations
    async getRecommendations(userProfile, schemes, limit = 5) {
        const scored = schemes.map(scheme => ({
            scheme,
            score: this.calculateScore(scheme, userProfile)
        }))
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);

        return scored;
    }

    getDaysDifference(date1, date2) {
        return Math.floor((date2 - date1) / (1000 * 60 * 60 * 24));
    }

    hasEducation(userEdu, requiredEdu) {
        const eduLevels = {
            '10th': 0,
            '12th': 1,
            'diploma': 2,
            'bachelors': 3,
            'masters': 4,
            'phd': 5
        };
        return (eduLevels[userEdu] || 0) >= (eduLevels[requiredEdu] || 0);
    }
}

// ===== ANALYTICS TRACKER =====
// Track user behavior and engagement

class AnalyticsTracker {
    constructor() {
        this.events = [];
        this.sessionStart = new Date();
    }

    trackEvent(eventType, data = {}) {
        const event = {
            type: eventType,
            timestamp: new Date(),
            data,
            sessionDuration: this.getSessionDuration()
        };
        this.events.push(event);
        
        // Persist to localStorage
        this.saveToLocal();
        
        return event;
    }

    // Common event types
    trackSchemeView(schemeId) {
        return this.trackEvent('scheme_view', { schemeId });
    }

    trackSchemeSave(schemeId) {
        return this.trackEvent('scheme_save', { schemeId });
    }

    trackSearch(query) {
        return this.trackEvent('search', { query });
    }

    trackRegistration() {
        return this.trackEvent('registration');
    }

    trackLogin() {
        return this.trackEvent('login');
    }

    trackProfileUpdate() {
        return this.trackEvent('profile_update');
    }

    getSessionDuration() {
        return Math.floor((new Date() - this.sessionStart) / 1000);
    }

    getAnalytics() {
        return {
            totalEvents: this.events.length,
            sessionDuration: this.getSessionDuration(),
            eventsByType: this.groupByType(),
            mostViewedSchemes: this.getMostViewed(),
            searchQueries: this.getSearchQueries()
        };
    }

    groupByType() {
        return this.events.reduce((acc, event) => {
            acc[event.type] = (acc[event.type] || 0) + 1;
            return acc;
        }, {});
    }

    getMostViewed() {
        const views = this.events
            .filter(e => e.type === 'scheme_view')
            .reduce((acc, e) => {
                acc[e.data.schemeId] = (acc[e.data.schemeId] || 0) + 1;
                return acc;
            }, {});

        return Object.entries(views)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10)
            .map(([schemeId, count]) => ({ schemeId, count }));
    }

    getSearchQueries() {
        return this.events
            .filter(e => e.type === 'search')
            .map(e => e.data.query)
            .filter((v, i, a) => a.indexOf(v) === i);
    }

    saveToLocal() {
        try {
            localStorage.setItem('analytics_events', JSON.stringify(this.events.slice(-100)));
        } catch (error) {
            console.warn('Could not save analytics to localStorage');
        }
    }

    sendToServer(apiUrl) {
        return fetch(`${apiUrl}/analytics`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.getAnalytics())
        });
    }
}

// ===== GAMIFICATION SYSTEM =====
// Points, badges, leaderboard

class GamificationSystem {
    constructor() {
        this.badges = {
            'explorer': { name: 'Explorer', description: 'Viewed 10 schemes', icon: '🔍', points: 10 },
            'saver': { name: 'Saver', description: 'Saved 5 schemes', icon: '⭐', points: 25 },
            'researcher': { name: 'Researcher', description: 'Searched 20 times', icon: '🔬', points: 50 },
            'completionist': { name: 'Completionist', description: 'Applied to 3 schemes', icon: '✅', points: 100 },
            'advocate': { name: 'Advocate', description: 'Completed profile', icon: '👤', points: 30 }
        };

        this.userStats = {
            points: 0,
            level: 1,
            badges: [],
            saves: 0,
            views: 0,
            searches: 0,
            applications: 0
        };
    }

    addPoints(amount, reason) {
        this.userStats.points += amount;
        this.checkLevelUp();
        this.checkBadges();
        return { points: this.userStats.points, reason };
    }

    trackAction(action) {
        const pointsMap = {
            'view': 5,
            'save': 10,
            'search': 3,
            'apply': 50,
            'profile': 15
        };

        if (pointsMap[action]) {
            this.userStats[action === 'view' ? 'views' : action === 'save' ? 'saves' : action === 'search' ? 'searches' : action === 'apply' ? 'applications' : 'points'] += 1;
            return this.addPoints(pointsMap[action], action);
        }
    }

    checkLevelUp() {
        const newLevel = Math.floor(this.userStats.points / 100) + 1;
        if (newLevel > this.userStats.level) {
            this.userStats.level = newLevel;
            return { leveledUp: true, newLevel };
        }
        return { leveledUp: false };
    }

    checkBadges() {
        const newBadges = [];

        if (this.userStats.views >= 10 && !this.userStats.badges.includes('explorer')) {
            newBadges.push('explorer');
        }
        if (this.userStats.saves >= 5 && !this.userStats.badges.includes('saver')) {
            newBadges.push('saver');
        }
        if (this.userStats.searches >= 20 && !this.userStats.badges.includes('researcher')) {
            newBadges.push('researcher');
        }
        if (this.userStats.applications >= 3 && !this.userStats.badges.includes('completionist')) {
            newBadges.push('completionist');
        }

        newBadges.forEach(badge => {
            this.userStats.badges.push(badge);
            this.addPoints(this.badges[badge].points, `badge_${badge}`);
        });

        return newBadges;
    }

    getStats() {
        return this.userStats;
    }

    getBadges() {
        return this.userStats.badges.map(badgeId => ({
            id: badgeId,
            ...this.badges[badgeId]
        }));
    }

    getProgress() {
        const pointsForNextLevel = (this.userStats.level * 100) - this.userStats.points;
        return {
            level: this.userStats.level,
            points: this.userStats.points,
            pointsForNextLevel: Math.max(0, pointsForNextLevel),
            progress: ((this.userStats.points % 100) / 100) * 100
        };
    }
}

// ===== CACHING MANAGER =====
// Smart caching for performance

class CacheManager {
    constructor(cacheName = 'jansaarthi_cache_v1') {
        this.cacheName = cacheName;
        this.memoryCache = new Map();
        this.cacheExpiry = new Map();
    }

    async set(key, value, ttl = 3600000) {
        // Set in-memory cache
        this.memoryCache.set(key, value);
        this.cacheExpiry.set(key, Date.now() + ttl);

        // Also cache in IndexedDB for persistence
        if ('indexedDB' in window) {
            try {
                const db = await this.openDB();
                const tx = db.transaction('cache', 'readwrite');
                tx.objectStore('cache').put({ key, value, expiry: Date.now() + ttl });
            } catch (error) {
                console.warn('Could not cache to IndexedDB:', error);
            }
        }
    }

    async get(key) {
        // Check if expired
        const expiry = this.cacheExpiry.get(key);
        if (expiry && Date.now() > expiry) {
            this.memoryCache.delete(key);
            return null;
        }

        // Check memory cache first
        if (this.memoryCache.has(key)) {
            return this.memoryCache.get(key);
        }

        // Check IndexedDB
        if ('indexedDB' in window) {
            try {
                const db = await this.openDB();
                const tx = db.transaction('cache', 'readonly');
                const item = await new Promise((resolve, reject) => {
                    const request = tx.objectStore('cache').get(key);
                    request.onsuccess = () => resolve(request.result);
                    request.onerror = () => reject(request.error);
                });

                if (item && item.expiry > Date.now()) {
                    this.memoryCache.set(key, item.value);
                    return item.value;
                }
            } catch (error) {
                console.warn('Could not retrieve from IndexedDB:', error);
            }
        }

        return null;
    }

    async remove(key) {
        this.memoryCache.delete(key);
        this.cacheExpiry.delete(key);
    }

    async clear() {
        this.memoryCache.clear();
        this.cacheExpiry.clear();
    }

    openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('jansaarthi_db', 1);
            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('cache')) {
                    db.createObjectStore('cache', { keyPath: 'key' });
                }
            };
        });
    }
}

// ===== EXPORT UTILITIES =====
// Export data in various formats

class ExportUtility {
    static exportToCSV(data, filename = 'export.csv') {
        const headers = Object.keys(data[0] || {});
        const csv = [
            headers.join(','),
            ...data.map(row =>
                headers.map(header => {
                    const value = row[header];
                    return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
                }).join(',')
            )
        ].join('\n');

        this.downloadFile(csv, filename, 'text/csv');
    }

    static exportToJSON(data, filename = 'export.json') {
        const json = JSON.stringify(data, null, 2);
        this.downloadFile(json, filename, 'application/json');
    }

    static exportToPDF(htmlContent, filename = 'export.pdf') {
        // Requires jsPDF library
        console.log('PDF export requires jsPDF library');
    }

    static downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    static async generateReport(analytics) {
        return {
            generatedAt: new Date(),
            summary: {
                totalEvents: analytics.totalEvents,
                sessionDuration: analytics.sessionDuration,
                engagement: 'High'
            },
            eventsSummary: analytics.eventsByType,
            topSchemes: analytics.mostViewedSchemes,
            searchTerms: analytics.searchQueries
        };
    }
}

// Export classes for use
export {
    AIRecommendationEngine,
    AnalyticsTracker,
    GamificationSystem,
    CacheManager,
    ExportUtility
};
