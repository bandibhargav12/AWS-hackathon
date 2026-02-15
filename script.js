// ===================================
// JansAarthi - ENHANCED JavaScript
// Complete with all features, APIs, recommendations, and analytics
// ====================================

// ===== ADVANCED FEATURES INTEGRATION =====
// Import advanced features
import {
    AIRecommendationEngine,
    AnalyticsTracker,
    GamificationSystem,
    CacheManager,
    ExportUtility
} from './advanced-features.js';

import AdvancedApiService from './advanced-api-service.js';
import { PROMPTS } from './prompts.js';

import {
    DarkModeManager,
    PerformanceMonitor,
    NotificationManager,
    ScrollManager,
    LazyLoadManager,
    ModalManager,
    FormEnhancer,
    AnalyticsEnhanced
} from './enhancements.js';

// Initialize advanced managers on startup
let darkMode, notify, performanceMonitor, advancedApi;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    darkMode = new DarkModeManager();
    notify = new NotificationManager();
    performanceMonitor = new PerformanceMonitor();
    advancedApi = AdvancedApiService;

    // Make available globally
    window.darkMode = darkMode;
    window.notify = notify;
    window.performanceMonitor = performanceMonitor;
    window.advancedApi = advancedApi;

    // Log initialization
    console.log('✅ Advanced features initialized');
});

// ===== 1. WEATHER & MARKET API INTEGRATION =====
const WeatherAPI = {
    async getWeatherData(lat = 28.6139, lon = 77.2090) {
        try {
            // Using free weather API (OpenWeatherMap free tier mock)
            const mockWeather = {
                temp: Math.floor(Math.random() * 15 + 20),
                condition: ['Sunny', 'Cloudy', 'Rainy', 'Partially Cloudy'][Math.floor(Math.random() * 4)],
                humidity: Math.floor(Math.random() * 40 + 40),
                windSpeed: Math.floor(Math.random() * 20 + 5)
            };
            return mockWeather;
        } catch (e) {
            console.log('Weather API error:', e);
            return null;
        }
    }
};

const MarketPricesAPI = {
    async getMarketPrices() {
        // Mock real NCDEX market data
        const crops = {
            'Wheat': { min: 2100, max: 2400, avg: 2250 },
            'Rice': { min: 3200, max: 3800, avg: 3500 },
            'Cotton': { min: 4500, max: 5200, avg: 4850 },
            'Sugarcane': { min: 3000, max: 3500, avg: 3250 },
            'Maize': { min: 1800, max: 2100, avg: 1950 }
        };
        return crops;
    }
};

// ===== 2. SMART RECOMMENDATION ENGINE =====
class RecommendationEngine {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};
        this.userRole = localStorage.getItem('userRole') || 'student';
    }

    // Score user profile
    scoreUserProfile() {
        const scores = {};

        if (this.userRole === 'student') {
            scores.marks = this.userData.marks || 75;
            scores.incomeEligibility = this.userData.familyIncome || 500000;
            scores.category = this.userData.category || 'general';
            scores.course = this.userData.interests || 'engineering';
        } else if (this.userRole === 'farmer') {
            scores.landSize = this.userData.landSize || 5;
            scores.cropType = this.userData.interests || 'wheat';
            scores.region = this.userData.state || 'Punjab';
        } else if (this.userRole === 'jobseeker') {
            scores.education = this.userData.education || 'bachelor';
            scores.experience = this.userData.experience || 2;
            scores.skills = this.userData.skills || 'general';
        }

        return scores;
    }

    // Get matching schemes with relevance score
    getRecommendations(allSchemes, topN = 5) {
        const userProfile = this.scoreUserProfile();

        const recommendations = allSchemes.map(scheme => {
            let matchScore = 0;

            // Basic matching logic (can be replaced with ML model)
            if (scheme.description.toLowerCase().includes(userProfile.course || userProfile.cropType || userProfile.skills)) {
                matchScore += 40;
            }

            // Income check
            if (this.userRole === 'student' && userProfile.incomeEligibility < 600000) {
                matchScore += 30;
            }

            // Category matching
            if (userProfile.category && scheme.eligibility && scheme.eligibility.includes(userProfile.category)) {
                matchScore += 30;
            }

            return { ...scheme, matchScore, matchPercent: Math.min(100, matchScore) };
        });

        return recommendations.sort((a, b) => b.matchScore - a.matchScore).slice(0, topN);
    }
}

// ===== 3. OUTCOME TRACKING SYSTEM =====
class OutcomeTracker {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};
        this.userRole = localStorage.getItem('userRole') || 'student';
    }

    // Track application
    trackApplication(schemeId, schemeName, status = 'pending') {
        let applications = JSON.parse(localStorage.getItem('userApplications')) || [];

        const newApp = {
            id: schemeId,
            name: schemeName,
            status: status,
            appliedDate: new Date().toISOString(),
            resultDate: null
        };

        applications.push(newApp);
        localStorage.setItem('userApplications', JSON.stringify(applications));
        return newApp;
    }

    // Get outcome metrics
    getMetrics() {
        const applications = JSON.parse(localStorage.getItem('userApplications')) || [];

        const metrics = {
            totalApplications: applications.length,
            pendingApplications: applications.filter(a => a.status === 'pending').length,
            successfulApplications: applications.filter(a => a.status === 'approved').length,
            rejectedApplications: applications.filter(a => a.status === 'rejected').length,
            successRate: applications.length > 0 ?
                (applications.filter(a => a.status === 'approved').length / applications.length * 100).toFixed(1) : 0,
            totalAmountReceived: this.userRole === 'student' ?
                applications.filter(a => a.status === 'approved').length * 50000 :
                applications.filter(a => a.status === 'approved').length * 6000
        };

        return metrics;
    }

    // Get mock outcomes (simulate real data)
    getMockOutcomes() {
        if (this.userRole === 'student') {
            return {
                totalApplications: 12,
                pendingApplications: 5,
                successfulApplications: 4,
                rejectedApplications: 3,
                successRate: '33%',
                totalAmountReceived: '₹2,00,000',
                topScholarships: ['PM Vidya Lakshmi', 'AICTE Scholarship', 'Merit Scholarship']
            };
        } else if (this.userRole === 'farmer') {
            return {
                totalSchemesClaimed: 3,
                totalSubsidyReceived: '₹2,40,000',
                monthlyIncome: '₹45,000',
                topSchemes: ['PM-KISAN', 'Soil Health Card', 'Fasal Bima Yojana'],
                nextPayment: '25 Feb 2026'
            };
        } else if (this.userRole === 'jobseeker') {
            return {
                totalJobsApplied: 15,
                interviewCalls: 3,
                jobOffers: 1,
                successRate: '6.7%',
                currentSalaryOffer: '₹4,50,000/year',
                topInterviewCompanies: ['UPSC', 'IBPS', 'SSC']
            };
        }
    }
}

