# Quick Reference Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account with connection string
- Git (optional)

### Setup Backend

```bash
cd d:\LTP\backend
npm install

# Create .env file with:
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173

npm start
# Server runs on http://localhost:5000
```

### Setup Frontend

```bash
cd d:\LTP\frontend
npm install

# Create .env.local file with:
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

npm run dev
# App runs on http://localhost:5173
```

### Test App

1. Open http://localhost:5173
2. Register → Login → Explore

---

## 📍 File Locations

### Key Frontend Files

```
frontend/
├── src/App.jsx ........................... Complete routing (UPDATE HERE)
├── src/pages/
│   ├── Login.jsx ......................... User login
│   ├── Register.jsx ...................... User registration
│   ├── Unauthorized.jsx .................. 403 error page
│   ├── NotFound.jsx ...................... 404 error page
│   ├── admin/
│   │   ├── Dashboard.jsx ................. Admin stats
│   │   ├── Drives.jsx .................... Manage drives
│   │   └── Analytics.jsx ................. Analytics
│   └── student/
│       ├── Dashboard.jsx ................. Student overview
│       ├── Drives.jsx .................... Browse drives
│       ├── DriveDetails.jsx .............. Apply to drive
│       ├── Applications.jsx .............. Track applications
│       ├── Profile.jsx ................... Edit profile
│       └── Notifications.jsx ............. Notification center
├── src/context/
│   ├── AuthContext.jsx ................... Auth state
│   └── SocketContext.jsx ................. Real-time socket
├── src/api/
│   ├── authAPI.js ........................ Auth endpoints
│   ├── driveAPI.js ....................... Drive endpoints
│   ├── applicationAPI.js ................. Application endpoints
│   ├── profileAPI.js ..................... Profile endpoints
│   ├── notificationAPI.js ................ Notifications
│   └── analyticsAPI.js ................... Analytics
├── src/components/ ....................... UI components
├── src/layouts/DashboardLayout.jsx ....... Main layout
└── src/utils/
    ├── formatters.js ..................... Date/time utils
    └── constants.js ...................... App constants
```

### Key Backend Files

```
backend/
├── src/server.js ......................... Express server
├── src/models/
│   ├── User.js ........................... User schema
│   ├── StudentProfile.js ................. Profile schema
│   ├── PlacementDrive.js ................. Drive schema
│   ├── Application.js .................... Application schema
│   ├── Notification.js ................... Notification schema
│   └── RefreshToken.js ................... Token schema
├── src/routes/
│   ├── authRoutes.js ..................... Auth endpoints
│   ├── driveRoutes.js .................... Drive endpoints
│   ├── applicationRoutes.js .............. Application endpoints
│   ├── profileRoutes.js .................. Profile endpoints
│   ├── notificationRoutes.js ............. Notification endpoints
│   └── analyticsRoutes.js ................ Analytics endpoints
├── src/controllers/ ....................... Request handlers
├── src/services/ .......................... Business logic
├── src/middleware/ ........................ Auth, validation, etc.
└── .env .................................. Configuration
```

---

## 🔑 Important Keys & Concepts

### Environment Variables

```
BACKEND:
- MONGODB_URI = Database connection
- JWT_SECRET = Access token secret
- JWT_REFRESH_SECRET = Refresh token secret
- FRONTEND_URL = CORS origin

FRONTEND:
- VITE_API_URL = Backend API URL
- VITE_SOCKET_URL = Socket.IO server URL
```

### User Roles

```
STUDENT:
- Access: /student/* routes
- Can: View drives, apply, track apps, manage profile
- Cannot: Create drives, see admin analytics

ADMIN:
- Access: /admin/* routes
- Can: Create drives, manage apps, view analytics
- Cannot: Apply for drives, student features
```

### Status Values

```
Application Status:
- "applied" → Initial state
- "shortlisted" → In consideration
- "rejected" → Not selected
- "selected" → Offer received
- "withdrawn" → Student withdrew

Drive Status:
- "open" → Accepting applications
- "closed" → Not accepting applications
```

---

## 🔌 API Endpoints Cheat Sheet

### Auth

```
POST   /api/auth/login .................. Login user
POST   /api/auth/register ............... Register user
POST   /api/auth/logout ................. Logout user
POST   /api/auth/refresh-token .......... Refresh access token
GET    /api/auth/verify ................. Verify token
```

### Drives

```
GET    /api/drives ...................... All drives (admin)
GET    /api/drives/eligible ............. My eligible drives (student)
GET    /api/drives/:id .................. Drive details
POST   /api/drives ...................... Create drive (admin)
PUT    /api/drives/:id .................. Update drive (admin)
DELETE /api/drives/:id .................. Delete drive (admin)
GET    /api/drives/:id/applicants ....... View applicants
```

### Applications

```
GET    /api/applications/my-applications  My applications
POST   /api/applications ............... Apply for drive
PATCH  /api/applications/:id/withdraw .. Withdraw application
PATCH  /api/applications/:id/status ... Update status (admin)
```

### Profile

```
GET    /api/profile ..................... Get my profile
PUT    /api/profile ..................... Update profile
POST   /api/profile/resume .............. Upload resume
DELETE /api/profile/resume .............. Delete resume
```

### Notifications

