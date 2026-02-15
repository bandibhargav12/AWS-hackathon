// ===================================
// JansAarthi - Gamification System
// XP tracking, levels, and achievements
// ====================================

class GamificationSystem {
    constructor() {
        this.userXP = parseInt(localStorage.getItem('userXP')) || 0;
        this.userLevel = this.calculateLevel(this.userXP);
        this.init();
    }

    init() {
        this.createXPBadge();
        this.updateXPDisplay();
        this.trackActions();
    }

    calculateLevel(xp) {
        if (xp >= 500) return 3;
        if (xp >= 250) return 2;
        return 1;
    }

    getLevelName(level) {
        const names = {
            1: 'Citizen',
            2: 'Empowered Citizen',
            3: 'Community Leader'
        };
        return names[level] || 'Citizen';
    }

    getXPForLevel(level) {
        const thresholds = { 1: 0, 2: 100, 3: 250, 4: 500 };
        return thresholds[level] || 0;
    }

    createXPBadge() {
        const navbar = document.querySelector('.nav-menu');
        if (!navbar) return;

        const xpBadge = document.createElement('li');
        xpBadge.className = 'nav-item xp-badge-item';
        xpBadge.innerHTML = `
            <div class="xp-badge" id="xpBadge" title="Your Progress">
                <i class="fas fa-trophy"></i>
                <span id="xpText">Lvl ${this.userLevel} | ${this.userXP} XP</span>
            </div>
        `;

        // Insert before profile dropdown
        const profileItem = navbar.querySelector('.nav-profile-right');
        if (profileItem) {
            navbar.insertBefore(xpBadge, profileItem);
        } else {
            navbar.appendChild(xpBadge);
        }

        // Add click handler to show details
        xpBadge.addEventListener('click', () => this.showXPModal());
    }

    updateXPDisplay() {
        const xpText = document.getElementById('xpText');
        if (xpText) {
            xpText.textContent = `Lvl ${this.userLevel} | ${this.userXP} XP`;
        }
    }

    addXP(amount, reason) {
        this.userXP += amount;
        localStorage.setItem('userXP', this.userXP);

        const oldLevel = this.userLevel;
        this.userLevel = this.calculateLevel(this.userXP);

        // Update display
        this.updateXPDisplay();

        // Show notification
        this.showXPNotification(amount, reason);

        // Check for level up
        if (this.userLevel > oldLevel) {
            this.showLevelUpNotification();
        }
    }

    showXPNotification(amount, reason) {
        const notification = document.createElement('div');
        notification.className = 'xp-notification';
        notification.innerHTML = `
            <i class="fas fa-star"></i>
            <span>+${amount} XP</span>
            <small>${reason}</small>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showLevelUpNotification() {
        const notification = document.createElement('div');
        notification.className = 'level-up-notification';
        notification.innerHTML = `
            <div class="level-up-content">
                <i class="fas fa-trophy"></i>
                <h3>Level Up!</h3>
                <p>You've reached Level ${this.userLevel}</p>
                <p class="level-name">${this.getLevelName(this.userLevel)}</p>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    showXPModal() {
        const modal = document.createElement('div');
        modal.className = 'xp-modal-overlay';

        const nextLevel = this.userLevel + 1;
        const nextLevelXP = this.getXPForLevel(nextLevel);
        const currentLevelXP = this.getXPForLevel(this.userLevel);
        const progress = ((this.userXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

        modal.innerHTML = `
            <div class="xp-modal-content">
                <button class="modal-close" onclick="this.closest('.xp-modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="xp-modal-header">
                    <i class="fas fa-trophy"></i>
                    <h2>Your Progress</h2>
                </div>

                <div class="xp-modal-body">
                    <div class="level-display">
                        <div class="level-circle">
                            <span class="level-number">${this.userLevel}</span>
                        </div>
                        <div class="level-info">
                            <h3>${this.getLevelName(this.userLevel)}</h3>
                            <p>${this.userXP} XP</p>
                        </div>
                    </div>

                    <div class="progress-section">
                        <div class="progress-header">
                            <span>Progress to Level ${nextLevel}</span>
                            <span>${Math.round(progress)}%</span>
                        </div>
                        <div class="progress-bar-container">
                            <div class="progress-bar" style="width: ${progress}%"></div>
                        </div>
                        <p class="progress-text">${nextLevelXP - this.userXP} XP needed</p>
                    </div>

                    <div class="achievements-section">
                        <h3>How to Earn XP</h3>
                        <div class="achievement-list">
                            <div class="achievement-item">
                                <i class="fas fa-user-check"></i>
                                <div>
                                    <strong>Complete Profile</strong>
                                    <span>+50 XP</span>
                                </div>
                            </div>
                            <div class="achievement-item">
                                <i class="fas fa-paper-plane"></i>
                                <div>
                                    <strong>Submit Application</strong>
                                    <span>+100 XP</span>
                                </div>
                            </div>
                            <div class="achievement-item">
                                <i class="fas fa-file-upload"></i>
                                <div>
                                    <strong>Upload Document</strong>
                                    <span>+25 XP</span>
                                </div>
                            </div>
                            <div class="achievement-item">
                                <i class="fas fa-bookmark"></i>
                                <div>
                                    <strong>Save Scheme</strong>
                                    <span>+10 XP</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    trackActions() {
        // Track profile completion
        if (localStorage.getItem('profileCompleted') !== 'true') {
            setTimeout(() => {
                this.addXP(50, 'Profile Completed');
                localStorage.setItem('profileCompleted', 'true');
            }, 2000);
        }

        // Listen for application submissions
        window.addEventListener('applicationSubmitted', () => {
            this.addXP(100, 'Application Submitted');
        });

        // Listen for document uploads
        window.addEventListener('documentUploaded', () => {
            this.addXP(25, 'Document Uploaded');
        });

        // Listen for scheme saves
        window.addEventListener('schemeSaved', () => {
            this.addXP(10, 'Scheme Saved');
        });
    }
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.gamification = new GamificationSystem();
    });
} else {
    window.gamification = new GamificationSystem();
}
