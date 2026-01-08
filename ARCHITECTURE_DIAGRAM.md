# Complete Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       LIVE PLACEMENT TRACKING PLATFORM                      │
└─────────────────────────────────────────────────────────────────────────────┘

                              FRONTEND (React 18 + Vite)
                          http://localhost:5173 | PROD URL
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                               │
│  ┌──────────────────┐         ┌──────────────────┐                          │
│  │   App.jsx        │         │   App.jsx        │                          │
│  │  - Routing       │────────▶│  - Route Config  │                          │
│  │  - Providers     │         │  - Error Pages   │                          │
│  └──────────────────┘         │  - Protected     │                          │
│           │                   │    Routes        │                          │
│           │                   └──────────────────┘                          │
│           │                           │                                     │
│  ┌────────┴────────┬──────────────────┴─────────────┐                      │
│  │                 │                                  │                      │
│  ▼                 ▼                                  ▼                      │
│ ┌─────────────┐ ┌──────────────┐             ┌──────────────┐              │
│ │  AuthContext│ │SocketContext │ ────────── │  PrivateRoute│              │
│ │             │ │  (Socket.IO) │            │              │              │
│ │ - login()   │ │              │            │ - Role check │              │
│ │ - register()│ │ - connect()  │            │ - Auth check │              │
│ │ - logout()  │ │ - rooms      │            │              │              │
│ │ - user      │ │ - events     │            └──────────────┘              │
│ │ - loading   │ └──────────────┘                    │                      │
│ └─────────────┘         │                           │                      │
│        │                │                           │                      │
│        │                └───────────┬───────────────┘                      │
│        │                            │                                      │
│        │                  ┌─────────▼────────┐                            │
│        │                  │   Page Routes    │                            │
│        │                  └─────────┬────────┘                            │
│        │                            │                                      │
│   ┌────┴────────────────────────────┼────────────────────────────┐        │
│   │                                  │                            │        │
│   ▼                                  ▼                            ▼        │
│ ┌──────────────────┐    ┌─────────────────────┐    ┌──────────────────┐ │
│ │ Public Pages     │    │ Student Pages (6)   │    │ Admin Pages (3)  │ │
│ │                  │    │                     │    │                  │ │
│ │ - Login          │    │ - Dashboard         │    │ - Dashboard      │ │
│ │ - Register       │    │ - Drives (Browse)   │    │ - Drives         │ │
│ │ - 404/403 Pages  │    │ - Drive Details     │    │ - Analytics      │ │
│ └──────────────────┘    │ - Applications      │    └──────────────────┘ │
│                         │ - Profile           │                         │
│                         │ - Notifications     │                         │
│                         └─────────────────────┘                         │
│                                  │                                       │
│                                  │                                       │
│  ┌────────────────────────────────┴────────────────────┐                │
│  │           Shared Components                         │                │
│  │                                                     │                │
│  │ Button, Card, Badge, Form, Modal, Navbar, Spinner │                │
│  └────────────────┬────────────────────────────────────┘                │
│                   │                                                     │
│   ┌───────────────┴───────────────┐                                    │
│   │      API Layer (6 modules)     │                                    │
│   │                               │                                    │
│   │ authAPI ──────┐               │                                    │
│   │ driveAPI ─────┼──────┐        │                                    │
│   │ applicationAPI┼──────┼──┐     │                                    │
│   │ profileAPI ───┼──────┼──┼──┐  │                                    │
│   │ notificationAPI─────┐│  │  │  │                                    │
│   │ analyticsAPI ───────┤│  │  │  │                                    │
│   │                      │  │  │  │                                    │
│   └──────────────────────┼──┼──┼──┘                                    │
│                          │  │  │                                       │
│   ┌──────────────────────┴──┴──┴─────────────────────────────────┐    │
│   │              Axios Instance (axios.js)                       │    │
│   │                                                              │    │
│   │ - Auto token refresh on 401                                │    │
│   │ - Headers with auth token                                  │    │
│   │ - Error handling                                           │    │
│   │ - Request/response interceptors                            │    │
│   └──────────────────────┬───────────────────────────────────────┘   │
│                          │                                             │
└──────────────────────────┼─────────────────────────────────────────────┘
                           │
                           │ HTTPS/WS
                           │
                           ▼
      ┌────────────────────────────────────────────────────────┐
      │      BACKEND (Node.js + Express + Socket.IO)           │
      │         http://localhost:5000 | PROD URL               │
      └────────────────────────────────────────────────────────┘
      │                                                          │
      │  ┌──────────────────────────────────────────────────┐  │
      │  │  server.js - Express + Socket.IO Bootstrap       │  │
      │  │  - HTTP Server (port 5000)                       │  │
      │  │  - Socket.IO Setup                               │  │
      │  │  - Middleware Stack                              │  │
      │  │  - Route Mounting                                │  │
      │  └──────────────────────────────────────────────────┘  │
      │         │                          │                    │
      │         ▼                          ▼                    │
      │  ┌─────────────────┐      ┌────────────────────┐      │
      │  │ Middleware      │      │ Socket.IO Manager  │      │
      │  │                 │      │                    │      │
      │  │ - Auth          │      │ - Room join        │      │
      │  │ - Validation    │      │ - Room leave       │      │
      │  │ - Error Handler │      │ - Event listeners  │      │
      │  │ - Async Wrapper │      │ - Broadcasting     │      │
      │  │ - CORS          │      │ - Reconnection     │      │
      │  │ - Rate Limiter  │      └────────────────────┘      │
      │  └─────────────────┘              │                    │
      │         │                         │                    │
      │         └─────────────┬───────────┘                    │
      │                       │                                │
      │   ┌──────────────────▼────────────────────┐           │
      │   │      Route Modules (6)                │           │
      │   │                                       │           │
      │   │ authRoutes ────────────┐              │           │
      │   │ driveRoutes ───────────┼──┐           │           │
      │   │ applicationRoutes ─────┼──┼──┐        │           │
      │   │ profileRoutes ─────────┼──┼──┼──┐     │           │
      │   │ notificationRoutes ────┼──┼──┼──┼──┐  │           │
      │   │ analyticsRoutes ───────┤  │  │  │  │  │           │
      │   └───────────────────┬────┼──┼──┼──┼──┘  │           │
      │                       │    │  │  │  │     │           │
      │   ┌───────────────────┴────┴──┴──┴──┴──┐  │           │
      │   │   Controllers (6)                  │  │           │
      │   │                                    │  │           │
      │   │ authController                    │  │           │
      │   │ driveController                   │  │           │
      │   │ applicationController             │  │           │
      │   │ profileController                 │  │           │
      │   │ notificationController            │  │           │
      │   │ analyticsController               │  │           │
      │   └────────────┬─────────────────────┘  │           │
      │                │                        │           │
      │   ┌────────────▼──────────────────────┐ │           │
      │   │  Services Layer (6)               │ │           │
      │   │                                   │ │           │
      │   │ authService                       │ │           │
      │   │ driveService                      │ │           │
      │   │ applicationService                │ │           │
      │   │ profileService                    │ │           │
      │   │ notificationService               │ │           │
      │   │ analyticsService                  │ │           │
      │   └────────────┬──────────────────────┘ │           │
      │                │                        │           │
      │   ┌────────────▼──────────────────────┐ │           │
      │   │   Models (6) - Mongoose           │ │           │
      │   │                                   │ │           │
      │   │ User ──────┐                      │ │           │
      │   │ StudentProfile ───────┐           │ │           │
      │   │ PlacementDrive ───────┼───┐       │ │           │
      │   │ Application ──────────┼───┼──┐    │ │           │
      │   │ Notification ─────────┤   │  │    │ │           │
      │   │ RefreshToken ─────────┤   │  │    │ │           │
      │   └───────────────────────┼───┼──┼────┘ │           │
      │                           │   │  │      │           │
      └───────────────────────────┼───┼──┼──────┘           │
                                  │   │  │                  │
                                  ▼   ▼  ▼                  │
      ┌──────────────────────────────────────────────────────┐│
      │  MongoDB Atlas Cloud Database (Cluster0)             ││
      │  mongodb+srv://sudhi123:***@cluster0.mongodb.net/ltp ││
      │                                                       ││
      │  Collections:                                        ││
      │  - users                                             ││
      │  - studentprofiles                                   ││
      │  - placementdrives                                   ││
      │  - applications                                      ││
      │  - notifications                                     ││
      │  - refreshtokens                                     ││
      └──────────────────────────────────────────────────────┘│
                                                              │
      ┌──────────────────────────────────────────────────────┐│
      │            Environment Variables                     ││
      │                                                       ││
      │ Backend (.env):                                      ││
      │ - MONGODB_URI                                        ││
      │ - JWT_SECRET / JWT_REFRESH_SECRET                    ││
      │ - NODE_ENV (development/production)                  ││
      │ - PORT (5000)                                        ││
      │ - FRONTEND_URL                                       ││
      │                                                       ││
      │ Frontend (.env.local):                               ││
      │ - VITE_API_URL                                       ││
      │ - VITE_SOCKET_URL                                    ││
      └──────────────────────────────────────────────────────┘│
