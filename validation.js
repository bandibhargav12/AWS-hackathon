// Input Validation & Sanitization
// Security-first validation for all user inputs

export const validators = {
    // Email validation
    email: (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // Password validation
    password: (password) => {
        return password && password.length >= 6;
    },

    // Name validation
    name: (name) => {
        return name && name.trim().length >= 2 && name.trim().length <= 100;
    },

    // Phone validation (Indian)
    phone: (phone) => {
        const regex = /^[6-9]\d{9}$/;
        return regex.test(phone);
    },

    // Age validation
    age: (age) => {
        const num = parseInt(age);
        return num >= 13 && num <= 120;
    }
};

// Input Sanitization
export const sanitize = {
    // Remove HTML/Script tags
    html: (input) => {
        if (typeof input !== 'string') return input;
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    },

    // Remove special characters
    text: (input) => {
        if (typeof input !== 'string') return input;
        return input.replace(/[<>\"']/g, '').trim();
    },

    // Sanitize email
    email: (email) => {
        return email.toLowerCase().trim();
    }
};

// Form validation helper
export const validateForm = (formData, rules) => {
    const errors = {};
    
    for (const [field, value] of Object.entries(formData)) {
        if (rules[field]) {
            const fieldRules = Array.isArray(rules[field]) ? rules[field] : [rules[field]];
            
            for (const rule of fieldRules) {
                const error = rule.validate(value);
                if (error) {
                    errors[field] = error;
                    break;
                }
            }
        }
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

// Common validation rules
export const validationRules = {
    required: (fieldName) => ({
        validate: (value) => !value || value.toString().trim() === '' ? `${fieldName} is required` : null
    }),
    
    email: {
        validate: (value) => !validators.email(value) ? 'Invalid email address' : null
    },
    
    password: {
        validate: (value) => !validators.password(value) ? 'Password must be at least 6 characters' : null
    },
    
    name: {
        validate: (value) => !validators.name(value) ? 'Name must be 2-100 characters' : null
    },
    
    phone: {
        validate: (value) => value && !validators.phone(value) ? 'Invalid phone number' : null
    },
    
    age: {
        validate: (value) => value && !validators.age(value) ? 'Age must be between 13-120' : null
    }
};
