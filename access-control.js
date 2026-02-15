// ===================================
// JansAarthi - Role-Based Access Control
// This script MUST load before any other scripts
// to ensure unauthorized users are redirected immediately
// ====================================

(function () {
    'use strict';

    const fullPath = window.location.pathname;
    const currentPage = fullPath.split('/').pop().toLowerCase();

    // Only check if we are on a dashboard page
    // Using simple substring check is robust
    if (!currentPage.includes('dashboard')) {
        return;
    }

    // Attempt to get role from multiple sources
    let userRole = localStorage.getItem('userRole');

    // Fallback: try to parse user object
    if (!userRole) {
        try {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                const userObj = JSON.parse(userStr);
                if (userObj && userObj.role) {
                    userRole = userObj.role;
                    // Heal the missing key for other scripts
                    localStorage.setItem('userRole', userRole);
                }
            }
        } catch (e) {
            console.error('[RBAC] Error parsing user object:', e);
        }
    }

    // Also check "saffronSpiritUser" key as seen in script.js (Legacy support)
    if (!userRole) {
        try {
            const saffronUserStr = localStorage.getItem('saffronSpiritUser');
            if (saffronUserStr) {
                const saffronUser = JSON.parse(saffronUserStr);
                if (saffronUser && saffronUser.role) {
                    userRole = saffronUser.role;
                }
            }
        } catch (e) { console.error('[RBAC] Error parsing saffronSpiritUser:', e); }
    }

    // If still no role, they are unauthorized to be on ANY dashboard
    if (!userRole) {
        window.location.replace('register.html');
        return;
    }

    const dashboardMap = {
        'student': 'student-dashboard.html',
        'farmer': 'farmer-dashboard.html',
        'jobseeker': 'jobseeker-dashboard.html'
    };

    const normalizedRole = userRole.toLowerCase().trim();
    const targetDashboard = dashboardMap[normalizedRole];

    // If role is valid but not in map (e.g. admin?), redirect to register for safety
    if (!targetDashboard) {
        window.location.replace('register.html');
        return;
    }

    // Strict Check: The current page MUST be the user's assigned dashboard
    // Use endsWith to ignore leading paths
    if (!fullPath.toLowerCase().endsWith(targetDashboard.toLowerCase())) {
        console.warn(`[RBAC] Unauthorized access! Role: ${normalizedRole} cannot access ${currentPage}`);
        // INSTANT REDIRECT - No delay
        window.location.replace('register.html');
    } else {
        // Access Granted
        console.log('[RBAC] Access granted!');
    }
})();