// ===== 4. ADMIN ANALYTICS DASHBOARD =====
function openAnalyticsDashboard() {
    const modal = document.createElement('div');
    modal.id = 'analyticsDashboard';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    const mockAnalytics = {
        totalUsers: 1240,
        studentUsers: 450,
        farmerUsers: 380,
        jobseekerUsers: 410,
        totalApplications: 3450,
        totalAmountDisbursed: '₹5.2 Crores',
        successfulApplications: 2100,
        averageSuccessRate: '60.8%',
        topScheme: 'PM Vidya Lakshmi',
        topState: 'Uttar Pradesh',
        activeToday: 145
    };

    modal.innerHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 1000px; max-height: 90vh; overflow-y: auto; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0; color: #0f172a;">📊 Platform Analytics Dashboard</h2>
                <button onclick="document.getElementById('analyticsDashboard').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #FF9933, #FFB366); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Total Users</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.totalUsers}</p>
                </div>
                <div style="background: linear-gradient(135deg, #138808, #2aa530); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Total Applications</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.totalApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #0066cc, #3399ff); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Amount Disbursed</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; font-weight: 700;">${mockAnalytics.totalAmountDisbursed}</p>
                </div>
                <div style="background: linear-gradient(135deg, #e74c3c, #f17a5f); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.averageSuccessRate}</p>
                </div>
            </div>

            <div style="background: #f8f9fa; border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 2rem;">
                <h3 style="margin-top: 0;">📈 User Breakdown</h3>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                    <p><strong>Students:</strong> ${mockAnalytics.studentUsers} (${(mockAnalytics.studentUsers / mockAnalytics.totalUsers * 100).toFixed(1)}%)</p>
                    <p><strong>Farmers:</strong> ${mockAnalytics.farmerUsers} (${(mockAnalytics.farmerUsers / mockAnalytics.totalUsers * 100).toFixed(1)}%)</p>
                    <p><strong>Job Seekers:</strong> ${mockAnalytics.jobseekerUsers} (${(mockAnalytics.jobseekerUsers / mockAnalytics.totalUsers * 100).toFixed(1)}%)</p>
                </div>
            </div>

            <div style="background: #f8f9fa; border-radius: 0.75rem; padding: 1.5rem;">
                <h3 style="margin-top: 0;">🏆 Top Performers</h3>
                <p><strong>Top Scheme:</strong> ${mockAnalytics.topScheme}</p>
                <p><strong>Most Active State:</strong> ${mockAnalytics.topState}</p>
                <p><strong>Active Users Today:</strong> ${mockAnalytics.activeToday}</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// ===== 5. BOOKMARKS MANAGEMENT =====
function openBookmarksModal() {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

    const modal = document.createElement('div');
    modal.id = 'bookmarksModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: flex-end;
        z-index: 10000;
    `;

    let bookmarksHTML = `
        <div style="background: white; width: 100%; max-width: 600px; border-radius: 1.5rem 1.5rem 0 0; padding: 1.5rem; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0;">📌 My Bookmarks (${bookmarks.length})</h3>
                <button onclick="document.getElementById('bookmarksModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>
    `;

    if (bookmarks.length === 0) {
        bookmarksHTML += `
            <div style="text-align: center; padding: 2rem;">
                <p style="color: #999;">No bookmarks yet. Save schemes to view them here!</p>
            </div>
        `;
    } else {
        bookmarks.forEach(bookmark => {
            bookmarksHTML += `
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <p style="margin: 0; font-weight: 600;">${bookmark.name}</p>
                        <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: #999;">Saved on ${new Date(bookmark.date).toLocaleDateString()}</p>
                    </div>
                    <button onclick="removeBookmark('${bookmark.id}')" style="background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.3rem; cursor: pointer;">Remove</button>
                </div>
            `;
        });
    }

    bookmarksHTML += `</div>`;
    modal.innerHTML = bookmarksHTML;
    document.body.appendChild(modal);
}

function removeBookmark(itemId) {
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    bookmarks = bookmarks.filter(b => b.id !== itemId);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    showToast('Bookmark removed', 'info');
    openBookmarksModal(); // Refresh modal
}

// ===== 6. OUTCOME TRACKING MODAL =====
function openOutcomesModal() {
    const tracker = new OutcomeTracker();
    const outcomes = tracker.getMockOutcomes();

    const modal = document.createElement('div');
    modal.id = 'outcomesModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    let outcomesHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 700px; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0;">📈 Your Progress & Outcomes</h3>
                <button onclick="document.getElementById('outcomesModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>
    `;

    if (tracker.userRole === 'student') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Applications</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Successful</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successfulApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #fbbf24, #fcd34d); border-radius: 0.5rem; padding: 1rem; color: #000;">
                    <p style="margin: 0; font-size: 0.9rem;">Pending</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.pendingApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #ef4444, #f87171); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successRate}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💰 Total Received:</strong> ${outcomes.totalAmountReceived}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Top Scholarships:</strong> ${outcomes.topScholarships.join(', ')}</p>
        `;
    } else if (tracker.userRole === 'farmer') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Schemes Claimed</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalSchemesClaimed}</p>
                </div>
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Subsidy Received</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; font-weight: 700;">${outcomes.totalSubsidyReceived}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💵 Monthly Income:</strong> ${outcomes.monthlyIncome}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>📅 Next Payment:</strong> ${outcomes.nextPayment}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Active Schemes:</strong> ${outcomes.topSchemes.join(', ')}</p>
        `;
    } else if (tracker.userRole === 'jobseeker') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Jobs Applied</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalJobsApplied}</p>
                </div>
                <div style="background: linear-gradient(135deg, #fbbf24, #fcd34d); border-radius: 0.5rem; padding: 1rem; color: #000;">
                    <p style="margin: 0; font-size: 0.9rem;">Interview Calls</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.interviewCalls}</p>
                </div>
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Offers</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.jobOffers}</p>
                </div>
                <div style="background: linear-gradient(135deg, #ef4444, #f87171); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successRate}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💰 Current Offer:</strong> ${outcomes.currentSalaryOffer}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Top Companies:</strong> ${outcomes.topInterviewCompanies.join(', ')}</p>
        `;
    }

    outcomesHTML += `</div>`;
    modal.innerHTML = outcomesHTML;
    document.body.appendChild(modal);
}

// ===== 7. RECOMMENDATIONS MODAL =====
async function openRecommendationsModal() {
    // Show AI processing feedback
    showToast('AI extracting personalized schemes...', 'info', 2000);

    const userRole = localStorage.getItem('userRole') || 'student';

    // Construct user profile from available data
    const userProfile = {
        role: userRole,
        id: 'current_user',
        interests: [],
        education: '12th',
        age: 20
    };

    try {
        const storedUser = JSON.parse(localStorage.getItem('saffronSpiritUser') || '{}');
        if (storedUser) Object.assign(userProfile, storedUser);
    } catch (e) { console.error('Error parsing user data', e); }

    // FETCH RECOMMENDATIONS FROM ADVANCED API
    let recommendations = [];
    try {
        recommendations = await advancedApi.getRecommendations(userProfile);
    } catch (error) {
        console.error('Failed to get recommendations', error);
        showToast('Could not load recommendations', 'error');
        return;
    }

    const modal = document.createElement('div');
    modal.id = 'recommendationsModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    let recHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 700px; max-height: 80vh; overflow-y: auto; padding: 2rem; box-shadow: 0 20px 50px rgba(0,0,0,0.3);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 1rem;">
                <div style="display: flex; align-items: center; gap: 10px;">
                     <div style="background: #e0f2fe; padding: 8px; border-radius: 50%; color: #0284c7;">
                        <i class="fas fa-robot fa-lg"></i>
                     </div>
                     <div>
                        <h3 style="margin: 0; color: #1e293b;">AI Recommendations</h3>
                        <p style="margin: 0; font-size: 0.85rem; color: #64748b;">Curated for you based on your ${userRole} profile</p>
                     </div>
                </div>
                <button onclick="document.getElementById('recommendationsModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #94a3b8; transition: color 0.2s;">✕</button>
            </div>
    `;

    if (recommendations.length === 0) {
        recHTML += `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
                <p style="font-size: 1.1rem; color: #64748b;">No specific recommendations found.</p>
                <p style="color: #94a3b8;">Try updating your profile with more details!</p>
            </div>`;
    } else {
        recommendations.forEach((rec, index) => {
            // Note: rec.scheme is where the scheme details are
            const scheme = rec.scheme;
            const scoreClass = rec.score > 0.8 ? '#16a34a' : (rec.score > 0.6 ? '#d97706' : '#64748b');
            const scoreBg = rec.score > 0.8 ? '#dcfce7' : (rec.score > 0.6 ? '#fef3c7' : '#f1f5f9');

            recHTML += `
                <div style="background: #fff; border: 1px solid #e2e8f0; border-radius: 0.75rem; margin-bottom: 1rem; transition: transform 0.2s; overflow: hidden;">
                    <div style="padding: 1.25rem;">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                            <div>
                                <h4 style="margin: 0; font-size: 1.1rem; color: #0f172a;">${scheme.name}</h4>
                                <span style="font-size: 0.75rem; background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 4px; display: inline-block; margin-top: 4px;">${scheme.type || 'Scheme'}</span>
                            </div>
                            <div style="background: ${scoreBg}; color: ${scoreClass}; padding: 0.25rem 0.75rem; border-radius: 9999px; text-align: center; font-weight: 600; font-size: 0.9rem; border: 1px solid ${scoreClass}20;">
                                ${Math.round(rec.score * 100)}% Match
                            </div>
                        </div>
                        
                        <p style="margin: 0.5rem 0; color: #475569; font-size: 0.95rem; line-height: 1.5;">${scheme.description}</p>
                        
                        <div style="background: #f8fafc; padding: 0.75rem; border-radius: 0.5rem; margin-top: 1rem; border-left: 3px solid #3b82f6;">
                            <p style="margin: 0; font-size: 0.85rem; color: #334155;">
                                <i class="fas fa-lightbulb" style="color: #f59e0b; margin-right: 6px;"></i>
                                <strong>Why:</strong> ${rec.reason}
                            </p>
                        </div>

                        <div style="display: flex; gap: 1rem; margin-top: 1rem; font-size: 0.85rem; color: #64748b; border-top: 1px solid #f1f5f9; padding-top: 0.75rem;">
                            <span><i class="fas fa-rupee-sign"></i> ${scheme.amount}</span>
                            <span><i class="fas fa-check-circle"></i> ${scheme.eligibility}</span>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    recHTML += `</div>`;
    modal.innerHTML = recHTML;
    document.body.appendChild(modal);
}

// ===== 8. TOAST NOTIFICATION SYSTEM =====
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        word-wrap: break-word;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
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
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== 9. NAVIGATION FUNCTIONALITY =====
const initApp = function () {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Quick RBAC guard for dashboard links on the landing page
        document.querySelectorAll('a[href$="student-dashboard.html"], a[href$="farmer-dashboard.html"], a[href$="jobseeker-dashboard.html"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const userRole = (localStorage.getItem('userRole') || '').toLowerCase();
                if (!userRole) {
                    e.preventDefault();
                    window.location.href = 'register.html';
                    return;
                }
                const href = link.getAttribute('href') || '';
                const roleFromHref = href.split('-')[0].toLowerCase();
                if (userRole !== roleFromHref) {
                    e.preventDefault();
                    window.location.href = 'register.html';
                }
            });
        });
    }

    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    initializePage();
    initializeAIChat();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}



// ===== 10. PAGE INITIALIZATION =====
function initializePage() {
    checkDashboardAccess(); // Enforce role-based access
    const currentPage = window.location.pathname.split('/').pop();

    // If on landing page and user has not registered, redirect to registration
    if ((currentPage === '' || currentPage === 'index.html') && !localStorage.getItem('userRole')) {
        window.location.href = 'register.html';
        return;
    }

    if (currentPage === 'register.html' || currentPage === '') {
        initializeRegistration();
    } else if (currentPage.includes('dashboard')) {
        initializeDashboard();
        loadWeatherData();
        loadMarketPrices();
    }
}

// ===== 11. LOAD WEATHER DATA FOR FARMER =====
async function loadWeatherData() {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'farmer') {
        const weather = await WeatherAPI.getWeatherData();
        const weatherContainer = document.querySelector('[data-weather-widget]');
        if (weatherContainer && weather) {
            weatherContainer.innerHTML = `
                <div class="weather-current-card">
                    <div class="weather-now-main">
                        <div class="weather-temp-large">${weather.temp}°C</div>
                        <div class="weather-desc-large">${weather.condition}</div>
                    </div>
                    <div class="weather-details-grid">
                        <div class="w-detail">
                            <i class="fas fa-tint"></i>
                            <span>${weather.humidity}% Humidity</span>
                        </div>
                        <div class="w-detail">
                            <i class="fas fa-wind"></i>
                            <span>${weather.windSpeed} km/h Wind</span>
                        </div>
                        <div class="w-detail">
                            <i class="fas fa-umbrella"></i>
                            <span>10% Rain</span>
                        </div>
                    </div>
                </div>
                
                <div class="weather-7day-forecast">
                    <div class="forecast-day">
                        <span class="f-day">Tue</span>
                        <i class="fas fa-sun text-saffron"></i>
                        <span class="f-temp">26°c</span>
                    </div>
                    <div class="forecast-day">
                        <span class="f-day">Wed</span>
                        <i class="fas fa-cloud-sun text-saffron"></i>
                        <span class="f-temp">25°c</span>
                    </div>
                    <div class="forecast-day">
                        <span class="f-day">Thu</span>
                        <i class="fas fa-cloud-rain text-saffron"></i>
                        <span class="f-temp">22°c</span>
                    </div>
                    <div class="forecast-day">
                        <span class="f-day">Fri</span>
                        <i class="fas fa-cloud text-saffron"></i>
                        <span class="f-temp">23°c</span>
                    </div>
                    <div class="forecast-day">
                        <span class="f-day">Sat</span>
                        <i class="fas fa-sun text-saffron"></i>
                        <span class="f-temp">27°c</span>
                    </div>
                </div>
            `;
        }
    }
}

// ===== 12. LOAD MARKET PRICES FOR FARMER =====
async function loadMarketPrices() {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'farmer') {
        const prices = await MarketPricesAPI.getMarketPrices();
        const priceElement = document.querySelector('[data-market-prices]');
        if (priceElement && prices) {
            let html = '';
            for (const [crop, price] of Object.entries(prices)) {
                const trendClass = Math.random() > 0.5 ? 'up' : 'down';
                const trendIcon = trendClass === 'up' ? 'caret-up' : 'caret-down';
                const trendValue = (Math.random() * 2).toFixed(1);

                html += `
                <div class="market-card">
                    <div class="market-card-header">
                        <span class="crop-tag">${crop}</span>
                        <span class="mandi-location">Local Mandi</span>
                    </div>
                    <div class="market-price-main">
                        <span class="price-value">₹${price.avg}</span>
                        <span class="price-unit">/ Quintal</span>
                    </div>
                    <div class="market-price-trend ${trendClass}">
                        <i class="fas fa-${trendIcon}"></i> ${trendClass === 'up' ? '+' : '-'}${trendValue}%
                    </div>
                </div>
                `;
            }
            priceElement.innerHTML = html;
        }
    }
}

// ===== 13. FORM VALIDATION =====
function validateForm() {
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const roleInput = document.getElementById('userRole');
    let isValid = true;

    if (!fullName || fullName.value.trim().length < 3) {
        showFieldError(fullName, 'Full name must be at least 3 characters');
        isValid = false;
    }

    if (!email || !isValidEmail(email.value)) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
    }

    if (!phone || !isValidPhone(phone.value)) {
        showFieldError(phone, 'Please enter a valid 10-digit phone number');
        isValid = false;
    }

    if (!roleInput || !roleInput.value) {
        showToast('Please select a role', 'error');
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\D/g, ''));
}

function showFieldError(field, message) {
    field.style.borderColor = '#ef4444';
    field.style.borderWidth = '2px';
    const errorDiv = document.createElement('small');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: #ef4444; margin-top: 0.25rem; display: block; font-size: 0.85rem;';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// ===== 14. SEARCH & FILTER FUNCTIONALITY =====
function initializeSearch(userRole) {
    const searchInputs = document.querySelectorAll('input[placeholder*="Search"]');

    searchInputs.forEach(input => {
        input.addEventListener('input', function () {
            const query = this.value.trim().toLowerCase();
            if (query.length > 0) {
                performSearch(query, userRole);
            }
        });
    });
}

function performSearch(query, userRole) {
    // Track search event
    try { advancedApi.trackEvent('search', { query, role: userRole }); } catch (e) { }

    if (typeof searchSchemes === 'undefined') {
        console.log('Search data not loaded');
        return;
    }

    const results = searchSchemes(userRole, query);
    displaySearchResults(results);
    if (results.length > 0) {
        showToast(`Found ${results.length} matching schemes`, 'success');
    }
}

function displaySearchResults(results) {
    const schemesContainer = document.querySelector('.schemes-grid, .quick-actions-grid, .recommendations-grid');

    if (!schemesContainer) return;

    // Show matching results
    const items = schemesContainer.querySelectorAll('[data-id]');
    items.forEach(item => {
        const matched = results.find(r => r.id == item.dataset.id);
        if (matched) {
            item.style.display = 'block';
            item.style.opacity = '1';
        } else {
            item.style.display = 'none';
            item.style.opacity = '0';
        }
    });
}

// ===== 15. BOOKMARK FUNCTIONALITY =====
function initializeBookmarks() {
    const bookmarkButtons = document.querySelectorAll('.bookmark-btn, [data-bookmark], .bookmark-icon');

    bookmarkButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const itemId = this.dataset.id || this.closest('[data-id]')?.dataset.id || 'bookmark_' + Math.random();
            const itemName = this.closest('[data-name]')?.dataset.name ||
                this.closest('.card, .scheme-card, .exam-card, .job-card')?.querySelector('h3, .title, strong')?.textContent ||
                'Saved Item';

            if (itemId && itemName) {
                toggleBookmark(itemId, itemName);
                this.style.color = '#FF9933';
            }
        });
    });

    // Add click handler for bookmark modal
    const bookmarkBtn = document.querySelector('[data-open-bookmarks]');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', openBookmarksModal);
    }
}

function toggleBookmark(itemId, itemName) {
    // Track bookmark event and Gamification
    try {
        advancedApi.trackEvent('scheme_save', { itemId, itemName });
        advancedApi.trackUserAction('save_scheme');
    } catch (e) { }

    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    const exists = bookmarks.find(b => b.id === itemId);

    if (exists) {
        bookmarks = bookmarks.filter(b => b.id !== itemId);
        showToast(`Removed from bookmarks`, 'info');
    } else {
        bookmarks.push({
            id: itemId,
            name: itemName,
            date: new Date().toISOString()
        });
        showToast(`✓ Added to bookmarks!`, 'success');
    }

    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

// ===== 16. AI CHATBOT FUNCTIONALITY (ENHANCED) =====
let isBootstrapComplete = false;
let recognition = null;

function initializeAIChatButton() {
    // 1. Inject Floating Mitra FAB
    if (!document.getElementById('mitraFab')) {
        const fab = document.createElement('div');
        fab.id = 'mitraFab';
        fab.className = 'mitra-fab';
        fab.innerHTML = `<img src="logo.jpg" alt="Mitra">`;
        fab.title = "JanSaarthi Mitra - Click for Help";
        document.body.appendChild(fab);
        fab.addEventListener('click', openAIChat);
    }

    const chatButtons = document.querySelectorAll('[class*="chat"], [data-chat], .ai-button, [data-open-chat]');

    chatButtons.forEach(btn => {
        if (btn.textContent.toLowerCase().includes('chat') ||
            btn.textContent.toLowerCase().includes('ai') ||
            btn.dataset.openChat) {
            btn.addEventListener('click', openAIChat);
        }
    });
}

function openAIChat() {
    try { advancedApi.trackEvent('ai_chat_open'); } catch (e) { }

    const userRole = localStorage.getItem('userRole') || 'student';
    const userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};

    // Remove existing modal if any
    const existing = document.getElementById('aiChatModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'aiChatModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: flex-end;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;

    modal.innerHTML = `
        <div style="background: white; width: 100%; max-width: 500px; border-radius: 1.5rem 1.5rem 0 0; display: flex; flex-direction: column; height: 85vh; margin: 0 auto; box-shadow: 0 -5px 40px rgba(0,0,0,0.16); position: relative; overflow: hidden;">
            <div style="padding: 1.25rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.2); display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #FF9933, #FFB366); color: white;">
                <div style="display: flex; align-items: center;">
                    <img src="logo.jpg" class="mitra-header-avatar" alt="Mitra">
                    <div style="display: flex; flex-direction: column;">
                        <h3 data-i18n="mitra-title" style="margin: 0; font-size: 1.2rem; font-weight: 700; letter-spacing: 0.5px;">JanSaarthi Mitra</h3>
                        <span data-i18n="mitra-subtitle" style="opacity: 0.9; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">Your Digital Friend</span>
                    </div>
                </div>
                <button id="closeChatBtn" style="background: rgba(255,255,255,0.2); border: none; width: 32px; height: 32px; border-radius: 50%; font-size: 1rem; cursor: pointer; color: white; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">✕</button>
            </div>
            
            <div id="chatMessages" style="flex: 1; overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; scroll-behavior: smooth; background: #fafafa;">
                <!-- Messages injected via JS -->
            </div>
            
            <!-- Voice Wave Display -->
            <div id="voiceWave" class="voice-wave-container">
                <div class="wave-bar"></div>
                <div class="wave-bar"></div>
                <div class="wave-bar"></div>
                <div class="wave-bar"></div>
                <div class="wave-bar"></div>
                <span data-i18n="mitra-listening" style="font-size: 0.75rem; color: #FF9933; font-weight: 700; margin-left: 10px;">LISTENING...</span>
            </div>

            <!-- Suggestion Chips Area -->
            <div id="suggestionArea" style="padding: 0 1.5rem 1rem 1.5rem;">
                <div class="suggestion-chips-container" id="suggestionChips">
                    <!-- Chips injected based on role -->
                </div>
            </div>
            
            <div style="padding: 1rem 1.5rem 1.5rem 1.5rem; border-top: 1px solid #e2e8f0; background: white;">
                <div style="display: flex; gap: 0.75rem; align-items: center;">
                     <button id="micBtn" class="mic-guidance" style="background: #ef4444; color: white; border: none; padding: 0.75rem; border-radius: 50%; width: 55px; height: 55px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);">
                        <i class="fas fa-microphone fa-lg"></i>
                    </button>
                    <div style="flex: 1; position: relative;">
                        <input type="text" id="aiInput" data-i18n="mitra-placeholder" placeholder="Type or tap the Mic..." style="width: 100%; padding: 0.85rem 1.25rem; border: 2px solid #e2e8f0; border-radius: 2rem; font-size: 1rem; outline: none; transition: border-color 0.2s;">
                    </div>
                    <button id="sendBtn" style="background: #3b82f6; color: white; border: none; padding: 0.75rem; border-radius: 50%; width: 50px; height: 50px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
                <div style="display: flex; justify-content: space-between; margin-top: 1rem; align-items: center;">
                    <div style="display: flex; gap: 10px;">
                        <button id="langBtn" class="lang-flag-btn">
                            <i class="fas fa-globe"></i> <span>English</span>
                        </button>
                        <button id="speakerBtn" style="background: #f1f5f9; border: none; color: #475569; width: 36px; height: 36px; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-volume-up"></i>
                        </button>
                    </div>
                    <span style="font-size: 0.7rem; color: #94a3b8; font-weight: 600;">Powered by JanSaarthi AI</span>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const input = document.getElementById('aiInput');
    const sendBtn = document.getElementById('sendBtn');
    const langBtn = document.getElementById('langBtn');
    const micBtn = document.getElementById('micBtn');
    const messagesDiv = document.getElementById('chatMessages');
    const closeChatBtn = document.getElementById('closeChatBtn');

    // Voice Toggle State (Handled globally via window.isVoiceForcedOff)
    if (typeof window.isVoiceForcedOff === 'undefined') window.isVoiceForcedOff = false;

    // -----------------------------------------------------------------
    // NEW Mitra Enhancements: Suggestion Chips, Voice Waves, & Flags
    // -----------------------------------------------------------------
    const voiceWave = document.getElementById('voiceWave');
    const chipContainer = document.getElementById('suggestionChips');

    function renderSuggestionChips() {
        chipContainer.innerHTML = '';
        const currentLang = localStorage.getItem('preferredLang') || 'en';
        const t = (key) => (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang][key]) ? translations[currentLang][key] : key;

        const suggestions = {
            student: [
                { icon: 'graduation-cap', text: t('mitra-chip-scholarships'), query: 'Tell me about scholarships' },
                { icon: 'book', text: t('mitra-chip-exams'), query: 'JEE exam details' },
                { icon: 'map-marked-alt', text: t('mitra-chip-career'), query: 'Suggest a career path' }
            ],
            farmer: [
                { icon: 'hand-holding-usd', text: t('mitra-chip-subsidies'), query: 'Tell me about subsidy' },
                { icon: 'seedling', text: t('mitra-chip-crops'), query: 'What crops should I grow?' },
                { icon: 'cloud-sun', text: t('mitra-chip-weather'), query: 'What is the weather today?' }
            ],
            jobseeker: [
                { icon: 'briefcase', text: t('mitra-chip-jobs'), query: 'Find government jobs' },
                { icon: 'file-alt', text: t('mitra-chip-resume'), query: 'How to build a resume' },
                { icon: 'user-tie', text: t('mitra-chip-interviews'), query: 'Interview preparation tips' }
            ]
        };

        const roleSuggestions = suggestions[userRole.toLowerCase()] || suggestions.student;
        const suggestionQueries = {
            'mitra-chip-scholarships': t('q-scholarships'),
            'mitra-chip-exams': t('q-exams'),
            'mitra-chip-career': t('q-career'),
            'mitra-chip-subsidies': t('q-subsidies'),
            'mitra-chip-crops': t('q-crops'),
            'mitra-chip-weather': t('q-weather'),
            'mitra-chip-jobs': t('q-jobs'),
            'mitra-chip-resume': t('q-resume'),
            'mitra-chip-interviews': t('q-interviews')
        };

        roleSuggestions.forEach(s => {
            const chip = document.createElement('div');
            chip.className = 'suggestion-chip';
            chip.innerHTML = `<i class="fas fa-${s.icon}"></i> <span>${s.text}</span>`;

            // Map the chip label back to its translation key to find the query
            let queryKey = '';
            for (let key in suggestions) {
                const found = suggestions[key].find(item => item.text === s.text);
                if (found) {
                    // This is a bit hacky, but since we know the keys:
                    if (s.text === t('mitra-chip-scholarships')) queryKey = 'mitra-chip-scholarships';
                    if (s.text === t('mitra-chip-exams')) queryKey = 'mitra-chip-exams';
                    if (s.text === t('mitra-chip-career')) queryKey = 'mitra-chip-career';
                    if (s.text === t('mitra-chip-subsidies')) queryKey = 'mitra-chip-subsidies';
                    if (s.text === t('mitra-chip-crops')) queryKey = 'mitra-chip-crops';
                    if (s.text === t('mitra-chip-weather')) queryKey = 'mitra-chip-weather';
                    if (s.text === t('mitra-chip-jobs')) queryKey = 'mitra-chip-jobs';
                    if (s.text === t('mitra-chip-resume')) queryKey = 'mitra-chip-resume';
                    if (s.text === t('mitra-chip-interviews')) queryKey = 'mitra-chip-interviews';
                }
            }

            chip.onclick = () => {
                input.value = suggestionQueries[queryKey] || s.query;
                sendMessage();
            };
            chipContainer.appendChild(chip);
        });
    }

    renderSuggestionChips();

    // 2. Flags & Language Support
    const langNames = { 'en': 'English', 'te': 'Telugu', 'hi': 'Hindi' };
    let currentLang = localStorage.getItem('preferredLang') || 'en';

    function updateLangUI() {
        const span = langBtn.querySelector('span');
        if (span) span.innerText = langNames[currentLang];
        langBtn.querySelector('i').className = 'fas fa-globe'; // Reset to globe or specific flag icons

        // Update global site language
        if (typeof window.applyTranslations === 'function') {
            window.applyTranslations(currentLang);
        } else {
            localStorage.setItem('preferredLang', currentLang);
        }
        renderSuggestionChips();
    }
    updateLangUI();

    langBtn.addEventListener('click', () => {
        if (currentLang === 'en') { currentLang = 'te'; }
        else if (currentLang === 'te') { currentLang = 'hi'; }
        else { currentLang = 'en'; }

        updateLangUI();

        // Visual feedback pulse
        langBtn.style.borderColor = '#3b82f6';
        setTimeout(() => langBtn.style.borderColor = '#e2e8f0', 300);

        showToast(`Switched to ${langNames[currentLang]}`, 'info');
    });

    speakerBtn.addEventListener('click', () => {
        window.isVoiceForcedOff = !window.isVoiceForcedOff;
        if (window.isVoiceForcedOff) {
            speechSynthesis.cancel();
            speakerBtn.innerHTML = '<i class="fas fa-volume-mute" style="color: #ef4444;"></i>';
            speakerBtn.title = "Voice Muted";
        } else {
            speakerBtn.innerHTML = '<i class="fas fa-volume-up" style="color: #22c55e;"></i>';
            speakerBtn.title = t('btn-voice-active') || "Voice Active";
        }
    });

    // Voice Cleanup on Modal Close
    closeChatBtn.addEventListener('click', () => {
        speechSynthesis.cancel();
        if (recognition) recognition.stop();
        modal.remove();
    });

    // Voice Input Logic
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        micBtn.addEventListener('click', () => {
            if (micBtn.classList.contains('listening')) {
                recognition.stop();
                // State reset handled in onend
            } else {
                // RULE: Stop any current speech immediately
                speechSynthesis.cancel();

                // Set lang based on current preference
                recognition.lang = currentLang === 'te' ? 'te-IN' : currentLang === 'hi' ? 'hi-IN' : 'en-IN';
                recognition.start();

                // Visual Update
                micBtn.classList.add('listening');
                micBtn.style.background = '#ef4444';
                micBtn.style.color = 'white';
                micBtn.innerHTML = '<i class="fas fa-stop"></i>';
                input.placeholder = "Listening...";
                voiceWave.classList.add('active'); // Start waves
            }
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            input.value = transcript;
            sendMessage(); // Auto-send on voice end
        };

        recognition.onend = () => {
            micBtn.classList.remove('listening');
            micBtn.style.background = '#ef4444'; // Keep primary color
            micBtn.innerHTML = '<i class="fas fa-microphone fa-lg"></i>';
            input.placeholder = "Type or tap the Mic...";
            voiceWave.classList.remove('active'); // Stop waves
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);
            showToast("Voice input error. Please try typing.", "error");
            micBtn.classList.remove('listening');
            micBtn.style.background = '#ef4444'; // Consistent Mitra Red
            micBtn.innerHTML = '<i class="fas fa-microphone fa-lg"></i>';
            voiceWave.classList.remove('active');
        };
    } else {
        micBtn.style.display = 'none';
    }

    // Run Bootstrap if not done
    if (!isBootstrapComplete) {
        runBootstrapSequence(messagesDiv);
    } else {
        addMessageToChat(messagesDiv, 'ai', `Hi ${userData.fullName ? userData.fullName.split(' ')[0] : 'Role'}! I am ready to help.`);
    }

    function sendMessage() {
        const message = input.value.trim();
        if (!message) return;

        addMessageToChat(messagesDiv, 'user', message);
        input.value = '';

        // Generate Enhanced AI Response
        generateEnhancedAIResponse(userRole, message, currentLang, userData)
            .then(response => {
                addMessageToChat(messagesDiv, 'ai', response);
                speakResponse(response, currentLang, userRole);
            });
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    input.focus();
}

function addMessageToChat(container, sender, text) {
    const msgDiv = document.createElement('div');
    const isUser = sender === 'user';

    msgDiv.style.cssText = `
        background: ${isUser ? '#FF9933' : '#f1f5f9'};
        color: ${isUser ? 'white' : '#1e293b'};
        padding: 1rem;
        border-radius: 1rem;
        max-width: 85%;
        margin-left: ${isUser ? 'auto' : '0'};
        border-bottom-${isUser ? 'right' : 'left'}-radius: 0.2rem;
        white-space: pre-wrap;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        font-size: 0.95rem;
        line-height: 1.5;
        opacity: 0;
        transform: translateY(10px);
        animation: msgSlideIn 0.3s forwards;
    `;

    // Ensure link in message are clickable if any (Mock links)
    const linkedText = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" style="color: ${isUser ? "white" : "#3b82f6"}; text-decoration: underline;">$1</a>');
    msgDiv.innerHTML = linkedText.replace(/\n/g, '<br>');

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

// Add animation style to head
const msgStyle = document.createElement('style');
msgStyle.innerHTML = `@keyframes msgSlideIn { to { opacity: 1; transform: translateY(0); } }`;
document.head.appendChild(msgStyle);

function runBootstrapSequence(container) {
    // Using the text from PROMPTS indirectly to show system check
    const steps = [
        { text: "Initializing JAN-SAARTHI System...", delay: 200 },
        { text: "Checking Voice Modules... [ENABLED]", delay: 800 },
        { text: "Connecting to Gemini Knowledge Base... [CONNECTED]", delay: 1400 },
        { text: "Verifying User Role & Context... [VERIFIED]", delay: 2000 },
        { text: PROMPTS.BOOTSTRAP.split('"')[1], delay: 2800 } // "SYSTEM READY..."
    ];

    let totalDelay = 0;

    const sysStyle = "font-family: 'Courier New', monospace; font-size: 0.8rem; color: #16a34a; background: #dcfce7; padding: 0.5rem; border-radius: 0.25rem; width: fit-content; margin-bottom: 0.5rem; border: 1px solid #bbf7d0;";

    steps.forEach((step, index) => {
        setTimeout(() => {
            if (index === steps.length - 1) {
                // Final Ready Message
                isBootstrapComplete = true;
                const userRole = localStorage.getItem('userRole') || 'student';
                addMessageToChat(container, 'ai', `SYSTEM ONLINE.\nActive Module: ${userRole.toUpperCase()}\n\nHow can I assist you today?`);
                speakResponse("System Ready. How can I help you?", 'en', userRole);
            } else {
                const msgDiv = document.createElement('div');
                msgDiv.style.cssText = sysStyle;
                msgDiv.innerText = `> ${step.text}`;
                container.appendChild(msgDiv);
                container.scrollTop = container.scrollHeight;
            }
        }, totalDelay);
        totalDelay += step.delay;
    });
}

function initializeAIChat() {
    setTimeout(() => {
        document.querySelectorAll('button').forEach(btn => {
            if (btn.textContent.includes('Chat') || btn.textContent.includes('AI') || btn.textContent.includes('Assistant')) {
                btn.addEventListener('click', openAIChat);
            }
        });
    }, 500);
}

// ===== PROMPT ENGINEERING & GEMINI MOCK =====
async function generateEnhancedAIResponse(role, userQuery, lang, userData) {
    // 1. Construct the Full Engineered Prompt (Log to Console)
    const systemPrompt = PROMPTS.MASTER_SYSTEM;
    const rolePrompt = PROMPTS.ROLES[role.toLowerCase()] || PROMPTS.ROLES.student;

    let context = PROMPTS.USER_CONTEXT_TEMPLATE
        .replace('{{role}}', role)
        .replace('{{language}}', lang)
        .replace('{{state}}', userData.state || 'Unknown')
        .replace('{{specificDetails}}', userData.interests || userData.crop || userData.education || 'Not set')
        .replace('{{info}}', 'User is logged in via Web Dashboard');

    const fullPromptChain = `
=== SYSTEM START ===
${systemPrompt}

${rolePrompt}

${PROMPTS.LANGUAGE_RULE}

${PROMPTS.VOICE_OUTPUT}

${context}

USER QUERY: "${userQuery}"
=== SYSTEM END ===
    `;

    console.log("%c [JAN-SAARTHI] PROMPT CHAIN GENERATED: ", "background: #222; color: #bada55", fullPromptChain);

    // 2. Local Knowledge Lookup (Fast Path)
    const localResponse = getLocalResponse(role, userQuery, lang);
    if (localResponse) {
        return localResponse;
    }

    // 3. Real AI (Bedrock) Implementation
    try {
        const response = await advancedApi.askAI(userQuery, role, lang, userData);
        return response;
    } catch (e) {
        console.warn("[JAN-SAARTHI] AI Error. Falling back to localized knowledge...");
        return new Promise(resolve => {
            setTimeout(() => {
                const fallback = (typeof translations !== 'undefined' && translations[lang] && translations[lang]['ai-fallback-msg'])
                    ? translations[lang]['ai-fallback-msg']
                    : `I'm JanSaarthi Mitra. I encountered a temporary connection issue, but I'm here to help!`;
                resolve(fallback);
            }, 1000);
        });
    }
}

function getLocalResponse(role, userQuery, lang = 'en') {
    const roleResponses = AI_RESPONSES[role] || AI_RESPONSES.student;
    const lowerQuery = userQuery.toLowerCase();

    // Check for specific keywords
    for (let keyword in roleResponses.keywords) {
        if (lowerQuery.includes(keyword)) {
            const respObj = roleResponses.keywords[keyword];
            return respObj[lang] || respObj['en'];
        }
    }

    // If asking "How does this work?", return the defense line
    if (lowerQuery.includes('how does') && lowerQuery.includes('work')) {
        return PROMPTS.DEFENSE;
    }

    return null; // Return null to trigger Gemini Fallback
}

// ===== TEXT TO SPEECH ENGINE =====
async function speakResponse(text, lang, role) {
    if (window.isVoiceForcedOff) return;

    // RULE 1: Try Amazon Polly for High-Quality Native Voice (Crucial for Telugu)
    if (window.pollyService) {
        console.log(`[Mitra] Generating Polly speech for ${lang}...`);
        const success = await window.pollyService.speak(text, lang);
        if (success) return; // Polly worked, stop here
    }

    // RULE 2: Fallback to Browser Synthesis if Polly fails or is unavailable
    if (!window.speechSynthesis) return;
    console.log(`[Mitra] Polly unavailable. Falling back to native synthesis.`);

    window.speechSynthesis.cancel();

    const cleanText = text.replace(/[*#-]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Set Language Code
    const langCode = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.lang = langCode;

    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    let voices = window.speechSynthesis.getVoices();

    if (voices.length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
            speakResponse(text, lang, role);
        };
        return;
    }

    const femaleKeywords = ['female', 'woman', 'girl', 'zira', 'samantha', 'google us english', 'google uk english female', 'swara', 'vani', 'telugu'];

    const findVoice = (code) => {
        // 1. Exact match + Female preference
        let match = voices.find(v => (v.lang === code || v.lang === code.replace('-', '_')) &&
            femaleKeywords.some(k => v.name.toLowerCase().includes(k)));
        if (match) return match;

        // 2. Exact match any gender
        match = voices.find(v => v.lang === code || v.lang === code.replace('-', '_'));
        if (match) return match;

        // 3. Partial match (e.g., 'te' in 'te-IN')
        match = voices.find(v => v.lang.startsWith(code.split('-')[0]) || v.name.toLowerCase().includes('telugu'));
        if (match) return match;

        return null;
    };

    let selectedVoice = findVoice(langCode);

    // Fallback if Telugu/Hindi is completely missing from system
    if (!selectedVoice && (lang === 'te' || lang === 'hi')) {
        console.warn(`[Mitra] No native voice for ${lang}. Falling back to English with accent.`);
        selectedVoice = voices.find(v => v.lang.startsWith('en') && femaleKeywords.some(k => v.name.toLowerCase().includes(k)));
    }

    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    window.speechSynthesis.speak(utterance);
}

// ===== 17. REGISTRATION FUNCTIONALITY =====
function initializeRegistration() {
    const form = document.getElementById('registerForm');
    const roleCards = document.querySelectorAll('.role-card');
    let selectedRole = '';

    roleCards.forEach(card => {
        card.addEventListener('click', function () {
            roleCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            selectedRole = this.dataset.role;

            const roleInput = document.getElementById('userRole');
            if (roleInput) {
                roleInput.value = selectedRole;
            }
            showToast(`${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} role selected!`, 'success');
        });
    });

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            clearFormErrors();

            if (validateForm()) {
                const formData = {
                    fullName: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    role: selectedRole,
                    skills: document.getElementById('skills').value,
                    interests: document.getElementById('interests').value,
                    language: document.getElementById('language').value,
                    state: document.getElementById('state').value,
                    district: document.getElementById('district').value,
                    registeredDate: new Date().toISOString()
                };

                localStorage.setItem('saffronSpiritUser', JSON.stringify(formData));
                localStorage.setItem('userRole', selectedRole);

                showToast('✓ Registration successful! Welcome to JansAarthi.', 'success');
                setTimeout(() => {
                    redirectToDashboard(selectedRole);
                }, 1500);
            }
        });
    }
}

