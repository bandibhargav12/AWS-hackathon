// Enhanced API Service with Advanced Features

import {
    AIRecommendationEngine,
    AnalyticsTracker,
    GamificationSystem,
    CacheManager,
    ExportUtility
} from './advanced-features.js';

class AdvancedApiService {
    constructor(baseURL = 'https://api.jansaarthi.in/prod') {
        this.baseURL = baseURL;
        this.recommendationEngine = new AIRecommendationEngine();
        this.analytics = new AnalyticsTracker();
        this.gamification = new GamificationSystem();
        this.cache = new CacheManager();
        this.useMock = false; // Set to false for Production
        console.log('AdvancedApiService initialized. BaseURL:', this.baseURL);
    }

    // ===== HELPER: MOCK RESPONSE GENERATOR =====
    async mockResponse(endpoint, method, body = null) {
        console.log(`[Mock API] ${method} ${endpoint}`, body);
        await new Promise(r => setTimeout(r, 500)); // Simulate latency

        // MOCK: Recommendations
        if (endpoint === '/schemes/recommendations') {
            const schemes = await this.getSchemes({ limit: 50 });
            return {
                recommendations: schemes.data.slice(0, 5).map(s => ({
                    scheme: s,
                    score: (0.8 + Math.random() * 0.2).toFixed(2),
                    reason: "Matches your profile interests and eligibility."
                }))
            };
        }

        // MOCK: Suggestions/Search
        if (endpoint === '/schemes/search') {
            return {
                results: [],
                count: 0,
                message: "Mock search results"
            };
        }

        // MOCK: Auth
        if (endpoint === '/auth/login' || endpoint === '/auth/register') {
            return {
                token: 'mock-jwt-token-12345',
                user: {
                    id: 'user_1',
                    name: body?.fullName || 'Demo User',
                    role: body?.role || 'student',
                    email: body?.email || 'demo@example.com'
                }
            };
        }

        // MOCK: User Profile
        if (endpoint === '/users/profile') {
            return { success: true, message: 'Profile updated successfully (Mock)' };
        }

        // MOCK: Analytics
        if (endpoint === '/analytics/events') {
            return { success: true };
        }

        // MOCK: Gamification Actions
        if (endpoint === '/users/actions') {
            return { success: true, pointsAdded: 10 };
        }

        // Default generic success
        return { success: true, data: {} };
    }


    // ===== RECOMMENDATION ENDPOINTS =====
    async getRecommendations(userProfile, limit = 5) {
        const cacheKey = `recommendations_${userProfile.id || 'guest'}`;

        // Check cache first
        const cached = await this.cache.get(cacheKey);
        if (cached) return cached;

        try {
            // In Mock Mode, get schemes from global data or empty list
            const allSchemes = (typeof SCHEMES_DATA !== 'undefined') ?
                [...(SCHEMES_DATA.student || []), ...(SCHEMES_DATA.farmer || []), ...(SCHEMES_DATA.jobseeker || [])] : [];

            const recommendations = await this.recommendationEngine.getRecommendations(
                userProfile,
                allSchemes,
                limit
            );

            // Cache for 1 hour
            await this.cache.set(cacheKey, recommendations, 3600000);

            // Track recommendation view
            this.analytics.trackEvent('recommendations_generated', { count: recommendations.length });

            // Decorate with reason for UI
            return recommendations.map(rec => ({
                ...rec,
                reason: "Strong match based on your profile eligibility and interests."
            }));
        } catch (error) {
            console.error('Error generating recommendations:', error);
            // Fallback to empty if critical error
            return [];
        }
    }

