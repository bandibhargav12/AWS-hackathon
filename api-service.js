// API Service for JansAarthi Frontend
// Handles all backend communication

const API_BASE_URL = window.AWS_RESOURCES?.api?.baseUrl || 'https://api.jansaarthi.in/prod';

class APIService {
    constructor() {
        this.token = localStorage.getItem('token');
    }

    // Get Authorization Header
    getHeaders() {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }

    // Handle API Response
    async handleResponse(response) {
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'API request failed');
        }
        return await response.json();
    }

    // ===== AUTHENTICATION =====

    async register(userData) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });
            const data = await this.handleResponse(response);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            this.token = data.token;
            return data;
        } catch (error) {
            throw new Error(`Registration failed: ${error.message}`);
        }
    }

    async login(email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await this.handleResponse(response);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            this.token = data.token;
            return data;
        } catch (error) {
            throw new Error(`Login failed: ${error.message}`);
        }
    }

    async verifyToken() {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/verify`, {
                headers: this.getHeaders()
            });
            return await this.handleResponse(response);
        } catch (error) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            this.token = null;
            throw error;
        }
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.token = null;
    }

    // ===== SCHEMES =====

    async getSchemes(filters = {}) {
        try {
            const params = new URLSearchParams(filters);
            const response = await fetch(`${API_BASE_URL}/schemes?${params}`);
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch schemes: ${error.message}`);
        }
    }

    async getScheme(schemeId) {
        try {
            const response = await fetch(`${API_BASE_URL}/schemes/${schemeId}`);
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch scheme: ${error.message}`);
        }
    }

    async saveScheme(schemeId) {
        try {
            const response = await fetch(`${API_BASE_URL}/schemes/${schemeId}/save`, {
                method: 'POST',
                headers: this.getHeaders()
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to save scheme: ${error.message}`);
        }
    }

    async getSavedSchemes() {
        try {
            const response = await fetch(`${API_BASE_URL}/schemes/user/saved`, {
                headers: this.getHeaders()
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch saved schemes: ${error.message}`);
        }
    }

    async unsaveScheme(schemeId) {
        try {
            const response = await fetch(`${API_BASE_URL}/schemes/${schemeId}/unsave`, {
                method: 'DELETE',
                headers: this.getHeaders()
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to unsave scheme: ${error.message}`);
        }
    }

    // ===== USER PROFILE =====

    async getProfile() {
        try {
            const response = await fetch(`${API_BASE_URL}/users/profile`, {
                headers: this.getHeaders()
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to fetch profile: ${error.message}`);
        }
    }

    async updateProfile(profileData) {
        try {
            const response = await fetch(`${API_BASE_URL}/users/profile`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(profileData)
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to update profile: ${error.message}`);
        }
    }

    async changePassword(currentPassword, newPassword) {
        try {
            const response = await fetch(`${API_BASE_URL}/users/change-password`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify({ currentPassword, newPassword })
            });
            return await this.handleResponse(response);
        } catch (error) {
            throw new Error(`Failed to change password: ${error.message}`);
        }
    }
}

export const apiService = new APIService();