function redirectToDashboard(role) {
    const dashboardMap = {
        'student': 'student-dashboard.html',
        'farmer': 'farmer-dashboard.html',
        'jobseeker': 'jobseeker-dashboard.html'
    };

    const dashboardPage = dashboardMap[role.toLowerCase()];
    if (dashboardPage) {
        window.location.href = dashboardPage;
    }
}

function clearFormErrors() {
    const errors = document.querySelectorAll('.form-error, .field-error');
    errors.forEach(error => error.remove());

    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.classList.remove('error');
        input.style.borderColor = '';
        input.style.borderWidth = '';
    });
}

// ===== 18. DASHBOARD FUNCTIONALITY =====
function initializeDashboard() {
    try { advancedApi.trackEvent('dashboard_view', { role: localStorage.getItem('userRole') }); } catch (e) { }
    try { if (window.updateGamificationUI) window.updateGamificationUI(); } catch (e) { }


    const userData = JSON.parse(localStorage.getItem('saffronSpiritUser'));

    if (!userData) {
        window.location.href = 'register.html';
        return;
    }

    personalizeDashboard(userData);
    initializeScholarshipFilters();
    initializeSeasonTabs();
    initializeBookmarks();
    initializeAIChatButton();
    initializeSearch(localStorage.getItem('userRole'));
    initializeAdvancedSearch();
}

