# Requirements Document - Saffron Spirit (JansAarthi)

**Project Name:** Saffron Spirit / JansAarthi  
**Version:** 1.0.0  
**Date:** February 6, 2026  
**Status:** Production Ready

---

## 1. Executive Summary

### 1.1 Project Overview
Saffron Spirit (JansAarthi) is a civic tech platform designed to democratize access to government schemes, scholarships, and employment opportunities for students, farmers, and job seekers across India. The platform addresses the fragmentation of government information by providing a centralized, multilingual, and accessible solution.

### 1.2 Problem Statement
- Government schemes are scattered across multiple portals
- Language barriers exclude non-English speakers
- Citizens lack awareness of eligible schemes
- No unified platform for different user segments
- Complex application processes deter participation

### 1.3 Solution
A centralized web platform that aggregates 1000+ government schemes with role-based dashboards, multilingual support, AI-powered recommendations, and mobile-responsive design.

---

## 2. Stakeholders

### 2.1 Primary Users
- **Students** - Seeking scholarships, entrance exam guidance, and educational opportunities
- **Farmers** - Looking for subsidies, market prices, and agricultural guidance
- **Job Seekers** - Searching for government jobs, skill development, and career resources

### 2.2 Secondary Stakeholders
- Government agencies providing schemes
- Educational institutions
- Agricultural departments
- Employment exchanges
- NGOs and civic organizations

---

## 3. Functional Requirements

### 3.1 User Management

#### 3.1.1 Registration & Authentication
- **REQ-UM-001:** System shall allow users to register with email, password, and role selection
- **REQ-UM-002:** System shall support three user roles: Student, Farmer, Job Seeker
- **REQ-UM-003:** System shall implement JWT-based authentication
- **REQ-UM-004:** System shall hash passwords using bcryptjs
- **REQ-UM-005:** System shall validate email format and password strength
- **REQ-UM-006:** System shall provide secure login functionality
- **REQ-UM-007:** System shall maintain user sessions with token expiration

#### 3.1.2 Profile Management
- **REQ-UM-008:** Users shall be able to view their profile information
- **REQ-UM-009:** Users shall be able to update profile details
- **REQ-UM-010:** Users shall be able to change passwords
- **REQ-UM-011:** System shall store user preferences (language, location)

### 3.2 Student Dashboard Features

#### 3.2.1 Scholarship Management
- **REQ-SD-001:** System shall display 500+ scholarship opportunities
- **REQ-SD-002:** System shall filter scholarships by eligibility criteria
- **REQ-SD-003:** System shall show application deadlines
- **REQ-SD-004:** System shall provide scholarship details (amount, requirements, process)
- **REQ-SD-005:** Users shall be able to save/bookmark scholarships

#### 3.2.2 Entrance Exam Guidance
- **REQ-SD-006:** System shall provide information on 50+ entrance exams (JEE, NEET, UPSC, CAT, CLAT, GATE)
- **REQ-SD-007:** System shall track exam preparation progress
- **REQ-SD-008:** System shall provide study materials and resources
- **REQ-SD-009:** System shall offer mock tests and practice exams

#### 3.2.3 Study Management
- **REQ-SD-010:** System shall provide study schedule management
- **REQ-SD-011:** System shall offer study materials library (PDFs, videos)
- **REQ-SD-012:** System shall track performance analytics
- **REQ-SD-013:** System shall provide peer study group features

#### 3.2.4 Career Development
- **REQ-SD-014:** System shall display internship opportunities
- **REQ-SD-015:** System shall offer skill development courses
- **REQ-SD-016:** System shall provide career roadmap visualization
- **REQ-SD-017:** System shall offer interview preparation resources
- **REQ-SD-018:** System shall connect students with alumni mentors

### 3.3 Farmer Dashboard Features

#### 3.3.1 Scheme Management
- **REQ-FD-001:** System shall display 50+ farming subsidy schemes
- **REQ-FD-002:** System shall provide PM-KISAN scheme information
- **REQ-FD-003:** System shall filter schemes by crop type and region
- **REQ-FD-004:** Users shall be able to save farming schemes

