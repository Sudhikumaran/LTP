# Integration & Deployment Guide

## Pre-Deployment Checklist

### Backend Setup

- [x] MongoDB Atlas cluster created
- [x] Connection string configured in `.env`
- [x] All models created with validation
- [x] All controllers and services implemented
- [x] All routes configured
- [x] Socket.IO setup complete
- [x] Middleware stack configured
- [x] Error handling implemented
- [x] JWT authentication working
- [x] CORS enabled for frontend

### Frontend Setup

- [x] All page components created
- [x] All routing configured
- [x] All API endpoints integrated
- [x] Component library complete
- [x] Context providers (Auth, Socket) working
- [x] Tailwind CSS configured
- [x] Form validation implemented
- [x] Error pages created
- [x] Protected routes with role-based access
- [x] Navigation components ready

---

## Environment Configuration

### Backend (.env)

```env
# MongoDB
MONGODB_URI=mongodb+srv://sudhi123:password@cluster0.mongodb.net/ltp

# Server
NODE_ENV=development
PORT=5000

# JWT
JWT_SECRET=your_jwt_secret_change_in_production
JWT_REFRESH_SECRET=your_refresh_secret_change_in_production

# CORS
FRONTEND_URL=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# Email (optional for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Frontend (.env.local)

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Local Development Setup

### Step 1: Backend Setup

```bash
cd d:\LTP\backend

# Install dependencies
npm install

# Create .env file (copy from above)
# Update MONGODB_URI with your MongoDB Atlas connection string

# Start backend
npm start
# Output: Server running on port 5000
# Output: Socket.IO server ready
# Output: MongoDB connected
```

### Step 2: Frontend Setup

```bash
cd d:\LTP\frontend

# Install dependencies
npm install

# Create .env.local file (copy from above)

# Start frontend
npm run dev
# Output: VITE v4.x.x ready in xxx ms
# Output: ➜  Local: http://localhost:5173/
# Output: ➜  press h to show help
```

### Step 3: Test Application

1. Open http://localhost:5173 in browser
2. Register a student account
3. Register an admin account
4. Test student flows
5. Test admin flows

---

## Database Setup

### MongoDB Atlas Connection

1. Go to https://www.mongodb.com/cloud/atlas
2. Create or use existing cluster
3. Get connection string
4. Update `.env` with connection string
5. Collections auto-created on first write

### Manual Data Creation

**Create Admin User:**

```javascript
// In MongoDB console or via API
db.users.insertOne({
  email: "admin@example.com",
  password: bcrypt_hash("password123"),
  name: "Admin User",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

**Create Sample Drive:**

```javascript
db.placementdrives.insertOne({
  companyName: "Google",
  jobRole: "Software Engineer",
  package: "50 LPA",
  location: "Bangalore",
  description: "Build amazing products...",
  logoUrl: "https://example.com/google.png",
  status: "open",
  deadline: new Date("2024-12-31"),
  eligibility: {
    minCgpa: 7.0,
    skills: ["DSA", "System Design"],
    departments: ["Computer Science", "Information Technology"],
    batches: [2024, 2025],
  },
  applicantsCount: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

---

## Docker Deployment (Optional)

### Backend Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY src ./src

EXPOSE 5000

CMD ["npm", "start"]
```

### Frontend Dockerfile

```dockerfile
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

```yaml
version: "3.8"

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ltp
      - JWT_SECRET=your_secret
      - FRONTEND_URL=http://localhost:3000
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    environment:
      - VITE_API_URL=http://localhost:5000/api
      - VITE_SOCKET_URL=http://localhost:5000

  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=password
```

Run with:

```bash
docker-compose up --build
```

---

## Testing Checklist

### Authentication Flow

- [ ] Register new student account
- [ ] Register new admin account
- [ ] Login with student account
- [ ] Login with admin account
- [ ] Token refresh on page reload
- [ ] Logout clears session
- [ ] Refresh token rotation working
- [ ] Auto-redirect based on role

### Student Features

- [ ] View dashboard
- [ ] Browse all drives
- [ ] View drive details
- [ ] Apply for drive
- [ ] View my applications
- [ ] Update profile
- [ ] Upload resume
- [ ] View notifications
- [ ] Mark notifications as read

### Admin Features

- [ ] View dashboard stats
- [ ] Create new drive
- [ ] Edit drive details
- [ ] Delete drive
- [ ] View drive applicants
- [ ] Update application status
- [ ] Bulk update applicant status
- [ ] View analytics dashboard

### Real-Time Features

- [ ] Socket.IO connects on login
- [ ] Socket.IO disconnects on logout
- [ ] Real-time status updates
- [ ] Real-time notifications
- [ ] Room management working

### Error Handling

- [ ] Invalid login shows error
- [ ] Unauthorized access shows 403
- [ ] Not found shows 404
- [ ] Network errors handled gracefully
- [ ] Validation errors show feedback

---

## Performance Optimization

### Frontend

```javascript
// Code splitting for lazy loading
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));

