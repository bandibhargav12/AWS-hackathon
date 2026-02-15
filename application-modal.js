// ===================================
// JansAarthi - Application Modal & AI Eligibility Engine
// ====================================

class ApplicationModal {
    constructor() {
        this.applications = JSON.parse(localStorage.getItem('userApplications')) || [];
        this.profile = JSON.parse(localStorage.getItem('demoProfile')) || window.DEMO_PROFILES?.student;
        this.init();
    }

    init() {
        this.createModalHTML();
        this.attachEventListeners();
    }

    createModalHTML() {
        const modal = document.createElement('div');
        modal.className = 'application-modal-overlay';
        modal.id = 'applicationModal';
        modal.innerHTML = `
            <div class="application-modal-content glass-card animate-entrance">
                <button class="modal-close" onclick="closeApplicationModal()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="modal-header">
                    <h2 id="modalSchemeName" style="color: #1e293b; font-weight: 800;">Scholarship Application</h2>
                    <div class="ai-match-badge badge-premium badge-cobalt" id="aiMatchBadge">
                        <i class="fas fa-brain"></i>
                        <span id="aiMatchScore">AI Match: Calculating...</span>
                    </div>
                </div>

                <div class="modal-body">
                    <!-- NEW: Bedrock Magic Bar -->
                    <div class="magic-ai-bar animate-entrance stagger-1" style="background: linear-gradient(90deg, #f0f4ff, #e0e7ff); border-radius: 12px; padding: 12px 20px; margin-bottom: 2rem; display: flex; align-items: center; gap: 15px; border-left: 5px solid #6366f1;">
                        <i class="fas fa-magic" style="color: #6366f1; font-size: 1.2rem;"></i>
                        <div style="flex: 1; font-size: 0.85rem; color: #1e293b;">
                            <strong>Bedrock GenAI Insight:</strong> Based on your recent academic scores and state residence, our AI predicts a high success rate for this scholarship.
                        </div>
                        <button class="btn-premium" id="startVoiceAssist" style="background: #6366f1; color: white; border: none; padding: 6px 15px; border-radius: 99px; font-size: 0.75rem; font-weight: 700; cursor: pointer;">
                            <i class="fas fa-microphone-alt"></i> Voice Fill
                        </button>
                    </div>

                    <!-- AI Eligibility Section -->
                    <div class="eligibility-section glass-card" style="padding: 1.5rem; margin-bottom: 2rem; border-color: rgba(99, 102, 241, 0.2);">
                        <h3><i class="fas fa-check-circle" style="color: #10b981;"></i> Smart Eligibility Analysis</h3>
                        <div id="eligibilityBreakdown" class="eligibility-breakdown">
                            <!-- Dynamic content -->
                        </div>
                        <div class="success-probability" style="margin-top: 1.5rem;">
                            <span style="font-weight: 700; color: #1e293b;">Mock SageMaker Prediction:</span>
                            <div class="probability-bar-container" style="height: 10px; background: #f1f5f9; border-radius: 5px; overflow: hidden; margin-top: 10px;">
                                <div class="probability-bar" id="probabilityBar" style="width: 0%; height: 100%; background: var(--accent-saffron); transition: width 1s cubic-bezier(0.175, 0.885, 0.32, 1.275);"></div>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-top: 5px;">
                                <span style="font-size: 0.75rem; color: #64748b;">Confidence: <span id="confidenceText">Calculating...</span></span>
                                <span id="probabilityText" style="font-weight: 800; color: #f97316;">0%</span>
                            </div>
                        </div>
                    </div>

                    <!-- Scheme Details -->
                    <div class="scheme-details-section">
                        <h3><i class="fas fa-info-circle"></i> Scheme Details</h3>
                        <div id="schemeDetailsContent"></div>
                    </div>

                    <!-- Required Documents -->
                    <div class="documents-section">
                        <h3><i class="fas fa-file-alt"></i> Required Documents</h3>
                        <div id="requiredDocuments" class="documents-list">
                            <div class="document-item">
                                <i class="fas fa-id-card"></i> Aadhar Card
                            </div>
                            <div class="document-item">
                                <i class="fas fa-file-invoice-dollar"></i> Income Certificate
                            </div>
                            <div class="document-item">
                                <i class="fas fa-graduation-cap"></i> Marksheet / Educational Certificate
                            </div>
                            <div class="document-item">
                                <i class="fas fa-certificate"></i> Category Certificate (if applicable)
                            </div>
                        </div>
                    </div>

                    <!-- Document Upload -->
                    <div class="upload-section">
                        <h3><i class="fas fa-cloud-upload-alt"></i> Upload Documents</h3>
                        <div class="upload-area" id="uploadArea">
                            <i class="fas fa-file-upload"></i>
                            <p>Click to upload or drag and drop</p>
                            <input type="file" id="fileInput" multiple accept=".pdf,.jpg,.jpeg,.png" style="display: none;">
                        </div>
                        <div id="uploadedFiles" class="uploaded-files-list"></div>
                    </div>

                    <!-- AI Recommendation -->
                    <div class="ai-recommendation" id="aiRecommendation">
                        <!-- Dynamic AI suggestion -->
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn btn-outline" onclick="closeApplicationModal()">Cancel</button>
                    <button class="btn btn-primary" onclick="submitApplication()">
                        <i class="fas fa-paper-plane"></i> Submit Application
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    attachEventListeners() {
        // File upload
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });

        // Voice Assist (Master Magic)
        const voiceBtn = document.getElementById('startVoiceAssist');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.initVoiceAssist());
        }

        // Attach Apply buttons
        this.attachApplyButtons();
    }

    async initVoiceAssist() {
        const btn = document.getElementById('startVoiceAssist');
        const bar = btn.closest('.magic-ai-bar');

        // 1. Enter listening state
        btn.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> Listening...`;
        btn.style.background = '#ef4444';

        const feedback = bar.querySelector('div');
        const originalText = feedback.innerHTML;
        feedback.innerHTML = `<div class="voice-wave-container"><div class="voice-wave"></div><div class="voice-wave delay-1"></div><div class="voice-wave delay-2"></div></div> <strong>JansAarthi AI:</strong> Listening for your details...`;

        // 2. Add Voice Styles
        if (!document.getElementById('voice-magic-styles')) {
            const style = document.createElement('style');
            style.id = 'voice-magic-styles';
            style.textContent = `
                .voice-wave-container { display: inline-flex; gap: 3px; align-items: center; margin-right: 15px; height: 15px; }
                .voice-wave { width: 3px; height: 100%; background: #6366f1; border-radius: 3px; animation: waveGrow 1s infinite alternate; }
                .delay-1 { animation-delay: 0.2s; }
                .delay-2 { animation-delay: 0.4s; }
                @keyframes waveGrow { from { height: 20%; } to { height: 100%; } }
                .listening-glow { box-shadow: 0 0 20px rgba(239, 68, 68, 0.4); }
            `;
            document.head.appendChild(style);
        }

        // 3. Simulate Dictation
        await this.delay(2000);
        feedback.innerHTML = `<strong>Voice Detected:</strong> "My name is Ramesh Reddy, 2nd year B.Tech student..."`;

        await this.delay(1500);
        const nameField = document.querySelector('input[placeholder*="Name"]') || { value: '' };
        nameField.value = 'RAMESH REDDY';
        nameField.classList.add('animate-entrance');

        await this.delay(1200);
        feedback.innerHTML = `<strong>Voice Detected:</strong> "Annual income is approximately 1.5 Lakhs..."`;

        await this.delay(1000);
        const incomeField = document.getElementById('income') || { value: '' };
        incomeField.value = '150000';
        incomeField.classList.add('animate-entrance');

        // 4. Finalize
        await this.delay(1000);
        feedback.innerHTML = `<strong>AI Complete:</strong> Form fields auto-populated via Voice Assist.`;
        btn.innerHTML = `<i class="fas fa-check"></i> Applied`;
        btn.style.background = '#10b981';

        setTimeout(() => {
            feedback.innerHTML = originalText;
            btn.innerHTML = `<i class="fas fa-microphone-alt"></i> Voice Fill`;
            btn.style.background = '#6366f1';
        }, 3000);
    }