#### 3.3.2 Market Information
- **REQ-FD-005:** System shall display real-time crop market prices
- **REQ-FD-006:** System shall show mandi-wise pricing information
- **REQ-FD-007:** System shall provide price trend analysis

#### 3.3.3 Agricultural Guidance
- **REQ-FD-008:** System shall provide 7-day weather forecasts
- **REQ-FD-009:** System shall offer crop recommendations
- **REQ-FD-010:** System shall provide soil health card guidance
- **REQ-FD-011:** System shall offer pest and disease management information
- **REQ-FD-012:** System shall provide irrigation management guidance
- **REQ-FD-013:** System shall display farm equipment information and subsidies

#### 3.3.4 Community Features
- **REQ-FD-014:** System shall provide community forum for farmers
- **REQ-FD-015:** System shall offer farming training resources
- **REQ-FD-016:** System shall provide harvest management tools
- **REQ-FD-017:** System shall display agricultural analytics

### 3.4 Job Seeker Dashboard Features

#### 3.4.1 Job Listings
- **REQ-JD-001:** System shall display 10,000+ government job listings
- **REQ-JD-002:** System shall include SSC, Railway, and State government jobs
- **REQ-JD-003:** System shall filter jobs by category, location, and qualification
- **REQ-JD-004:** System shall provide advanced job search functionality
- **REQ-JD-005:** System shall display both government and private sector jobs

#### 3.4.2 Application Management
- **REQ-JD-006:** System shall provide application tracking (5-stage pipeline)
- **REQ-JD-007:** System shall send job alerts based on user profile
- **REQ-JD-008:** Users shall be able to save job listings

#### 3.4.3 Skill Development
- **REQ-JD-009:** System shall display PMKVY skill development programs
- **REQ-JD-010:** System shall offer professional development courses
- **REQ-JD-011:** System shall provide Startup India and self-employment schemes

#### 3.4.4 Career Tools
- **REQ-JD-012:** System shall provide resume builder functionality
- **REQ-JD-013:** System shall offer interview preparation resources (4 categories)
- **REQ-JD-014:** System shall provide career counseling guidance
- **REQ-JD-015:** System shall display career roadmap (4-phase progression)
- **REQ-JD-016:** System shall connect users with mentors
- **REQ-JD-017:** System shall display success stories and testimonials

### 3.5 Search & Filter

#### 3.5.1 Search Functionality
- **REQ-SF-001:** System shall provide full-text search across all schemes
- **REQ-SF-002:** System shall support search by keywords, categories, and tags
- **REQ-SF-003:** System shall display search results with relevance ranking

#### 3.5.2 Filter Functionality
- **REQ-SF-004:** System shall filter schemes by role (student/farmer/jobseeker)
- **REQ-SF-005:** System shall filter by category (scholarship/subsidy/job/skill-development)
- **REQ-SF-006:** System shall filter by eligibility criteria
- **REQ-SF-007:** System shall filter by location/state/district

### 3.6 AI Features

#### 3.6.1 Chatbot
- **REQ-AI-001:** System shall provide AI-powered chatbot
- **REQ-AI-002:** Chatbot shall support English, Hindi, and Telugu
- **REQ-AI-003:** Chatbot shall answer questions about schemes and opportunities
- **REQ-AI-004:** Users shall be able to bookmark chatbot responses

#### 3.6.2 Recommendations
- **REQ-AI-005:** System shall provide personalized scheme recommendations
- **REQ-AI-006:** Recommendations shall be based on user profile and eligibility
- **REQ-AI-007:** System shall use intelligent filtering for scheme matching

### 3.7 Multilingual Support

- **REQ-ML-001:** System shall support English language
- **REQ-ML-002:** System shall support Hindi (हिन्दी) language
- **REQ-ML-003:** System shall support Telugu (తెలుగు) language
- **REQ-ML-004:** Users shall be able to switch languages dynamically
- **REQ-ML-005:** All UI elements shall be translated
- **REQ-ML-006:** Scheme content shall be available in all supported languages

### 3.8 Bookmark & Save Features

- **REQ-BM-001:** Users shall be able to save/bookmark schemes
- **REQ-BM-002:** Users shall be able to view all saved schemes
- **REQ-BM-003:** Users shall be able to remove saved schemes
- **REQ-BM-004:** Saved schemes shall persist across sessions

