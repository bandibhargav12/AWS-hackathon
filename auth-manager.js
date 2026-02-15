// Enhanced Registration Handler with Backend API
// Includes validation, error handling, and security features

import { apiService } from './api-service.js';
import { validators, sanitize, validateForm, validationRules } from './validation.js';

class AuthManager {
    constructor() {
        this.isLoading = false;
    }

    // Show loading state
    setLoading(isLoading, button) {
        this.isLoading = isLoading;
        if (button) {
            if (isLoading) {
                button.disabled = true;
                button.innerHTML = '<div class="btn-loading"><div class="spinner"></div> Processing...</div>';
            } else {
                button.disabled = false;
                button.innerHTML = button.dataset.originalText || 'Submit';
            }
        }
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer') || this.createToastContainer();

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span>${this.getIcon(type)}</span>
            <span>${sanitize.html(message)}</span>
            <button class="toast-close">&times;</button>
        `;

        container.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });

        setTimeout(() => toast.remove(), 5000);
    }

    getIcon(type) {
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ⓘ'
        };
        return icons[type] || '✓';
    }

    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }

    // Show field error
    showFieldError(fieldName, message) {
        const field = document.querySelector(`[name="${fieldName}"]`);
        if (!field) return;

        field.classList.add('error');

        let errorEl = field.parentElement.querySelector('.form-error');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'form-error';
            field.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = message;
    }

    clearFieldError(fieldName) {
        const field = document.querySelector(`[name="${fieldName}"]`);
        if (!field) return;

        field.classList.remove('error');
        const errorEl = field.parentElement.querySelector('.form-error');
        if (errorEl) errorEl.remove();
    }

    // Validate registration form
    validateRegisterForm(formData) {
        const rules = {
            email: [validationRules.required('Email'), validationRules.email],
            password: [validationRules.required('Password'), validationRules.password],
            confirmPassword: validationRules.required('Confirm Password'),
            name: [validationRules.required('Name'), validationRules.name],
            role: validationRules.required('Role')
        };

        // Additional check for password match
        if (formData.password !== formData.confirmPassword) {
            return {
                isValid: false,
                errors: { confirmPassword: 'Passwords do not match' }
            };
        }

        return validateForm(formData, rules);
    }

    // Handle registration
    async handleRegister(event) {
        event.preventDefault();
        if (this.isLoading) return;

        const form = event.target;
        const button = form.querySelector('button[type="submit"]');
        button.dataset.originalText = button.textContent;

        try {
            // Get form data
            const formData = {
                email: sanitize.email(form.email.value),
                password: form.password.value,
                confirmPassword: form.confirmPassword.value,
                name: sanitize.text(form.name.value),
                role: form.role.value
            };

            // Clear previous errors
            ['email', 'password', 'confirmPassword', 'name', 'role'].forEach(f => {
                this.clearFieldError(f);
            });

            // Validate form
            const validation = this.validateRegisterForm(formData);
            if (!validation.isValid) {
                Object.entries(validation.errors).forEach(([field, error]) => {
                    this.showFieldError(field, error);
                });
                return;
            }

            this.setLoading(true, button);

            // Amazon Cognito Integration
            const cognito = window.AWSServices.getCognito();
            const poolData = {
                UserPoolId: window.AWS_CONFIG.cognito.userPoolId,
                ClientId: window.AWS_CONFIG.cognito.clientId
            };

            const userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);
            const attributeList = [];

            attributeList.push(new AmazonCognitoIdentity.CognitoUserAttribute({
                Name: 'email', Value: formData.email
            }));
            attributeList.push(new AmazonCognitoIdentity.CognitoUserAttribute({
                Name: 'name', Value: formData.name
            }));
            attributeList.push(new AmazonCognitoIdentity.CognitoUserAttribute({
                Name: 'custom:role', Value: formData.role
            }));

            userPool.signUp(formData.email, formData.password, attributeList, null, async (err, result) => {
                if (err) {
                    this.setLoading(false, button);
                    this.showToast(err.message || JSON.stringify(err), 'error');
                    return;
                }

                const cognitoUser = result.user;
                console.log('User name is ' + cognitoUser.getUsername());

                // IMPORTANT: Save role explicitly for RBAC
                localStorage.setItem('userRole', formData.role);
                this.showToast(`Welcome ${formData.name}! Registration successful. Please verify your email.`, 'success');

                // Redirect based on role
                setTimeout(() => {
                    const dashboardMap = {
                        'student': 'student-dashboard.html',
                        'farmer': 'farmer-dashboard.html',
                        'jobseeker': 'jobseeker-dashboard.html'
                    };
                    window.location.href = dashboardMap[formData.role] || 'index.html';
                }, 2000);
            });

            // Redirect based on role
            setTimeout(() => {
                const dashboardMap = {
                    'student': 'student-dashboard.html',
                    'farmer': 'farmer-dashboard.html',
                    'jobseeker': 'jobseeker-dashboard.html'
                };
                window.location.href = dashboardMap[response.user.role] || 'index.html';
            }, 1500);

        } catch (error) {
            this.setLoading(false, button);
            this.showToast(error.message, 'error');
        }
    }

    // Handle login
    async handleLogin(event) {
        event.preventDefault();
        if (this.isLoading) return;

        const form = event.target;
        const button = form.querySelector('button[type="submit"]');
        button.dataset.originalText = button.textContent;

        try {
            // Get form data
            const formData = {
                email: sanitize.email(form.email.value),
                password: form.password.value
            };

            // Clear previous errors
            ['email', 'password'].forEach(f => {
                this.clearFieldError(f);
            });

            // Validate
            const rules = {
                email: [validationRules.required('Email'), validationRules.email],
                password: validationRules.required('Password')
            };

            const validation = validateForm(formData, rules);
            if (!validation.isValid) {
                Object.entries(validation.errors).forEach(([field, error]) => {
                    this.showFieldError(field, error);
                });
                return;
            }

            this.setLoading(true, button);

            // Amazon Cognito Authentication
            const poolData = {
                UserPoolId: window.AWS_CONFIG.cognito.userPoolId,
                ClientId: window.AWS_CONFIG.cognito.clientId
            };

            const userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);
            const userDetails = {
                Username: formData.email,
                Password: formData.password
            };

            const authenticationDetails = new AmazonCognitoIdentity.AuthenticationDetails(userDetails);
            const userData = {
                Username: formData.email,
                Pool: userPool
            };

            const cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);

            cognitoUser.authenticateUser(authenticationDetails, {
                onSuccess: (result) => {
                    const accessToken = result.getAccessToken().getJwtToken();
                    console.log('Login successful');

                    // Get user attributes for role
                    cognitoUser.getUserAttributes((err, attributes) => {
                        if (err) {
                            console.error('Error fetching attributes:', err);
                            this.setLoading(false, button);
                            this.showToast('Login successful, but profile could not be loaded.', 'warning');
                            return;
                        }

                        let role = 'student'; // Default
                        let name = 'User';
                        attributes.forEach(attr => {
                            if (attr.getName() === 'custom:role') role = attr.getValue();
                            if (attr.getName() === 'name') name = attr.getValue();
                        });

                        localStorage.setItem('userRole', role);
                        localStorage.setItem('token', accessToken);
                        this.showToast(`Welcome back ${name}!`, 'success');

                        // Redirect to dashboard
                        setTimeout(() => {
                            const dashboardMap = {
                                'student': 'student-dashboard.html',
                                'farmer': 'farmer-dashboard.html',
                                'jobseeker': 'jobseeker-dashboard.html'
                            };
                            window.location.href = dashboardMap[role] || 'index.html';
                        }, 1500);
                    });
                },
                onFailure: (err) => {
                    this.setLoading(false, button);
                    this.showToast(err.message || JSON.stringify(err), 'error');
                },
                newPasswordRequired: (userAttributes, requiredAttributes) => {
                    // Handle case where user needs to change password on first login
                    this.setLoading(false, button);
                    this.showToast('Please set a new password on your first login.', 'info');
                    // This could be expanded to a new password form
                }
            });

            // Redirect to dashboard
            setTimeout(() => {
                const dashboardMap = {
                    'student': 'student-dashboard.html',
                    'farmer': 'farmer-dashboard.html',
                    'jobseeker': 'jobseeker-dashboard.html'
                };
                window.location.href = dashboardMap[response.user.role] || 'index.html';
            }, 1500);

        } catch (error) {
            this.setLoading(false, button);
            this.showToast(error.message, 'error');
        }
    }

    // Check authentication on page load
    async checkAuth() {
        try {
            const data = await apiService.verifyToken();
            return { authenticated: true, user: data.user };
        } catch (error) {
            return { authenticated: false };
        }
    }

    // Logout
    logout() {
        apiService.logout();
        localStorage.removeItem('userRole');
        localStorage.removeItem('saffronSpiritUser');
        window.location.href = 'index.html';
    }

}

// Export instance
export const authManager = new AuthManager();

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => authManager.handleRegister(e));
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => authManager.handleLogin(e));
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => authManager.logout());
    }
});
