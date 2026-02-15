# 🚀 JansAarthi Backend Setup Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ installed
- MySQL Server running
- Port 5000 available

### Step 1: Database Setup
```bash
# Create database
mysql -u root -p
CREATE DATABASE jansaarthi_db;
EXIT;
```

### Step 2: Backend Installation
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=jansaarthi_db

# Start server
npm start
```

### Step 3: Verify Installation
```bash
# Server should be running on http://localhost:5000
# Check health endpoint: http://localhost:5000/api/health
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Schemes
- `GET /api/schemes` - Get all schemes
- `GET /api/schemes/:id` - Get single scheme
- `POST /api/schemes/:id/save` - Save scheme
- `GET /api/schemes/user/saved` - Get saved schemes
- `DELETE /api/schemes/:id/unsave` - Unsave scheme

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/change-password` - Change password

---

## Testing API with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123",
    "name": "John Student",
    "role": "student"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123"
  }'

# Get schemes (with token)
curl http://localhost:5000/api/schemes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Troubleshooting

### Database Connection Error
```
Check if MySQL is running:
Windows: mysql -u root -p
Mac: mysql -u root -p
```

### Port 5000 Already in Use
```bash
# Find process on port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Production Deployment

See DEPLOYMENT.md for deploying to Heroku, AWS, or DigitalOcean.

---

## Support

For issues, check:
1. .env file configuration
2. Database connection
3. Node.js version (16+)
4. Port availability