---

## 4. Non-Functional Requirements

### 4.1 Performance

- **REQ-NF-001:** API response time shall be < 200ms
- **REQ-NF-002:** Database query time shall be < 100ms
- **REQ-NF-003:** JWT validation shall be < 5ms
- **REQ-NF-004:** Page load time shall be < 3 seconds
- **REQ-NF-005:** System shall support 100+ concurrent users

### 4.2 Security

- **REQ-NF-006:** All passwords shall be hashed using bcryptjs
- **REQ-NF-007:** Authentication shall use JWT tokens
- **REQ-NF-008:** All inputs shall be sanitized to prevent XSS attacks
- **REQ-NF-009:** System shall prevent SQL injection using ORM
- **REQ-NF-010:** CORS shall be properly configured
- **REQ-NF-011:** Rate limiting shall be 100 requests per 15 minutes
- **REQ-NF-012:** Security headers shall be implemented using Helmet
- **REQ-NF-013:** Sensitive data shall be stored in environment variables
- **REQ-NF-014:** HTTPS shall be used in production

### 4.3 Scalability

- **REQ-NF-015:** Database shall support 100,000+ users
- **REQ-NF-016:** System shall handle 1,000+ schemes
- **REQ-NF-017:** Architecture shall be modular for easy scaling
- **REQ-NF-018:** Database connection pooling shall be configured

### 4.4 Availability

- **REQ-NF-019:** System uptime shall be 99.5%
- **REQ-NF-020:** System shall have proper error handling
- **REQ-NF-021:** System shall provide graceful degradation

### 4.5 Usability

- **REQ-NF-022:** UI shall be intuitive and user-friendly
- **REQ-NF-023:** System shall provide clear error messages
- **REQ-NF-024:** System shall provide toast notifications for user actions
- **REQ-NF-025:** Forms shall have proper validation with error messages
- **REQ-NF-026:** System shall provide loading indicators

### 4.6 Accessibility

- **REQ-NF-027:** System shall support keyboard navigation
- **REQ-NF-028:** System shall have proper focus states
- **REQ-NF-029:** Color contrast shall meet WCAG standards
- **REQ-NF-030:** Fonts shall be readable (minimum 14px)
- **REQ-NF-031:** ARIA labels shall be implemented

### 4.7 Compatibility

- **REQ-NF-032:** System shall support Chrome 90+
- **REQ-NF-033:** System shall support Firefox 88+
- **REQ-NF-034:** System shall support Safari 14+
- **REQ-NF-035:** System shall support Edge 90+
- **REQ-NF-036:** System shall support mobile browsers (iOS 14+, Android 11+)

### 4.8 Responsive Design

- **REQ-NF-037:** System shall be mobile-responsive
- **REQ-NF-038:** System shall support mobile devices (320px - 768px)
- **REQ-NF-039:** System shall support tablets (768px - 1024px)
- **REQ-NF-040:** System shall support desktops (1024px+)
- **REQ-NF-041:** System shall use mobile-first design approach

### 4.9 Maintainability

- **REQ-NF-042:** Code shall be modular and well-organized
- **REQ-NF-043:** Code shall follow DRY principles
- **REQ-NF-044:** Code shall have comprehensive comments
- **REQ-NF-045:** System shall have comprehensive documentation

### 4.10 Privacy

- **REQ-NF-046:** System shall be GDPR compliant
- **REQ-NF-047:** User data shall be stored securely
- **REQ-NF-048:** System shall not use tracking cookies
- **REQ-NF-049:** Error messages shall not leak sensitive information

---

## 5. Technical Requirements

### 5.1 Backend Technology Stack

- **REQ-TS-001:** Runtime: Node.js 16+
- **REQ-TS-002:** Server Framework: Express.js 4.18+
- **REQ-TS-003:** Database: MySQL 5.7+
- **REQ-TS-004:** ORM: Sequelize 6.35+
- **REQ-TS-005:** Authentication: JWT
- **REQ-TS-006:** Password Hashing: bcryptjs 2.4+
- **REQ-TS-007:** Security: Helmet 7.1+
- **REQ-TS-008:** Validation: express-validator 7.0+