```

## Data Flow Diagram

```
                        USER INTERACTION
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Frontend Component │
                    │   (React Page)      │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   API Call via      │
                    │  Axios Instance     │
                    └──────────┬──────────┘
                               │
                ┌──────────────┴──────────────┐
                │                            │
                ▼                            ▼
        ┌──────────────────┐      ┌──────────────────┐
        │  Token Check     │      │ Socket.IO Event  │
        │  & Refresh       │      │                  │
        └────────┬─────────┘      └──────────────────┘
                 │                          │
                 ▼                          ▼
        ┌──────────────────┐      ┌──────────────────┐
        │ Backend Route    │      │ Socket Handler   │
        │ Handler          │      │                  │
        └────────┬─────────┘      └────────┬─────────┘
                 │                         │
                 ▼                         ▼
        ┌──────────────────┐      ┌──────────────────┐
        │  Middleware      │      │ Broadcast to     │
        │  - Auth check    │      │ Connected        │
        │  - Validation    │      │ Clients          │
        └────────┬─────────┘      └──────────────────┘
                 │
                 ▼
        ┌──────────────────┐
        │  Controller      │
        │  Processes       │
        │  Request         │
        └────────┬─────────┘
                 │
                 ▼
        ┌──────────────────┐
        │   Service        │
        │   - Business     │
        │     logic        │
        │   - Validation   │
        │   - Filtering    │
        └────────┬─────────┘
                 │
                 ▼
        ┌──────────────────┐
        │   Model Query    │
        │   - MongoDB      │
        │   - Mongoose     │
        └────────┬─────────┘
                 │
                 ▼
        ┌──────────────────┐
        │   Response       │
        │   - JSON format  │
        │   - Error info   │
        └────────┬─────────┘
                 │
                 ▼
        ┌──────────────────┐
        │  Frontend        │
        │  - Update state  │
        │  - Re-render UI  │
        │  - Show feedback │
        └──────────────────┘