```
GET    /api/notifications ............... Get notifications
GET    /api/notifications/unread-count . Unread count
PATCH  /api/notifications/:id/read ..... Mark as read
PATCH  /api/notifications/mark-all-read Mark all as read
DELETE /api/notifications/:id .......... Delete notification
```

### Analytics

```
GET    /api/analytics/summary ........... Overall stats
GET    /api/analytics/department-stats . Department stats
GET    /api/analytics/drive-stats ...... Drive stats
```

---

## 🐛 Common Issues & Solutions

### Issue: Backend won't start

```bash
# Check MongoDB connection
# Verify .env has MONGODB_URI

# Check port 5000 is available
netstat -ano | findstr :5000

# Check Node version
node --version  # Should be 18+
```

### Issue: Frontend shows blank page

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check console for errors (F12)
# Verify API URL in .env.local
```

### Issue: Login fails

```bash
# Check backend is running
# Check MongoDB connection
# Verify credentials in request
# Check backend logs for errors
```

### Issue: Socket.IO not connecting

```bash
# Check frontend .env.local VITE_SOCKET_URL
# Check backend Socket.IO is initialized
# Check CORS settings in backend
# Check firewall allows WebSocket
```

---

## 📊 Database Queries

### Create Admin User (MongoDB)

```javascript
db.users.insertOne({
  email: "admin@test.com",
  password: "$2a$12$...", // bcrypt hash
  name: "Admin",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

### Create Sample Drive

```javascript
db.placementdrives.insertOne({
  companyName: "Google",
  jobRole: "SDE",
  package: "50 LPA",
  location: "Bangalore",
  status: "open",
  deadline: new Date("2024-12-31"),
  eligibility: {
    minCgpa: 7.0,
    departments: ["CSE", "IT"],
    batches: [2024, 2025],
  },
});
```

### View All Applications

```javascript
db.applications.find().pretty();
```

### Update Application Status

```javascript
db.applications.updateOne(
  { _id: ObjectId("...") },
  { $set: { status: "selected" } }
);
```

---

## 🧪 Testing Flows

### Student Flow

1. Register at /register
2. Login at /login
3. View dashboard at /student
4. Browse drives at /student/drives
5. Apply for drive at /student/drives/:id
6. Track applications at /student/applications
7. Edit profile at /student/profile
8. Check notifications at /student/notifications

### Admin Flow

1. Register/Login as admin
2. View dashboard at /admin
3. Create drive at /admin/drives
4. View applicants for drive
5. Update application status
6. Check analytics at /admin/analytics

### Real-Time Test

1. Open two browser windows
2. Login as admin in one, student in other
3. Admin creates a drive
4. Student sees it appear in real-time
5. Student applies
6. Admin sees application in real-time

---

## 🔐 Security Checklist

- [x] Passwords hashed with bcrypt
- [x] JWT tokens in headers
- [x] Refresh tokens in HTTP-only cookies
- [x] CORS configured
- [x] Input validation
- [x] Role-based access control
- [x] Protected API routes
- [x] Error messages don't leak data
- [x] Tokens expire appropriately
- [x] Rate limiting ready

---

## 📈 Performance Tips

1. **Frontend**

   - Use React DevTools Profiler
   - Check Network tab for API calls
   - Monitor bundle size

2. **Backend**

   - Use MongoDB Compass to analyze queries
   - Check query execution plans
   - Use indexes on frequently queried fields

3. **General**
   - Enable compression
   - Use CDN for static assets
   - Cache API responses where possible

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Set NODE_ENV=production
- [ ] Generate strong JWT secrets
- [ ] Update MongoDB URI to production cluster
- [ ] Update FRONTEND_URL to production domain
- [ ] Update VITE_API_URL and VITE_SOCKET_URL
- [ ] Enable HTTPS/SSL
- [ ] Setup rate limiting
- [ ] Setup monitoring/logging
- [ ] Backup database configuration
- [ ] Test all flows in staging
- [ ] Setup CI/CD pipeline
- [ ] Document deployment steps

---

## 📚 Documentation Files

| File                       | Purpose                     |
| -------------------------- | --------------------------- |
| IMPLEMENTATION_COMPLETE.md | Complete feature overview   |
| ROUTING_STRUCTURE.md       | All routes explained        |
| DEPLOYMENT_GUIDE.md        | Setup and deployment        |
| ARCHITECTURE_DIAGRAM.md    | System architecture         |
| SESSION_SUMMARY.md         | This session's work         |
| API_DOCUMENTATION.md       | API endpoints (existing)    |
| README.md                  | Project overview (existing) |

---

## 🆘 Quick Help

**Where to make changes:**

- New pages? → `src/pages/`
- New components? → `src/components/`
- New API calls? → `src/api/`
- Styling? → `index.css` or component className
- Routing? → `src/App.jsx`
- Backend logic? → `src/controllers/` and `src/services/`
- Database schema? → `src/models/`

**Common imports:**

```javascript
// Pages
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

// API
import { authAPI, driveAPI, applicationAPI } from "../api";

// Components
import { Card, Button, Modal, Spinner } from "../components";

// Utils
import { formatDate, formatRelativeTime } from "../utils/formatters";
```

---

**Last Updated:** 2024
**Version:** Production Ready
**Status:** ✅ Complete

Use this guide as a quick reference while developing! 🎯