function initializeAdvancedSearch() {
    const filters = {
        category: document.getElementById('jobCategory'),
        location: document.getElementById('jobLocation'),
        experience: document.getElementById('jobExperience'),
        salary: document.getElementById('jobSalary')
    };

    if (!filters.category) return; // Not on jobseeker dashboard or elements missing

    // Add event listeners to all filters
    Object.values(filters).forEach(filter => {
        if (filter) {
            filter.addEventListener('change', filterJobs);
        }
    });

    function filterJobs() {
        const selectedValues = {
            category: filters.category.value,
            location: filters.location.value,
            experience: filters.experience.value,
            salary: filters.salary.value
        };

        const jobItems = document.querySelectorAll('.job-item, .job-card, .job-card-compact');
        let count = 0;

        jobItems.forEach(job => {
            const jobData = {
                category: job.getAttribute('data-category') || 'all',
                location: job.getAttribute('data-location') || 'all',
                experience: job.getAttribute('data-experience') || 'all',
                salary: job.getAttribute('data-salary') || 'all'
            };

            const matches = {
                category: selectedValues.category === 'all' || jobData.category === selectedValues.category,
                location: selectedValues.location === 'all' || jobData.location === selectedValues.location || jobData.location === 'all',
                experience: selectedValues.experience === 'all' || jobData.experience === selectedValues.experience,
                salary: selectedValues.salary === 'any' || jobData.salary === selectedValues.salary
            };

            if (matches.category && matches.location && matches.experience && matches.salary) {
                job.style.display = '';
                job.style.opacity = '1';
                job.style.transform = 'translateY(0)';
                count++;
            } else {
                job.style.opacity = '0';
                job.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    if (job.style.opacity === '0') {
                        job.style.display = 'none';
                    }
                }, 300);
            }
        });

        if (typeof showToast === 'function' && count > 0) {
            showToast(`Found ${count} matching jobs`, 'success');
        } else if (typeof showToast === 'function') {
            showToast(`No matching jobs found`, 'info');
        }
    }
}