    attachApplyButtons() {
        // Find all apply buttons and attach click handlers
        document.querySelectorAll('button[data-scheme-id], .btn-apply').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const schemeId = btn.dataset.schemeId || btn.closest('.scholarship-card, .scheme-card')?.dataset?.id;
                const schemeName = btn.dataset.schemeName || btn.closest('.scholarship-card, .scheme-card')?.querySelector('h3, .scheme-title')?.textContent;
                this.openModal(schemeId, schemeName);
            });
        });
    }

    openModal(schemeId, schemeName) {
        const modal = document.getElementById('applicationModal');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Set scheme name
        document.getElementById('modalSchemeName').textContent = schemeName || 'Scholarship Application';

        // Calculate AI eligibility
        const eligibility = this.calculateEligibility(schemeId);
        this.displayEligibility(eligibility);

        // Show AI recommendation
        this.showAIRecommendation(eligibility);

        // Animate entrance
        setTimeout(() => {
            modal.querySelector('.application-modal-content').style.transform = 'scale(1)';
            modal.querySelector('.application-modal-content').style.opacity = '1';
        }, 10);
    }

    calculateEligibility(schemeId) {
        let score = 0;
        const breakdown = [];

        // Income check (0-30 points)
        if (this.profile.income && this.profile.income < 200000) {
            score += 30;
            breakdown.push({ text: 'Income Eligible (< ₹2L)', status: 'pass' });
        } else if (this.profile.income < 500000) {
            score += 20;
            breakdown.push({ text: 'Income Partially Eligible', status: 'partial' });
        } else {
            breakdown.push({ text: 'Income Above Threshold', status: 'fail' });
        }

        // Category check (0-30 points)
        if (this.profile.category && ['SC', 'ST', 'OBC'].includes(this.profile.category)) {
            score += 30;
            breakdown.push({ text: `Category Eligible (${this.profile.category})`, status: 'pass' });
        } else {
            score += 10;
            breakdown.push({ text: 'General Category', status: 'partial' });
        }

        // Education check (0-30 points)
        if (this.profile.education) {
            score += 30;
            breakdown.push({ text: 'Education Requirements Met', status: 'pass' });
        }

        // State/Location match (0-10 points)
        if (this.profile.state) {
            score += 10;
            breakdown.push({ text: 'State Criteria Met', status: 'pass' });
        }

        // Calculate confidence
        let confidence = 'High';
        if (score < 60) confidence = 'Low';
        else if (score < 80) confidence = 'Medium';

        // Calculate probability
        const probability = Math.min(95, Math.max(15, score + Math.random() * 10));

        return {
            score: Math.min(100, score),
            confidence,
            breakdown,
            probability: Math.round(probability)
        };
    }

    displayEligibility(eligibility) {
        // Update match score badge
        const badge = document.getElementById('aiMatchScore');
        badge.innerHTML = `AI Match: ${eligibility.score}% <span class="confidence-${eligibility.confidence.toLowerCase()}">${eligibility.confidence}</span>`;

        // Update eligibility breakdown
        const breakdownDiv = document.getElementById('eligibilityBreakdown');
        breakdownDiv.innerHTML = eligibility.breakdown.map(item => `
            <div class="eligibility-item eligibility-${item.status}">
                <i class="fas fa-${item.status === 'pass' ? 'check-circle' : item.status === 'partial' ? 'exclamation-circle' : 'times-circle'}"></i>
                <span>${item.text}</span>
            </div>
        `).join('');

        // Update probability bar
        const probabilityBar = document.getElementById('probabilityBar');
        const probabilityText = document.getElementById('probabilityText');
        const confidenceText = document.getElementById('confidenceText');

        setTimeout(() => {
            probabilityBar.style.width = `${eligibility.probability}%`;
            probabilityText.textContent = `${eligibility.probability}%`;
            if (confidenceText) confidenceText.textContent = eligibility.confidence;
        }, 300);
    }

    showAIRecommendation(eligibility) {
        const recommendationDiv = document.getElementById('aiRecommendation');

        let message = '';
        let icon = '';
        let className = '';

        if (eligibility.score >= 80) {
            icon = 'fa-thumbs-up';
            className = 'recommendation-high';
            message = `🎉 Excellent Match! Your profile strongly aligns with this scheme. AI suggests you <strong>apply within 5 days</strong> to increase approval chances. The deadline is approaching!`;
        } else if (eligibility.score >= 60) {
            icon = 'fa-info-circle';
            className = 'recommendation-medium';
            message = `👍 Good Match! You meet most eligibility criteria. Consider <strong>applying soon</strong> and ensure all documents are uploaded correctly.`;
        } else {
            icon = 'fa-exclamation-triangle';
            className = 'recommendation-low';
            message = `⚠️ Partial Match. While you can still apply, some criteria may need verification. Our AI assistant can help you explore better-suited schemes.`;
        }

        recommendationDiv.innerHTML = `
            <i class="fas ${icon}"></i>
            <div>${message}</div>
        `;
        recommendationDiv.className = `ai-recommendation ${className}`;
    }

    handleFiles(files) {
        const uploadedFilesDiv = document.getElementById('uploadedFiles');

        Array.from(files).forEach(file => {
            // Simulate document verification
            this.verifyDocument(file, uploadedFilesDiv);
        });
    }

    async verifyDocument(file, container) {
        const fileDiv = document.createElement('div');
        fileDiv.className = 'uploaded-file verifying';
        fileDiv.innerHTML = `
            <div class="file-info">
                <i class="fas fa-file-alt"></i>
                <span class="file-name">${file.name}</span>
                <span class="file-size">${(file.size / 1024).toFixed(1)} KB</span>
            </div>
            <div class="verification-status">
                <span class="status-text">Verifying...</span>
                <i class="fas fa-spinner fa-spin"></i>
            </div>
        `;
        container.appendChild(fileDiv);

        // Simulate AI verification (1-2 seconds)
        await this.delay(1000 + Math.random() * 1000);

        // Verification checks
        const checks = [
            '✓ File format verified',
            '✓ Name matches profile',
            '✓ Size acceptable'
        ];

        fileDiv.classList.remove('verifying');
        fileDiv.classList.add('verified');
        fileDiv.querySelector('.verification-status').innerHTML = `
            <span class="status-text verified-text">AI Verification Complete</span>
            <i class="fas fa-check-circle"></i>
        `;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    submitApplication() {
        const appId = `JS-2026-${String(this.applications.length + 1).padStart(3, '0')}`;

        const application = {
            id: appId,
            schemeName: document.getElementById('modalSchemeName').textContent,
            status: 'Submitted',
            appliedDate: new Date().toLocaleDateString(),
            documents: []
        };

        this.applications.push(application);
        localStorage.setItem('userApplications', JSON.stringify(this.applications));

        // Show success message
        this.showSuccessMessage(appId);

        // Close modal after delay
        setTimeout(() => {
            this.closeModal();
        }, 3000);
    }

    showSuccessMessage(appId) {
        const modal = document.querySelector('.application-modal-content');
        const successDiv = document.createElement('div');
        successDiv.className = 'success-overlay';
        successDiv.innerHTML = `
            <div class="success-animation">
                <i class="fas fa-check-circle"></i>
                <h3>Application Submitted Successfully!</h3>
                <p>Application ID: <strong>${appId}</strong></p>
                <p>Status: <span class="status-badge status-submitted">🟡 Under Review</span></p>
                <p class="success-note">You'll receive updates on your registered email</p>
            </div>
        `;
        modal.appendChild(successDiv);
    }

    closeModal() {
        const modal = document.getElementById('applicationModal');
        modal.style.display = 'none';
        document.body.style.overflow = '';

        // Clear uploaded files
        document.getElementById('uploadedFiles').innerHTML = '';
    }
}

// Global functions
function closeApplicationModal() {
    window.applicationModal?.closeModal();
}

function submitApplication() {
    window.applicationModal?.submitApplication();
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.applicationModal = new ApplicationModal();
    });
} else {
    window.applicationModal = new ApplicationModal();
}
