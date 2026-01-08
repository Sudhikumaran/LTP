# Live Placement Tracking Platform - API Documentation

## Base URL

```
Development: http://localhost:5000/api
Production: https://your-backend-url.com/api
```

## Authentication

Most endpoints require authentication via JWT access token in the Authorization header:

```
Authorization: Bearer <access_token>
```

Refresh tokens are stored in httpOnly cookies.

---

## Auth Endpoints

### Register Student

```http
POST /auth/register
```

**Body:**

```json
{
  "email": "student@example.com",
  "password": "password123",
  "name": "John Doe",
  "department": "Computer Science",
  "batch": 2024,
  "cgpa": 8.5,
  "phone": "+1234567890",
  "skills": ["JavaScript", "React"]
}
```

**Response:** `201 Created`

```json
{
  "success": true,
  "message": "Student registered successfully",
  "data": {
    "id": "userId",
    "email": "student@example.com",
    "role": "student"
  }
}
```

### Login

```http
POST /auth/login
```

**Body:**

```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "userId",
      "email": "student@example.com",
      "role": "student"
    },
    "accessToken": "eyJhbGc..."
  }
}
```

### Refresh Token

```http
POST /auth/refresh
```

**Response:** `200 OK`

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc..."
  }
}
```

### Logout

```http
POST /auth/logout
```

**Response:** `200 OK`

```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Profile Endpoints

### Get Profile

```http
GET /profile/me
```

**Auth Required:** Yes (Student)

**Response:** `200 OK`

```json
{
  "success": true,
  "data": {
    "user": "userId",
    "name": "John Doe",
    "department": "Computer Science",
    "batch": 2024,
    "cgpa": 8.5,
    "skills": ["JavaScript", "React"],
    "resumeUrl": "uploads/resumes/resume-123.pdf",
    "phone": "+1234567890"
  }
}
```

### Update Profile

```http
PUT /profile/me
```

**Auth Required:** Yes (Student)

**Body:**

```json
{
  "name": "John Doe Updated",
  "cgpa": 8.7,
  "skills": ["JavaScript", "React", "Node.js"]
}
```

### Upload Resume

```http
POST /profile/resume
Content-Type: multipart/form-data
```

**Auth Required:** Yes (Student)

**Form Data:**

- `resume`: File (PDF, DOC, DOCX)

**Response:** `200 OK`

```json
{
  "success": true,
  "message": "Resume uploaded successfully",
  "data": {
    "resumeUrl": "uploads/resumes/resume-456.pdf"
  }
}
```

---

## Drive Endpoints

### Create Drive

```http
POST /drives
```

**Auth Required:** Yes (Admin)

**Body:**

```json
{
  "companyName": "TechCorp",
  "logoUrl": "https://example.com/logo.png",
  "jobRole": "Software Engineer",
  "package": "12-15 LPA",
  "location": "Bangalore",
  "description": "Full stack development role...",
  "eligibility": {
    "minCgpa": 7.0,
    "skills": ["JavaScript", "React"],
    "departments": ["Computer Science", "Information Technology"],
    "batches": [2024, 2025]
  },
  "deadline": "2024-12-31T23:59:59Z"
}
```

**Response:** `201 Created`

### Get All Drives

```http
GET /drives?status=open
```

**Auth Required:** Yes

**Query Parameters:**

- `status` (optional): "open" | "closed"

### Get Eligible Drives

```http
GET /drives/eligible
```

**Auth Required:** Yes (Student)

**Response:** Returns only drives the student is eligible for based on their profile.

### Get Drive Details

```http
GET /drives/:id
```

**Auth Required:** Yes

### Update Drive

```http
PATCH /drives/:id
```

**Auth Required:** Yes (Admin)

### Delete Drive

```http
DELETE /drives/:id
```

**Auth Required:** Yes (Admin)

---

## Application Endpoints

### Apply to Drive

```http
POST /applications
```

**Auth Required:** Yes (Student)

**Body:**

```json
{
  "driveId": "driveId"
}
```

### Withdraw Application

```http
DELETE /applications/:id
```

**Auth Required:** Yes (Student)

### Get My Applications

```http
GET /applications/me?status=applied
```

**Auth Required:** Yes (Student)

**Query Parameters:**

- `status` (optional): "applied" | "shortlisted" | "interview" | "selected" | "rejected"

### Get Applications by Drive

```http
GET /applications/drive/:driveId?status=applied
```

**Auth Required:** Yes (Admin)

### Update Application Status

```http
PATCH /applications/:id/status
```

**Auth Required:** Yes (Admin)

**Body:**

```json
{
  "status": "shortlisted"
}
```

### Get Application Stats

```http
GET /applications/drive/:driveId/stats
```

**Auth Required:** Yes (Admin)

**Response:**

```json
{
  "success": true,
  "data": {
    "applied": 50,
    "shortlisted": 20,
    "interview": 10,
    "selected": 5,
    "rejected": 15
  }
}
```

### Export Applications

```http
GET /applications/drive/:driveId/export
```

**Auth Required:** Yes (Admin)

**Response:** CSV file download

---

## Notification Endpoints

### Get Notifications

```http
GET /notifications?isRead=false&limit=50
```

**Auth Required:** Yes

### Get Unread Count

```http
GET /notifications/unread-count
```

**Auth Required:** Yes

### Mark as Read

```http
PATCH /notifications/:id/read
```

**Auth Required:** Yes

### Mark All as Read

```http
PATCH /notifications/read-all
```

**Auth Required:** Yes

---

## Analytics Endpoints (Admin Only)

### Get Summary

```http
GET /analytics/summary
```

**Auth Required:** Yes (Admin)

**Response:**

```json
{
  "success": true,
  "data": {
    "totalDrives": 25,
    "openDrives": 10,
    "closedDrives": 15,
    "totalApplications": 500,
    "totalStudents": 200,
    "applicationsByStatus": {
      "applied": 200,
      "shortlisted": 100,
      "interview": 50,
      "selected": 30,
      "rejected": 120
    },
    "selectionRatio": "6.00%"
  }
}
```

### Get Department-wise Stats

```http
GET /analytics/department
```

**Auth Required:** Yes (Admin)

### Get Drive-wise Stats

```http
GET /analytics/drives
```

**Auth Required:** Yes (Admin)

---

## Socket.IO Events

### Connection

Connect to Socket.IO server with access token:

```javascript
const socket = io("http://localhost:5000", {
  auth: { token: accessToken },
});
```

### Events to Listen

**drive:new** - New eligible drive created

```javascript
socket.on("drive:new", (data) => {
  // data.drive contains drive details
});
```

**application:status** - Application status changed

```javascript
socket.on("application:status", (data) => {
  // data: { applicationId, driveId, status, companyName }
});
```

**drive:updated** - Drive details updated

```javascript
socket.on("drive:updated", (data) => {
  // data.drive contains updated drive
});
```

### Events to Emit

**join:drive** - Subscribe to drive room

```javascript
socket.emit("join:drive", { driveId: "driveId" });
```

**leave:drive** - Unsubscribe from drive room

```javascript
socket.emit("leave:drive", { driveId: "driveId" });
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message"
}
```

### Common Status Codes

- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error