```

## Authentication Flow

```
    ┌─────────────────────────────────────────────────────────────┐
    │                   AUTHENTICATION FLOW                        │
    └─────────────────────────────────────────────────────────────┘

1. LOGIN
   ┌──────────────────────────────────────┐
   │  User enters email & password        │
   │  Clicks "Login"                      │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  POST /api/auth/login                │
   │  Body: { email, password }           │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Backend validates credentials       │
   │  - Find user by email                │
   │  - Compare password hash             │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Generate tokens:                    │
   │  - Access Token (15 min)             │
   │  - Refresh Token (7 days)            │
   │  Store refresh token in DB           │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Response with tokens:               │
   │  - Access in response body           │
   │  - Refresh in HTTP-only cookie       │
   │  - User data                         │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Frontend stores token & redirects   │
   │  - Token → localStorage              │
   │  - Cookie → auto-managed             │
   │  - Redirect to /admin or /student    │
   └──────────────────────────────────────┘

2. SUBSEQUENT REQUESTS
   ┌──────────────────────────────────────┐
   │  Axios interceptor adds token        │
   │  Authorization: Bearer <token>       │
   │  to every request                    │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Backend verifies token              │
   │  - Decode & validate JWT             │
   │  - Check user exists                 │
   │  - Proceed with request              │
   └──────────────────────────────────────┘

3. TOKEN REFRESH
   ┌──────────────────────────────────────┐
   │  Access token expires (15 min)       │
   │  Backend returns 401                 │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Axios interceptor catches 401       │
   │  Sends refresh token                 │
   │  POST /api/auth/refresh-token        │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Backend validates refresh token     │
   │  - Check if not revoked              │
   │  - Check expiration                  │
   │  - Generate new access token         │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Response with new access token      │
   │  Retry original request              │
   └──────────────────────────────────────┘

4. LOGOUT
   ┌──────────────────────────────────────┐
   │  User clicks "Logout"                │
   │  POST /api/auth/logout               │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Backend:                            │
   │  - Mark refresh token as revoked     │
   │  - Clear session                     │
   └────────────────┬─────────────────────┘
                    │
                    ▼
   ┌──────────────────────────────────────┐
   │  Frontend:                           │
   │  - Remove token from localStorage    │
   │  - Clear auth state                  │
   │  - Redirect to /login                │
   └──────────────────────────────────────┘
```

## Real-Time Socket.IO Flow

```
┌────────────────────────────────────────────────────────────────┐
│               SOCKET.IO REAL-TIME UPDATES                      │
└────────────────────────────────────────────────────────────────┘

CLIENT SIDE (Frontend)
├── Socket connects on user login
├── Join room: "user:{userId}"
├── Listen for events:
│   ├── "drive:new" → New drive created
│   ├── "application:updated" → Status changed
│   └── "notification:new" → New notification
└── Emit on user action:
    └── "notification:read" → Mark as read

SERVER SIDE (Backend)
├── Socket authenticates with JWT token
├── Create room for each user
├── Listen for client events
├── Emit to rooms when data changes:
│   ├── Admin creates drive → emit to all students
│   ├── Admin updates status → emit to applicant
│   └── New notification → emit to recipient
└── Handle disconnections & cleanup

FLOW EXAMPLE: Apply for Drive
1. Student clicks "Apply" button
2. Frontend emits application:apply event via Socket
3. Backend receives, validates, saves to DB
4. Backend emits "application:created" to:
   - Admin room (new applicant)
   - Student room (confirmation)
5. Frontend updates UI in real-time
```

---

**This architecture diagram provides a complete overview of the Live Placement Tracking Platform's components, data flow, authentication, and real-time communication.**
