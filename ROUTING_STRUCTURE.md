# Complete Routing Structure

## Frontend Routes (`d:\LTP\frontend\src\App.jsx`)

### Public Routes (No Auth Required)

```
GET / → Redirects to /login (if not authenticated) or dashboard (if authenticated)
GET /login → Login.jsx
GET /register → Register.jsx
GET /unauthorized → Unauthorized.jsx
GET /404 or * → NotFound.jsx
```

### Admin Routes (Role: admin)

Protected by `<PrivateRoute roles={['admin']}>`

```
GET /admin → AdminDashboard.jsx
  - Shows overview stats (total drives, open drives, closed drives)
  - Quick action buttons
  - Admin navigation

GET /admin/drives → AdminDrives.jsx
  - List all placement drives
  - Create new drive (modal form)
  - View applicants for each drive
  - Edit/delete drive options
  - Features:
    * Company name, job role, package, location
    * Eligibility criteria (CGPA, skills, departments, batches)
    * Application deadline
    * Applicant count

GET /admin/analytics → AdminAnalytics.jsx
  - Overall statistics dashboard
  - Applications by status breakdown
  - Top drives by application count
  - Department-wise statistics
  - Placement statistics
```

### Student Routes (Role: student)

Protected by `<PrivateRoute roles={['student']}>`

```
GET /student → StudentDashboard.jsx
  - Welcome message
  - Recent 5 eligible drives
  - Quick links to features
  - Application overview

GET /student/drives → StudentDrives.jsx
  - List all eligible placement drives
  - Filter by eligibility
  - Show company logo, role, package, location, deadline
  - "View Details" button for each drive
  - "Apply Now" button

GET /student/drives/:id → DriveDetails.jsx
  - Full drive details
  - Job description
  - Eligibility criteria
  - Deadline (with visual status indicator)
  - Apply button (if not already applied)
  - Application status (if already applied)
  - Socket.IO real-time updates

GET /student/applications → StudentApplications.jsx
  - List all my applications
  - Status tracking (applied, shortlisted, selected, rejected, withdrawn)
  - Application date
  - Company name and job role
  - Withdraw button (for 'applied' status)
  - Real-time status updates via Socket.IO

GET /student/profile → StudentProfile.jsx
  - Personal information
    * Full name
    * Department
    * Batch year
    * CGPA
    * Phone number
    * Skills (comma-separated)
  - Resume management
    * View uploaded resume
    * Upload new resume
    * Delete resume
  - Edit and save profile changes

GET /student/notifications → StudentNotifications.jsx
  - Notification center
  - Mark as read / Mark all as read
  - Delete individual notifications
  - Search/filter notifications
  - Shows unread count in navbar
```

---

## Route Hierarchy & Protection

```
/                              (Public → Auto-redirect)
├── /login                     (Public)
├── /register                  (Public)
├── /unauthorized              (Public - Error page)
├── /404                       (Public - Error page)
│
├── /admin/*                   (Protected: role=['admin'])
│   ├── /admin                 Dashboard
│   ├── /admin/drives          Drive Management
│   └── /admin/analytics       Analytics
│
├── /student/*                 (Protected: role=['student'])
│   ├── /student               Dashboard
│   ├── /student/drives        Browse Drives
│   ├── /student/drives/:id    Drive Details
│   ├── /student/applications  My Applications
│   ├── /student/profile       My Profile
│   └── /student/notifications Notifications
│
└── * (404)                    Not Found
```

---

## Navigation Flow

### First-Time User

```
1. /login (or /register)
   ↓ (authenticate)
2. Auth check in <AuthContext>
3. Auto-redirect to:
   - /admin (if admin)
   - /student (if student)
```

### Authentication Status

```
Unauthenticated (user = null)
├── Can access: /login, /register, /unauthorized, /404
└── Redirects all other routes to: /login

Authenticated (user exists)
├── Admin (role = 'admin')
│   ├── Can access: /admin, /admin/drives, /admin/analytics
│   └── Redirect if tries /student route: /unauthorized
│
└── Student (role = 'student')
    ├── Can access: /student, /student/*, /student/drives/:id
    └── Redirect if tries /admin route: /unauthorized
```

---

## Component Structure

```
App.jsx (Router & Route Definitions)
├── AuthProvider (provides: isAuthenticated, user, loading, login, logout, register)
│   └── SocketProvider (provides: socket, connected)
│       └── AppRoutes (renders routes based on auth state)
│           ├── PrivateRoute (role-based access control)
│           │   ├── DashboardLayout (Navbar + Content + Footer)
│           │   │   └── Page Components (Dashboard, Drives, Analytics, etc.)
│           │   └── Sub-components (Card, Button, Form, etc.)
│           │
│           └── Public Components
│               ├── Login (uses AuthContext.login)
│               └── Register (uses AuthContext.register)
```

---

## Smart Redirects

```javascript
// In App.jsx AppRoutes component:

// Login/Register pages
- If authenticated → Redirect to /admin (admin) or /student (student)
- If not authenticated → Show page

// Admin routes
- If not authenticated → Redirect to /login
- If authenticated but not admin → Redirect to /unauthorized
- If admin → Show page

// Student routes
- If not authenticated → Redirect to /login
- If authenticated but not student → Redirect to /unauthorized
- If student → Show page

// Root route (/)
- If not authenticated → Redirect to /login
- If authenticated → Redirect to /admin or /student based on role

// Catch-all (*)
- Show 404 NotFound page
```

---

## Navbar Navigation (Dynamic)

The Navbar component (`<Navbar>`) automatically shows different links based on user role:

### Admin Navbar

```
LTP [Logo] | Dashboard | Drives | Analytics | [Bell Icon] | [Logout]
```

### Student Navbar

```
LTP [Logo] | Dashboard | Drives | Applications | Profile | Notifications | [Bell Icon] | [Logout]
```

Mobile menu collapses all links into a dropdown menu.

---

## Socket.IO Integration Points

Routes that use real-time updates:

1. **StudentDashboard** → Listens for new eligible drives
2. **StudentDrives** → Listens for drive status updates
3. **DriveDetails** → Listens for application status changes
4. **StudentApplications** → Listens for status updates
5. **AdminDrives** → Listens for new applications
6. **AdminAnalytics** → Listens for statistics changes

Socket connections automatically manage room joins/leaves based on route changes.

---

## Query Parameters (Future Enhancement)

```
/student/drives?dept=CS&minCGPA=7.0&sort=deadline
/student/applications?status=applied&sort=date
/admin/drives?status=open&search=google
```

---

## Route Statistics

- **Total Routes:** 14 main routes + error routes
- **Protected Routes:** 11 (admin: 3, student: 8)
- **Public Routes:** 4 (login, register, unauthorized, 404)
- **Dynamic Routes:** 1 (/student/drives/:id)
- **Admin Routes:** 3
- **Student Routes:** 6 + 1 dynamic

---

## Implementation Status

✅ **Complete Routes:**

- All 14 main routes implemented
- All page components created
- All route protections in place
- Smart redirects working
- Error pages functional
- Loading states during auth
- Role-based access control
- Socket.IO event handlers ready

Ready for deployment! 🚀