function personalizeDashboard(userData) {
    if (!userData) return;

    const userName = document.getElementById('userName');
    const userNameHero = document.getElementById('userNameHero');
    const userRoleBadge = document.querySelector('.hero-badge');

    if (userName) {
        userName.textContent = userData.fullName.split(' ')[0];
    }

    if (userNameHero) {
        userNameHero.textContent = userData.fullName.split(' ')[0];
    }

    if (userRoleBadge && userData.role) {
        userRoleBadge.innerHTML = `<i class="fas fa-${getRoleIcon(userData.role)}"></i> ${capitalizeFirstLetter(userData.role)} Dashboard`;
    }

    // New profile summary fields
    const userLocation = document.getElementById('userLocation');
    const userSkills = document.getElementById('userSkills');
    const userInterests = document.getElementById('userInterests');
    const userEducation = document.getElementById('userEducation');

    if (userLocation && (userData.state || userData.district)) {
        userLocation.textContent = `${userData.district || ''}, ${userData.state || ''}`;
    }

    if (userEducation && userData.education) {
        userEducation.textContent = userData.education;
    } else if (userEducation && userData.role === 'student') {
        userEducation.textContent = userData.class || 'Not specified';
    }

    if (userSkills && userData.skills) {
        userSkills.textContent = userData.skills;
    }

    if (userInterests && userData.interests) {
        userInterests.textContent = userData.interests;
    }
}

