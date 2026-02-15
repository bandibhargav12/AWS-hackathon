# 🎯 JansAarthi - Quick Reference Guide

## 🚀 Quick Start (5 minutes)

### 1. Backend Setup
```bash
cd server
npm install
# Create .env file with DB credentials
npm start
# Server runs on http://localhost:5000
```

### 2. Frontend Usage
```bash
# Open in browser
open index.html

# Or use HTTP server
python -m http.server 8000
# Visit http://localhost:8000
```

---

## 💻 Common Commands in Browser Console

### Dark Mode
```javascript
window.darkMode.toggle()           // Toggle dark/light mode
window.darkMode.setTheme('dark')   // Set dark mode
window.darkMode.getTheme()         // Get current theme
```

### Notifications
```javascript
window.notify.success('Done!')      // Green notification
window.notify.error('Error!')       // Red notification  
window.notify.warning('Warning!')   // Yellow notification
window.notify.info('Info!')         // Blue notification
```

### Analytics
```javascript
// Track events
window.appFeatures.analytics.trackEvent('user_action', {action: 'test'});

// Get analytics
window.appFeatures.analytics.getAnalytics();

// Track specific actions
window.appFeatures.analytics.trackSchemeView('123');
window.appFeatures.analytics.trackSchemeSave('123');
```

### Gamification
```javascript
// Track action (5-50 points)
window.appFeatures.gamification.trackAction('view');
window.appFeatures.gamification.trackAction('save');

// Get stats
window.appFeatures.gamification.getStats();
window.appFeatures.gamification.getBadges();
window.appFeatures.gamification.getProgress();
```

### Recommendations
```javascript
// Get AI recommendations
const userProfile = {age: 25, education: 'bachelor'};
const schemes = [{name: 'Scheme 1'}, {name: 'Scheme 2'}];
window.appFeatures.recommendations.getRecommendations(userProfile, schemes);
```

### Cache
```javascript
// Cache data
await window.appFeatures.cache.set('key', value);

// Get from cache
await window.appFeatures.cache.get('key');

// Clear cache
await window.appFeatures.cache.clear();
```

### Performance
```javascript
// Start measuring
window.performanceMonitor.startMeasure('task');

// End measuring
window.performanceMonitor.endMeasure('task');

// View all metrics
window.performanceMonitor.logMetrics();
```

---

## 📱 Dashboard URLs

| Dashboard | URL | Users |
|-----------|-----|-------|
| Students | `/student-dashboard.html` | Engineering, Medical students |
| Farmers | `/farmer-dashboard.html` | Farmers, Crop growers |
| Job Seekers | `/jobseeker-dashboard.html` | Job applicants |
| Admin | `/admin-dashboard.html` | Administrators |
| Profile | `/profile.html` | Logged-in users |

---

## 🔌 API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/verify-token
```

### Schemes
```
GET /api/schemes
GET /api/schemes/:id
POST /api/schemes/:id/save
POST /api/schemes/:id/unsave
```

### Users
```
GET /api/users/profile
PUT /api/users/profile
GET /api/users/analytics
```

### Admin
```
GET /api/admin/dashboard
POST /api/schemes (create)
PUT /api/schemes/:id (update)
DELETE /api/schemes/:id (delete)
```

---

## 🎨 UI Features

### Dark Mode
- ✅ Click moon icon in navbar to toggle
- ✅ Theme saved in localStorage
- ✅ System preference support

### Notifications
- ✅ Auto-dismiss after 3-5 seconds
- ✅ Color-coded by type
- ✅ Click X to close manually

### Forms
- ✅ Real-time validation
- ✅ Error message display
- ✅ Loading states
- ✅ Success feedback

### Responsive
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)

---

## 🔐 Security

### Implemented
- ✅ JWT authentication
- ✅ Password hashing (bcryptjs)
- ✅ Input validation
- ✅ CORS protection
- ✅ Rate limiting
- ✅ XSS prevention

### Best Practices
- Never share auth tokens
- Always validate inputs
- Use HTTPS in production
- Keep dependencies updated

---

## 📊 Files Overview

### Frontend
- `index.html` - Landing page
- `student-dashboard.html` - Student interface
- `farmer-dashboard.html` - Farmer interface
- `jobseeker-dashboard.html` - Job seeker interface
- `admin-dashboard.html` - Admin panel
- `register.html` - Registration
- `profile.html` - User profile

### JavaScript
- `script.js` - Main logic
- `advanced-features.js` - AI, analytics, gamification
- `advanced-api-service.js` - API client
- `enhancements.js` - UI enhancements (dark mode, notifications)
- `init-app.js` - Application initialization
- `api-service.js` - Basic API service
- `auth-manager.js` - Authentication UI
- `validation.js` - Input validation

### Styling
- `styles.css` - All styles (6000+ lines)

### Backend (server/)
- `server.js` - Express app
- `package.json` - Dependencies
- `.env.example` - Example config

### Models (server/models/)
- `User.js` - User model
- `Scheme.js` - Scheme model
- `SavedScheme.js` - Relationship model

### Routes (server/routes/)
- `auth.js` - Auth endpoints
- `schemes.js` - Scheme endpoints
- `users.js` - User endpoints

### Middleware (server/middleware/)
- `auth.js` - JWT auth
- `validation.js` - Input validation

---

## 🧪 Testing

### Browser Console Tests
```javascript
// Test all features
window.appInitializer.logStatus();