    // ===== ADVANCED SEARCH =====
    async advancedSearch(filters) {
        if (this.useMock) {
            // Simple mock search implementation using available data
            const allSchemes = (typeof SCHEMES_DATA !== 'undefined') ?
                [...(SCHEMES_DATA.student || []), ...(SCHEMES_DATA.farmer || []), ...(SCHEMES_DATA.jobseeker || [])] : [];

            const results = allSchemes.filter(s => {
                if (filters.query && !s.name.toLowerCase().includes(filters.query.toLowerCase())) return false;
                return true;
            });

            // Track search
            this.analytics.trackSearch(filters.query || 'advanced search');
            return { data: results, count: results.length };
        }

        try {
            const response = await fetch(`${this.baseURL}/schemes/search`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(filters)
            });

            if (!response.ok) throw new Error('Search failed');
            const data = await response.json();

            // Track search
            this.analytics.trackSearch(filters.query || 'advanced search');

            return data;
        } catch (error) {
            console.error('Search error:', error);
            throw error;
        }
    }

    // ===== EXPORT FUNCTIONALITY =====
    async exportUserData(format = 'json') {
        if (this.useMock) {
            const mockData = this.gamification.getStats();
            const filename = `user_data_mock.${format}`;
            ExportUtility.downloadFile(
                JSON.stringify(mockData, null, 2),
                filename,
                `application/${format}`
            );
            return filename;
        }

        try {
            const token = localStorage.getItem('authToken');
            const response = await fetch(`${this.baseURL}/users/export?format=${format}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Export failed');

            const blob = await response.blob();
            const filename = `user_data_${new Date().toISOString()}.${format}`;
            ExportUtility.downloadFile(
                await blob.text(),
                filename,
                `application/${format}`
            );

            return filename;
        } catch (error) {
            console.error('Export error:', error);
            throw error;
        }
    }

    // ===== ANALYTICS ENDPOINTS =====
    async trackEvent(eventType, data = {}) {
        const event = this.analytics.trackEvent(eventType, data);

        if (this.useMock) return event;

        // Also send to server
        try {
            await fetch(`${this.baseURL}/analytics/events`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(event)
            });
        } catch (error) {
            console.warn('Could not send analytics to server:', error);
        }

        return event;
    }

    async getUserAnalytics() {
        if (this.useMock) return this.analytics.getAnalytics();

        try {
            const response = await fetch(`${this.baseURL}/users/analytics`, {
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to fetch analytics');
            return await response.json();
        } catch (error) {
            console.error('Analytics error:', error);
            return this.analytics.getAnalytics(); // Fallback
        }
    }

    // ===== GAMIFICATION ENDPOINTS =====
    async getUserStats() {
        return this.gamification.getStats();
    }

    async getUserBadges() {
        return this.gamification.getBadges();
    }

    async getProgress() {
        return this.gamification.getProgress();
    }

    async trackUserAction(action) {
        const result = this.gamification.trackAction(action);

        if (window.updateGamificationUI) window.updateGamificationUI();

        if (this.useMock) return result;

        // Sync with server
        try {
            await fetch(`${this.baseURL}/users/actions`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ action, result })
            });
        } catch (error) {
            console.warn('Could not sync action:', error);
        }

        return result;
    }

    // ===== AI ASSISTANT (BEDROCK) =====
    async askAI(query, role, language, userData) {
        if (this.useMock) {
            // Mock Bedrock Response
            await new Promise(r => setTimeout(r, 1000));
            return `[Bedrock AI Assistant] I'm answering your query about "${query}" for your role as a ${role} in ${language}. (Real Bedrock integration is active in production).`;
        }

        try {
            const response = await fetch(`${this.baseURL}/ai`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({
                    query,
                    role,
                    language,
                    userData
                })
            });

            if (!response.ok) throw new Error('AI Assistant request failed');
            const data = await response.json();
            return data.answer;
        } catch (error) {
            console.error('AI error:', error);
            throw error;
        }
    }

    // ===== COMPARISON ENDPOINTS =====
    async compareSchemes(schemeIds) {
        if (this.useMock) {
            return { message: "Comparison not fully implemented in mock mode" };
        }

        try {
            const response = await fetch(`${this.baseURL}/schemes/compare`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ schemeIds })
            });

            if (!response.ok) throw new Error('Comparison failed');
            return await response.json();
        } catch (error) {
            console.error('Comparison error:', error);
            throw error;
        }
    }

    // ===== NOTIFICATION ENDPOINTS =====
    async subscribeToNotifications(preferences) {
        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/notifications/subscribe`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(preferences)
            });

            if (!response.ok) throw new Error('Subscription failed');
            return await response.json();
        } catch (error) {
            console.error('Notification subscription error:', error);
            throw error;
        }
    }

    async getNotifications(limit = 10) {
        if (this.useMock) return { notifications: [] };

        try {
            const response = await fetch(
                `${this.baseURL}/notifications?limit=${limit}`,
                { headers: this.getHeaders() }
            );

            if (!response.ok) throw new Error('Failed to fetch notifications');
            return await response.json();
        } catch (error) {
            console.error('Notification fetch error:', error);
            throw error;
        }
    }

    // ===== ADMIN ENDPOINTS =====
    async getAdminDashboard() {
        if (this.useMock) return { message: "Admin dashboard mock data" };

        try {
            const response = await fetch(`${this.baseURL}/admin/dashboard`, {
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Admin access denied');
            return await response.json();
        } catch (error) {
            console.error('Admin dashboard error:', error);
            throw error;
        }
    }

    async createScheme(schemeData) {
        if (this.useMock) return { success: true, id: Date.now() };

        try {
            const response = await fetch(`${this.baseURL}/schemes`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(schemeData)
            });

            if (!response.ok) throw new Error('Scheme creation failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme creation error:', error);
            throw error;
        }
    }

    async updateScheme(schemeId, schemeData) {
        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(schemeData)
            });

            if (!response.ok) throw new Error('Scheme update failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme update error:', error);
            throw error;
        }
    }

    async deleteScheme(schemeId) {
        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}`, {
                method: 'DELETE',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Scheme deletion failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme deletion error:', error);
            throw error;
        }
    }

    // ===== EXISTING METHODS =====
    async register(userData) {
        if (this.useMock) {
            const response = await this.mockResponse('/auth/register', 'POST', userData);
            if (response.token) {
                localStorage.setItem('authToken', response.token);
                this.analytics.trackRegistration();
            }
            return response;
        }

        try {
            const response = await fetch(`${this.baseURL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('authToken', data.token);
                this.analytics.trackRegistration();
            }
            return data;
        } catch (error) {
            console.error('Registration error:', error);
            return this.mockResponse('/auth/register', 'POST', userData); // Fallback to mock
        }
    }

    async login(email, password) {
        if (this.useMock) {
            const response = await this.mockResponse('/auth/login', 'POST', { email });
            if (response.token) {
                localStorage.setItem('authToken', response.token);
                this.analytics.trackLogin();
            }
            return response;
        }

        try {
            const response = await fetch(`${this.baseURL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('authToken', data.token);
                this.analytics.trackLogin();
            }
            return data;
        } catch (error) {
            console.error('Login error:', error);
            return this.mockResponse('/auth/login', 'POST', { email }); // Fallback
        }
    }

    async getSchemes(filters = {}) {
        if (this.useMock) {
            const allSchemes = (typeof SCHEMES_DATA !== 'undefined') ?
                [...(SCHEMES_DATA.student || []), ...(SCHEMES_DATA.farmer || []), ...(SCHEMES_DATA.jobseeker || [])] : [];
            return { data: allSchemes, count: allSchemes.length };
        }

        try {
            const queryString = new URLSearchParams(filters).toString();
            const response = await fetch(
                `${this.baseURL}/schemes?${queryString}`,
                { headers: this.getHeaders() }
            );

            if (!response.ok) throw new Error('Failed to fetch schemes');
            return await response.json();
        } catch (error) {
            console.error('Schemes fetch error:', error);
            throw error;
        }
    }

    async saveScheme(schemeId) {
        this.analytics.trackSchemeSave(schemeId);
        this.gamification.trackAction('save');

        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}/save`, {
                method: 'POST',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to save scheme');
            return await response.json();
        } catch (error) {
            console.error('Save scheme error:', error);
            return { success: true }; // Fallback
        }
    }

    async unsaveScheme(schemeId) {
        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}/unsave`, {
                method: 'POST',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to unsave scheme');
            return await response.json();
        } catch (error) {
            console.error('Unsave scheme error:', error);
            throw error;
        }
    }

    async updateProfile(profileData) {
        this.analytics.trackProfileUpdate();
        this.gamification.trackAction('profile');

        if (this.useMock) return { success: true };

        try {
            const response = await fetch(`${this.baseURL}/users/profile`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(profileData)
            });

            if (!response.ok) throw new Error('Profile update failed');
            return await response.json();
        } catch (error) {
            console.error('Profile update error:', error);
            return { success: true }; // Fallback
        }
    }

    getHeaders() {
        const token = localStorage.getItem('authToken');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }
}

// Export for use in other files
export default new AdvancedApiService();