function getRoleIcon(role) {
    const icons = {
        'student': 'graduation-cap',
        'farmer': 'seedling',
        'jobseeker': 'briefcase'
    };
    return icons[role] || 'user';
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// ===== 19. SCHOLARSHIP FILTERS =====
function initializeScholarshipFilters() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const scholarshipItems = document.querySelectorAll('.scholarship-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (categoryTabs.length > 0) {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function (e) {
                e.preventDefault();
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                const category = this.dataset.category;

                scholarshipItems.forEach(item => {
                    if (category === 'all' || item.dataset.category === category || item.dataset.category.includes(category)) {
                        item.style.display = 'flex';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;

                scholarshipItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'flex';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// ===== 20. SEASON TABS (Farmer Dashboard) =====
function initializeSeasonTabs() {
    const seasonTabs = document.querySelectorAll('.season-tab');
    const cropCards = document.querySelectorAll('.crop-card');

    if (seasonTabs.length === 0) {
        console.warn('No season tabs found');
        return;
    }

    // Function to filter and display crops
    function filterCropsBySeason(season) {
        cropCards.forEach(card => {
            const cardSeason = card.dataset.season;
            const isVisible = cardSeason === season;

            if (isVisible) {
                // Show card
                card.style.display = 'flex';
                // Trigger animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                // Hide card with animation
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // Set first tab as active and filter crops initially
    const firstTab = seasonTabs[0];
    if (firstTab) {
        firstTab.classList.add('active');
        const initialSeason = firstTab.dataset.season;

        cropCards.forEach(card => {
            const cardSeason = card.dataset.season;
            card.style.display = cardSeason === initialSeason ? 'flex' : 'none';
            card.style.opacity = cardSeason === initialSeason ? '1' : '0';
            card.style.transform = cardSeason === initialSeason ? 'translateY(0)' : 'translateY(10px)';
        });
    }

    // Add click event listeners to tabs
    seasonTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Remove active class from all tabs
            seasonTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');

            const season = this.dataset.season;
            filterCropsBySeason(season);

            // Show toast notification
            const seasonNames = {
                'kharif': 'Kharif (Monsoon)',
                'rabi': 'Rabi (Winter)',
                'zaid': 'Zaid (Summer)'
            };

            showToast(`Showing ${seasonNames[season] || season} crops`, 'info');
        });
    });
}

// ===== 21. SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== 22. ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.about-card, .serve-card, .feature-card, .scheme-card, .job-card, .crop-card, .soil-card, .pest-card, .equipment-card, .irrigation-card, .training-card, .community-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== 23. UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function logout() {
    localStorage.removeItem('saffronSpiritUser');
    localStorage.removeItem('userRole');
    window.location.href = 'index.html';
}

// Export functions for global use
window.logout = logout;
window.openBookmarksModal = openBookmarksModal;
window.removeBookmark = removeBookmark;
window.openOutcomesModal = openOutcomesModal;
window.openRecommendationsModal = openRecommendationsModal;
window.openAnalyticsDashboard = openAnalyticsDashboard;
// ===== 24. ACCESS CONTROL =====
// ===== 24. ACCESS CONTROL =====
function checkDashboardAccess() {
    const fullPath = window.location.pathname;
    const currentPage = fullPath.split('/').pop().toLowerCase();

    // Only check if we are on a dashboard page
    if (!currentPage.includes('dashboard')) {
        return;
    }

    let userRole = localStorage.getItem('userRole');

    // Fallback: try to parse user object if userRole is missing
    if (!userRole) {
        try {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                const userObj = JSON.parse(userStr);
                if (userObj && userObj.role) {
                    userRole = userObj.role;
                    localStorage.setItem('userRole', userRole); // Sync
                }
            }
        } catch (e) {
            console.error('[RBAC] Error parsing user object:', e);
        }
    }

    if (!userRole) {
        window.location.href = 'register.html';
        return;
    }

    const dashboardMap = {
        'student': 'student-dashboard.html',
        'farmer': 'farmer-dashboard.html',
        'jobseeker': 'jobseeker-dashboard.html'
    };

    const normalizedRole = userRole.toLowerCase().trim();
    const targetDashboard = dashboardMap[normalizedRole];

    // Strict Check: The current page MUST be the user's assigned dashboard
    if (!fullPath.toLowerCase().endsWith(targetDashboard)) {
        console.warn(`[RBAC] Unauthorized access in script.js! Redirecting to register.`);
        window.location.href = 'register.html';
    } else {
        console.log('[RBAC] Access granted (script.js check)!');
    }
}

function logoutAndRegister() {
    localStorage.removeItem('saffronSpiritUser');
    localStorage.removeItem('userRole');
    window.location.href = 'register.html';
}

window.logoutAndRegister = logoutAndRegister;


// ===== GAMIFICATION UI =====
async function updateGamificationUI() {
    try {
        const stats = await advancedApi.getUserStats();
        // Update Navbar
        const lvlEl = document.getElementById('navUserLevel');
        const ptsEl = document.getElementById('navUserPoints');
        if (lvlEl) lvlEl.textContent = `Lvl ${stats.level}`;
        if (ptsEl) ptsEl.textContent = `${stats.points} XP`;
    } catch (e) { console.error('Gamification UI update failed', e); }
}

async function openGamificationModal() {
    const stats = await advancedApi.getUserStats();
    const badges = await advancedApi.getUserBadges();
    const progress = await advancedApi.getProgress();

    const modal = document.createElement('div');
    modal.id = 'gamificationModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    let badgeHTML = badges.map(b => `
        <div style="text-align: center; opacity: ${b.unlocked ? 1 : 0.5}; transform: ${b.unlocked ? 'scale(1)' : 'scale(0.9)'}">
            <div style="font-size: 2.5rem; margin-bottom: 0.5rem; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));">
                ${b.icon}
            </div>
            <div style="font-weight: 600; font-size: 0.9rem; color: #1e293b;">${b.name}</div>
            <div style="font-size: 0.75rem; color: #64748b;">${b.description}</div>
        </div>
    `).join('');

    const html = `
        <div style="background: white; border-radius: 1.5rem; width: 90%; max-width: 500px; padding: 2rem; position: relative; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);">
            <button onclick="document.getElementById('gamificationModal').remove()" style="position: absolute; top: 1rem; right: 1rem; background: #f1f5f9; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #64748b;">✕</button>
            
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="display: inline-block; background: linear-gradient(135deg, #FFD700, #FFA500); padding: 1rem; border-radius: 50%; box-shadow: 0 10px 15px -3px rgba(255, 165, 0, 0.3); margin-bottom: 1rem;">
                    <i class="fas fa-crown" style="font-size: 2.5rem; color: white;"></i>
                </div>
                <h2 style="margin: 0; color: #0f172a; font-size: 1.8rem;">Level ${stats.level} Achiever</h2>
                <p style="color: #64748b; margin-top: 0.5rem;">You have earned <strong>${stats.points} XP</strong></p>
            </div>

            <div style="margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600; color: #475569; margin-bottom: 0.5rem;">
                    <span>Progress to Level ${stats.level + 1}</span>
                    <span>${Math.round(progress)}%</span>
                </div>
                <div style="height: 12px; background: #f1f5f9; border-radius: 6px; overflow: hidden;">
                    <div style="height: 100%; width: ${progress}%; background: linear-gradient(90deg, #3b82f6, #06b6d4); border-radius: 6px; transition: width 1s ease;"></div>
                </div>
            </div>

            <h3 style="font-size: 1.1rem; color: #334155; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid #e2e8f0;">Badges & Achievements</h3>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
                ${badgeHTML}
            </div>

            <button onclick="document.getElementById('gamificationModal').remove()" style="width: 100%; margin-top: 2rem; padding: 0.875rem; background: #0f172a; color: white; border: none; border-radius: 0.75rem; font-weight: 600; cursor: pointer; transition: background 0.2s;">Keep it up!</button>
        </div>
    `;

    modal.innerHTML = html;
    document.body.appendChild(modal);
}

// Make global
window.updateGamificationUI = updateGamificationUI;
window.openGamificationModal = openGamificationModal;
// ===== 14. DIFFERENTIATION FEATURES (PHASE 8) =====

// Voice Search (STT) using Web Speech API
function startVoiceSearch() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        showToast('Speech recognition not supported in this browser', 'error');
        return;
    }

    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = document.documentElement.lang === 'hi' ? 'hi-IN' : (document.documentElement.lang === 'te' ? 'te-IN' : 'en-IN');
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    showToast('Listening...', 'info', 2000);

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const searchInput = document.querySelector('input[type="text"][placeholder*="Search"]');
        if (searchInput) {
            searchInput.value = transcript;
            searchInput.dispatchEvent(new Event('input'));
            showToast(`Searching for: "${transcript}"`, 'success');
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        showToast('Voice search failed', 'error');
    };

    recognition.start();
}

// Accessibility Mode (High Contrast)
function toggleAccessibilityMode() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('highContrast', isHighContrast);
    showToast(isHighContrast ? 'High Contrast Mode Enabled' : 'Standard Mode Enabled', 'info');
}

// Initialize accessibility on load
(function initAccessibility() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
})();

// Add high-contrast styles
const accessibilityStyles = document.createElement('style');
accessibilityStyles.textContent = `
    .high-contrast {
        background: #000 !important;
        color: #fff !important;
    }
    .high-contrast .navbar, .high-contrast .sidebar, .high-contrast .card {
        background: #000 !important;
        border: 2px solid #fff !important;
        color: #fff !important;
    }
    .high-contrast button, .high-contrast .btn {
        background: #fff !important;
        color: #000 !important;
        font-weight: bold !important;
    }
    .high-contrast a {
        color: #ffff00 !important;
        text-decoration: underline !important;
    }
`;
document.head.appendChild(accessibilityStyles);

// Export for use in HTML
window.startVoiceSearch = startVoiceSearch;
window.toggleAccessibilityMode = toggleAccessibilityMode;