### 5.2 Frontend Technology Stack

- **REQ-TS-009:** HTML5 with semantic markup
- **REQ-TS-010:** CSS3 with CSS Variables
- **REQ-TS-011:** JavaScript ES6+
- **REQ-TS-012:** Font Awesome 6.5.1 for icons
- **REQ-TS-013:** Google Fonts (Inter) for typography
- **REQ-TS-014:** LocalStorage for client-side data

### 5.3 Database Schema

#### 5.3.1 Users Table
- **REQ-DB-001:** id (Primary Key, Auto Increment)
- **REQ-DB-002:** email (Unique, Not Null)
- **REQ-DB-003:** password (Hashed, Not Null)
- **REQ-DB-004:** name (Not Null)
- **REQ-DB-005:** role (Enum: student/farmer/jobseeker)
- **REQ-DB-006:** phone (Optional)
- **REQ-DB-007:** location (Optional)
- **REQ-DB-008:** language (Default: 'en')
- **REQ-DB-009:** createdAt, updatedAt (Timestamps)

#### 5.3.2 Schemes Table
- **REQ-DB-010:** id (Primary Key, Auto Increment)
- **REQ-DB-011:** title (Not Null)
- **REQ-DB-012:** description (Text)
- **REQ-DB-013:** category (scholarship/subsidy/job/skill-development)
- **REQ-DB-014:** role (student/farmer/jobseeker)
- **REQ-DB-015:** eligibility (Text)
- **REQ-DB-016:** benefits (Text)
- **REQ-DB-017:** applicationProcess (Text)
- **REQ-DB-018:** deadline (Date, Optional)
- **REQ-DB-019:** link (URL)
- **REQ-DB-020:** createdAt, updatedAt (Timestamps)

#### 5.3.3 SavedSchemes Table
- **REQ-DB-021:** id (Primary Key, Auto Increment)
- **REQ-DB-022:** userId (Foreign Key to Users)
- **REQ-DB-023:** schemeId (Foreign Key to Schemes)
- **REQ-DB-024:** createdAt (Timestamp)

### 5.4 API Endpoints

#### 5.4.1 Authentication Endpoints
- **REQ-API-001:** POST /api/auth/register - User registration
- **REQ-API-002:** POST /api/auth/login - User login

#### 5.4.2 User Endpoints
- **REQ-API-003:** GET /api/users/profile - Get user profile
- **REQ-API-004:** PUT /api/users/profile - Update user profile
- **REQ-API-005:** PUT /api/users/password - Change password

#### 5.4.3 Scheme Endpoints
- **REQ-API-006:** GET /api/schemes - Get all schemes
- **REQ-API-007:** GET /api/schemes/:id - Get scheme by ID
- **REQ-API-008:** GET /api/schemes/role/:role - Get schemes by role
- **REQ-API-009:** GET /api/schemes/category/:category - Get schemes by category
- **REQ-API-010:** GET /api/schemes/search?q=query - Search schemes

#### 5.4.4 Saved Schemes Endpoints
- **REQ-API-011:** POST /api/saved-schemes - Save a scheme
- **REQ-API-012:** GET /api/saved-schemes - Get user's saved schemes
- **REQ-API-013:** DELETE /api/saved-schemes/:id - Remove saved scheme

#### 5.4.5 Health Endpoint
- **REQ-API-014:** GET /api/health - Health check

---

## 6. Data Requirements

### 6.1 Content Requirements

- **REQ-DR-001:** System shall contain 500+ scholarship opportunities
- **REQ-DR-002:** System shall contain 150+ government education schemes
- **REQ-DR-003:** System shall contain 50+ entrance exam information
- **REQ-DR-004:** System shall contain 50+ farming subsidy schemes
- **REQ-DR-005:** System shall contain 10,000+ government job listings
- **REQ-DR-006:** System shall contain skill development programs

### 6.2 Data Accuracy

- **REQ-DR-007:** All scheme information shall be verified
- **REQ-DR-008:** Deadlines shall be kept up-to-date
- **REQ-DR-009:** Links shall be validated regularly
- **REQ-DR-010:** Market prices shall be updated daily (for farmers)

