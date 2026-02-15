// ===================================
// JansAarthi - Demo Mode Initialization
// Auto-loads demo profiles based on the current dashboard
// ====================================

/**
 * Detect current role from page URL
 */
function getCurrentRole() {
    const path = window.location.pathname;
    if (path.includes('student-dashboard')) return 'student';
    if (path.includes('farmer-dashboard')) return 'farmer';
    if (path.includes('jobseeker-dashboard')) return 'jobseeker';
    return null;
}

/**
 * Load demo profile for the current role
 */
function loadDemoProfile() {
    const role = getCurrentRole();
    if (!role) return;

    const profile = window.DEMO_PROFILES[role];
    if (!profile) {
        console.warn('No demo profile found for role:', role);
        return;
    }

    console.log('🚀 Loading demo profile for:', role, profile);

    // Auto-populate based on role
    if (role === 'student') {
        loadStudentProfile(profile);
    } else if (role === 'farmer') {
        loadFarmerProfile(profile);
    } else if (role === 'jobseeker') {
        loadJobSeekerProfile(profile);
    }
}

/**
 * Load student profile into UI
 */
function loadStudentProfile(profile) {
    // Update name in hero section
    const userName = document.getElementById('userNameHero');
    if (userName) userName.textContent = profile.name;

    // Update education
    const userEducation = document.getElementById('userEducation');
    if (userEducation) userEducation.textContent = `${profile.education}, ${profile.year}`;

    // Update interests
    const userInterests = document.getElementById('userInterests');
    if (userInterests) userInterests.textContent = profile.interests.join(', ');

    // Store in localStorage for other scripts
    localStorage.setItem('demoProfile', JSON.stringify(profile));
    localStorage.setItem('userRole', 'student');
}

/**
 * Load farmer profile into UI
 */
function loadFarmerProfile(profile) {
    // Update name
    const userName = document.getElementById('userNameHero');
    if (userName) userName.textContent = profile.name;

    // Update land size
    const landSize = document.getElementById('userLandSize');
    if (landSize) landSize.textContent = `${profile.landSize} Acres`;

    // Update crop type
    const cropType = document.getElementById('userCropType');
    if (cropType) cropType.textContent = profile.crop;

    // Update soil type
    const soilType = document.getElementById('userSoilType');
    if (soilType) soilType.textContent = profile.soilType;

    // Update location
    const location = document.getElementById('userLocation');
    if (location) location.textContent = `${profile.village}, ${profile.district}`;

    localStorage.setItem('demoProfile', JSON.stringify(profile));
    localStorage.setItem('userRole', 'farmer');
}

/**
 * Load job seeker profile into UI
 */
function loadJobSeekerProfile(profile) {
    // Update name
    const userName = document.getElementById('userNameHero');
    if (userName) userName.textContent = profile.name;

    // Update education
    const userEducation = document.getElementById('userEducation');
    if (userEducation) userEducation.textContent = profile.education;

    // Update interests/skills
    const userInterests = document.getElementById('userInterests');
    if (userInterests) userInterests.textContent = profile.skills.join(', ');

    localStorage.setItem('demoProfile', JSON.stringify(profile));
    localStorage.setItem('userRole', 'jobseeker');
}

/**
 * Add demo mode banner to dashboards
 */
function addDemoModeBanner() {
    const role = getCurrentRole();
    if (!role) return;

    // Check if banner already exists
    if (document.querySelector('.demo-mode-banner')) return;

    const banner = document.createElement('div');
    banner.className = 'demo-mode-banner';
    banner.innerHTML = `
        <div class="demo-banner-content">
            🚀 <strong>Demo Mode</strong> – Hackathon Version | 
            <span class="demo-profile-indicator">Profile: ${window.DEMO_PROFILES[role].name}</span>
        </div>
    `;

    // Insert at the top of the page
    document.body.insertBefore(banner, document.body.firstChild);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .demo-mode-banner {
            position: sticky;
            top: 0;
            z-index: 9999;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 0.75rem 1rem;
            font-size: 0.9rem;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            animation: slideDown 0.5s ease-out;
        }
        
        .demo-banner-content {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .demo-profile-indicator {
            background: rgba(255,255,255,0.2);
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-weight: 600;
        }
        
        @keyframes slideDown {
            from {
                transform: translateY(-100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @media (max-width: 768px) {
            .demo-mode-banner {
                font-size: 0.8rem;
                padding: 0.5rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== AUTO-INITIALIZE ON LOAD =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        loadDemoProfile();
        addDemoModeBanner();
    });
} else {
    loadDemoProfile();
    addDemoModeBanner();
}

// Export for global access
window.loadDemoProfile = loadDemoProfile;
window.getCurrentRole = getCurrentRole;