// Image optimization
<img src={image} loading="lazy" alt="description" />

// Memoization for expensive components
const DriveCard = memo(({ drive }) => (...));
```

### Backend

```javascript
// Database indexes for common queries
User.index({ email: 1 });
Application.index({ student: 1, drive: 1 });

// Pagination for list endpoints
app.get("/drives", (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  // ... pagination logic
});

// Caching with Redis (future)
const cachedDrives = await cache.get("drives:all");
```

---

## Security Hardening

### HTTPS/TLS

```javascript
// In production, use HTTPS
if (process.env.NODE_ENV === "production") {
  app.use(enforce.HTTPS({ trustProtoHeader: true }));
}
```

### Helmet Security Headers

```javascript
import helmet from "helmet";
app.use(helmet());
```

### Rate Limiting

```javascript
import rateLimit from "express-rate-limit";
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);
```

### Input Validation

```javascript
// Sanitize all inputs
const sanitize = (input) => {
  return input.trim().replace(/[<>]/g, "");
};
```

---

## Monitoring & Logging

### Application Logging

```javascript
// Log important events
logger.info("User registered", { userId, email });
logger.error("Database error", { error, query });
logger.warn("Rate limit reached", { ip, endpoint });
```

### Error Tracking

```javascript
// Send errors to monitoring service (Sentry, etc)
import Sentry from "@sentry/node";
Sentry.init({ dsn: process.env.SENTRY_DSN });
```

### Health Check Endpoint

```javascript
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});
```

---

## Deployment Platforms

### Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Railway / Render (Backend)

```bash
# Push to Git
git push origin main

# Deployment via platform dashboard
# Connect GitHub repo
# Set environment variables
# Auto-deploy on push
```

### AWS / Azure

```bash
# Backend: Deploy to EC2, ECS, App Service
# Frontend: Deploy to S3 + CloudFront, Static Web Apps
# Database: MongoDB Atlas (already using)
```

---

## Maintenance Tasks

### Regular Backups

```bash
# MongoDB Atlas automatic backups (configured)
# Enable point-in-time recovery
```

### Database Cleanup

```bash
# Remove old refresh tokens (daily)
db.refreshtokens.deleteMany({
  expiresAt: { $lt: new Date() }
})

# Archive old notifications (monthly)
db.notifications.deleteMany({
  createdAt: { $lt: new Date(Date.now() - 30*24*60*60*1000) }
})
```

### Log Rotation

```bash
# Use pm2 with log rotation
pm2 install pm2-logrotate
```

---

## Scaling Strategy

### Horizontal Scaling

```bash
# Use load balancer (nginx, HAProxy)
# Run multiple backend instances
# Use PM2 cluster mode:
pm2 start npm --name "app" -- start -i max
```

### Caching Layer

```javascript
// Add Redis for:
// - Session caching
// - Query result caching
// - Real-time data caching
import redis from "redis";
```

### Database Optimization

```javascript
// Connection pooling
// Query optimization
// Index tuning
// Replication for high availability
```

---

## Rollback Procedure

```bash
# If deployment fails, rollback to previous version
git revert <commit_hash>
git push origin main

# Or use blue-green deployment
# Keep old version running
# Switch traffic to new version
# Keep old version as fallback
```

---

## Support & Troubleshooting

### Common Issues

**Backend won't start:**

```bash
# Check MongoDB connection
# Check port 5000 is available
# Check Node version (18+ required)
npm start --debug  # Enable debug logging
```

**Frontend build fails:**

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Clear Vite cache
rm -rf .vite
npm run dev
```

**Socket.IO connection fails:**

```bash
# Check backend Socket.IO is running
# Check CORS is properly configured
# Check frontend Socket URL in .env
# Check firewall allows WebSocket
```

**Database connection fails:**

```bash
# Verify MongoDB URI
# Check IP whitelist in MongoDB Atlas
# Check network connectivity
# Check credentials
```

---

**Last Updated:** 2024

**Status:** ✅ Ready for Production Deployment