---

## 7. Compliance Requirements

### 7.1 Legal Compliance

- **REQ-CL-001:** System shall comply with Indian IT Act 2000
- **REQ-CL-002:** System shall comply with GDPR for data protection
- **REQ-CL-003:** System shall have proper terms of service
- **REQ-CL-004:** System shall have privacy policy

### 7.2 Data Disclaimer

- **REQ-CL-005:** System shall display disclaimer that scheme data is for educational purposes
- **REQ-CL-006:** System shall advise users to verify information on official government portals

---

## 8. Testing Requirements

### 8.1 Unit Testing

- **REQ-TS-001:** All API endpoints shall have unit tests
- **REQ-TS-002:** All database models shall have unit tests
- **REQ-TS-003:** All utility functions shall have unit tests

### 8.2 Integration Testing

- **REQ-TS-004:** Authentication flow shall be integration tested
- **REQ-TS-005:** Scheme management flow shall be integration tested
- **REQ-TS-006:** User profile management shall be integration tested

### 8.3 Manual Testing

- **REQ-TS-007:** All dashboards shall be manually tested
- **REQ-TS-008:** All forms shall be manually tested
- **REQ-TS-009:** Responsive design shall be manually tested on multiple devices

---

## 9. Deployment Requirements

### 9.1 Environment Setup

- **REQ-DP-001:** Production environment shall use HTTPS
- **REQ-DP-002:** Environment variables shall be properly configured
- **REQ-DP-003:** Database shall have proper backup strategy
- **REQ-DP-004:** Logging shall be implemented for monitoring

### 9.2 Deployment Process

- **REQ-DP-005:** System shall have CI/CD pipeline
- **REQ-DP-006:** Deployment shall have rollback capability
- **REQ-DP-007:** Database migrations shall be automated

---

## 10. Documentation Requirements

- **REQ-DC-001:** API documentation shall be comprehensive
- **REQ-DC-002:** Installation guide shall be provided
- **REQ-DC-003:** User guide shall be provided
- **REQ-DC-004:** Code shall have inline comments
- **REQ-DC-005:** Architecture documentation shall be provided

---

## 11. Future Enhancements (Out of Scope for v1.0)

### 11.1 Priority 2 Features
- Email notifications for scheme deadlines
- Admin dashboard for content management
- Advanced analytics and reporting
- Video tutorials for each scheme
- Application tracking system

### 11.2 Priority 3 Features
- Mobile app (React Native)
- State/District level customization
- Real-time government data sync
- Payment gateway integration
- Advanced ML-based recommendations
- Social media integration

---

## 12. Success Criteria

### 12.1 Technical Success
- All functional requirements implemented
- All non-functional requirements met
- Zero critical bugs
- Performance targets achieved
- Security audit passed

### 12.2 User Success
- User registration and login working smoothly
- Users can find relevant schemes easily
- Users can save and track schemes
- Multilingual support working correctly
- Mobile experience is seamless

### 12.3 Business Success
- Platform serves 1000+ users in first month
- User satisfaction rating > 4.0/5.0
- Average session duration > 5 minutes
- Scheme discovery rate > 80%

---

## 13. Assumptions & Constraints

### 13.1 Assumptions
- Users have internet access
- Users have modern web browsers
- Government scheme data is publicly available
- Users understand basic web navigation

### 13.2 Constraints
- Budget limitations for v1.0
- No backend team for initial release
- Limited time for development
- Dependency on government data accuracy

---

## 14. Risks & Mitigation

### 14.1 Technical Risks
- **Risk:** Database performance issues with large data
- **Mitigation:** Implement indexing and query optimization

- **Risk:** Security vulnerabilities
- **Mitigation:** Regular security audits and updates

### 14.2 Business Risks
- **Risk:** Low user adoption
- **Mitigation:** User-friendly design and marketing

- **Risk:** Outdated scheme information
- **Mitigation:** Regular data updates and user feedback

---

## 15. Approval

**Document Prepared By:** Development Team  
**Date:** February 6, 2026  
**Version:** 1.0.0  
**Status:** Approved for Implementation

---

**End of Requirements Document**