// Test dark mode
window.darkMode.toggle();

// Test notification
window.notify.success('Test notification!');

// Test analytics
window.appFeatures.analytics.trackEvent('test', {});

// Test gamification
window.appFeatures.gamification.trackAction('view');

// Test performance
window.performanceMonitor.startMeasure('test');
// Do something...
window.performanceMonitor.endMeasure('test');
```

### API Tests
```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123","role":"student"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Get schemes
curl http://localhost:5000/api/schemes
```

---

## 🚨 Troubleshooting

### Dark Mode Not Working
```javascript
// Check if localStorage is available
localStorage.setItem('test', 'test');
// Check if DarkModeManager loaded
console.log(window.darkMode);
```

### Notifications Not Showing
```javascript
// Check if NotificationManager loaded
console.log(window.notify);
// Try showing notification
window.notify.success('Test');
```

### API Not Connecting
```javascript
// Check if server is running
curl http://localhost:5000/api/health

// Check console for CORS errors
// Ensure .env has correct DB credentials
```

### Forms Not Validating
```javascript
// Check if enhancements.js loaded
console.log(window.FormEnhancer);
// Check for validation errors in console
```

---

## 📈 Performance Tips

### For Users
- Use dark mode to save battery
- Enable browser cache
- Clear cache if issues occur
- Use latest browser version

### For Developers
- Monitor with `window.performanceMonitor`
- Use caching for API responses
- Lazy load images
- Minimize console logs in production

---

## 🎓 Learning Resources

### Technologies Used
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MySQL, Sequelize ORM
- **Security**: JWT, bcryptjs

### Documentation Files
1. `ADVANCED_FEATURES_GUIDE.md` - Feature details
2. `INTEGRATION_COMPLETE.md` - Integration guide
3. `DEPLOYMENT_GUIDE.md` - Deployment
4. `API_DOCS.md` - API reference
5. `SETUP.md` - Installation

---

## ✨ Feature Checklist

| Feature | Status |
|---------|--------|
| Dark Mode | ✅ |
| Notifications | ✅ |
| Analytics | ✅ |
| Gamification | ✅ |
| Recommendations | ✅ |
| Caching | ✅ |
| Forms | ✅ |
| Admin Panel | ✅ |
| Mobile Responsive | ✅ |
| Security | ✅ |

---

## 🎯 Next Steps

1. **Test Everything**
   - Open browser console
   - Run test commands above
   - Check admin dashboard

2. **Deploy**
   - Backend to Heroku/AWS
   - Frontend to Vercel/GitHub Pages
   - Configure .env

3. **Monitor**
   - Check analytics
   - Monitor performance
   - Track user engagement

4. **Enhance**
   - Add more features
   - Optimize performance
   - Improve UI/UX

---

## 💡 Pro Tips

✨ **Dark Mode**: Press Ctrl+Shift+D to toggle (if keyboard shortcut added)
⚡ **Performance**: Use `window.performanceMonitor` to find slow operations
📊 **Analytics**: Check `window.appFeatures.analytics` for user behavior
🎮 **Gamification**: Awards points for all user actions automatically
🤖 **Recommendations**: AI scores schemes 0-100 based on user profile

---

## 📞 Support

- Check browser **Console** for errors
- Review **Network** tab for API issues
- Check **Application** > **Storage** for localStorage
- View **Performance** tab for speed issues

---

**Ready to use! Start with dark mode toggle in navbar. ✨**
