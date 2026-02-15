# 📡 JansAarthi API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "name": "John Student",
  "role": "student"  // student | farmer | jobseeker
}
```

**Response (201 Created)**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "student@example.com",
    "name": "John Student",
    "role": "student"
  }
}
```

**Error (400 Bad Request)**:
```json
{
  "error": "Email already registered"
}
```

---

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123"
}
```

**Response (200 OK)**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "student@example.com",
    "name": "John Student",
    "role": "student"
  }
}
```

---

### Verify Token
```http
GET /auth/verify
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response (200 OK)**:
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "student@example.com",
    "name": "John Student",
    "role": "student",
    "createdAt": "2024-02-03T10:00:00Z"
  }
}
```

---

## 📚 Scheme Endpoints

### Get All Schemes
```http
GET /schemes?category=scholarship&role=student&page=1&limit=10&search=jee
```

**Query Parameters**:
- `category` - scholarship, subsidy, job, skill-development
- `role` - student, farmer, jobseeker
- `search` - Search text
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Response (200 OK)**:
```json
{
  "schemes": [
    {
      "id": "scheme-id-123",
      "title": "PM-KISAN Scheme",
      "description": "Direct income support to farmers",
      "category": "subsidy",
      "targetRole": "farmer",
      "benefits": "₹6000 per year",
      "deadline": "2024-12-31T00:00:00Z",
      "createdAt": "2024-02-03T10:00:00Z"
    }
  ],
  "total": 1000,
  "pages": 100
}
```

---

### Get Single Scheme
```http
GET /schemes/:schemeId
```

**Response (200 OK)**:
```json
{
  "id": "scheme-id-123",
  "title": "PM-KISAN Scheme",
  "description": "Direct income support to farmers",
  "category": "subsidy",
  "eligibility": {
    "minAge": 18,
    "maxAge": 65,
    "requirements": ["Land ownership", "Agricultural income"]
  },
  "benefits": "₹6000 per year",
  "applicationLink": "https://pmkisan.gov.in",
  "deadline": "2024-12-31T00:00:00Z",
  "government": "Central Government",
  "targetRole": "farmer"
}
```

---

### Save Scheme
```http
POST /schemes/:schemeId/save
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response (201 Created)**:
```json
{
  "message": "Scheme saved",
  "saved": {
    "id": "save-id-456",
    "userId": "user-id-123",
    "schemeId": "scheme-id-123",
    "status": "saved",
    "savedAt": "2024-02-03T10:05:00Z"
  }
}
```

---

### Get User's Saved Schemes
```http
GET /schemes/user/saved
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response (200 OK)**:
```json
[
  {
    "id": "save-id-456",
    "userId": "user-id-123",
    "schemeId": "scheme-id-123",
    "status": "saved",
    "Scheme": {
      "id": "scheme-id-123",
      "title": "PM-KISAN Scheme",
      "category": "subsidy"
    },
    "savedAt": "2024-02-03T10:05:00Z"
  }
]
```

---

### Unsave Scheme
```http
DELETE /schemes/:schemeId/unsave
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response (200 OK)**:
```json
{
  "message": "Scheme unsaved"
}
```

---

## 👤 User Profile Endpoints

### Get Profile
```http
GET /users/profile
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response (200 OK)**:
```json
{
  "id": "user-id-123",
  "email": "student@example.com",
  "name": "John Student",
  "role": "student",
  "profileData": {
    "phone": "+919876543210",
    "education": "12th Grade",
    "location": "Delhi",
    "interests": ["JEE", "NEET"]
  },
  "isActive": true,
  "createdAt": "2024-02-03T10:00:00Z"
}
```

---

### Update Profile
```http
PUT /users/profile
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "John Doe",
  "profileData": {
    "phone": "+919876543210",
    "education": "B.Tech",
    "location": "Bangalore",
    "interests": ["AI", "Data Science"]
  }
}
```

**Response (200 OK)**:
```json
{
  "message": "Profile updated",
  "user": {
    "id": "user-id-123",
    "name": "John Doe",
    "profileData": { ... }
  }
}
```

---

### Change Password
```http
PUT /users/change-password
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword123"
}
```

**Response (200 OK)**:
```json
{
  "message": "Password changed successfully"
}
```

---

## ⚠️ Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "timestamp": "2024-02-03T10:00:00Z"
}
```

### Common Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔒 Security Notes

1. **Always use HTTPS** in production
2. **Store JWT securely** in httpOnly cookies
3. **Never expose passwords** in requests/responses
4. **Validate all inputs** on client and server
5. **Use rate limiting** to prevent abuse
6. **Implement CORS** carefully for your domain

---

## 📋 Rate Limiting

- Default: 100 requests per 15 minutes per IP
- Returns `429 Too Many Requests` when exceeded

---

## 🧪 Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "name": "Test User",
    "role": "student"
  }'

# Login
RESPONSE=$(curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }')

TOKEN=$(echo $RESPONSE | jq -r '.token')

# Get schemes with token
curl http://localhost:5000/api/schemes \
  -H "Authorization: Bearer $TOKEN"

# Save scheme
curl -X POST http://localhost:5000/api/schemes/SCHEME_ID/save \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📚 JavaScript Usage

```javascript
import { apiService } from './api-service.js';

// Register
const result = await apiService.register({
  email: 'student@example.com',
  password: 'password123',
  name: 'John Student',
  role: 'student'
});

// Login
const loginResult = await apiService.login('student@example.com', 'password123');

// Get schemes
const schemes = await apiService.getSchemes({
  role: 'student',
  category: 'scholarship'
});

// Save scheme
await apiService.saveScheme(schemeId);

// Get saved schemes
const saved = await apiService.getSavedSchemes();
```

---

## 🚀 Deployment

See [SETUP.md](SETUP.md) for production deployment guide.
