# Live Placement Tracking Platform

A production-ready web platform for colleges to manage placement drives, replacing WhatsApp-based coordination with a secure, scalable, real-time system.

## 🚀 Tech Stack

### Backend

- Node.js & Express.js
- MongoDB & Mongoose
- Socket.IO (real-time updates)
- JWT Authentication
- Bcrypt password hashing

### Frontend

- React.js
- Tailwind CSS
- React Router
- Axios
- Socket.IO Client

## 📁 Project Structure

```
LTP/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── socket/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── layouts/
    │   ├── pages/
    │   ├── utils/
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    └── package.json
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Update environment variables in `.env`:

```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ltp
JWT_ACCESS_SECRET=your_secure_access_secret_here
JWT_REFRESH_SECRET=your_secure_refresh_secret_here
CORS_ORIGIN=http://localhost:5173
```

5. Start the server:

```bash
# Development
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Update environment variables in `.env`:

```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

5. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 👥 User Roles

### Admin (Placement Cell)

- Create and manage placement drives
- Define eligibility criteria
- View applicants and update status
- Access analytics dashboard
- Export applicant data (CSV)

### Student

- View eligible drives only
- Apply to placement drives
- Track application status in real-time
- Manage profile and resume
- Receive live notifications

## 🔑 Key Features

### Real-Time Notifications

- Socket.IO integration for instant updates
- Students notified when new eligible drives are added
- Live status updates for applications

### Security

- JWT access + refresh token strategy
- Password hashing with bcrypt
- Role-based authorization
- Input validation with Joi
- Rate limiting
- CORS protection

### Eligibility Filtering

- Automatic filtering based on:
  - CGPA
  - Department
  - Batch
  - Skills

## 📊 API Endpoints

### Authentication

- `POST /api/auth/register` - Student registration
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - Logout

### Profile

- `GET /api/profile/me` - Get profile
- `PUT /api/profile/me` - Update profile
- `POST /api/profile/resume` - Upload resume

### Drives

- `POST /api/drives` - Create drive (Admin)
- `GET /api/drives` - Get all drives
- `GET /api/drives/eligible` - Get eligible drives (Student)
- `GET /api/drives/:id` - Get drive details
- `PATCH /api/drives/:id` - Update drive (Admin)
- `DELETE /api/drives/:id` - Delete drive (Admin)

### Applications

- `POST /api/applications` - Apply to drive
- `GET /api/applications/me` - Get my applications
- `GET /api/applications/drive/:driveId` - Get drive applications (Admin)
- `PATCH /api/applications/:id/status` - Update status (Admin)
- `GET /api/applications/drive/:driveId/export` - Export CSV (Admin)

### Analytics (Admin)

- `GET /api/analytics/summary` - Overall statistics
- `GET /api/analytics/department` - Department-wise stats
- `GET /api/analytics/drives` - Drive-wise stats

## 🚀 Deployment

### Backend (Render/Railway)

1. Push code to GitHub
2. Create new Web Service
3. Set environment variables
4. Deploy

### Frontend (Vercel)

1. Push code to GitHub
2. Import project to Vercel
3. Set environment variables:
   - `VITE_API_URL`: Your backend URL
   - `VITE_SOCKET_URL`: Your backend URL
4. Deploy

### Database (MongoDB Atlas)

1. Create cluster
2. Create database user
3. Whitelist IP addresses
4. Get connection string
5. Update `MONGO_URI` in backend

## 📝 Default Admin Account

To create an admin account, you'll need to directly insert into the database or modify the registration endpoint temporarily. Example admin user:

```javascript
{
  email: "admin@college.edu",
  password: "hashed_password", // Use bcrypt to hash
  role: "admin"
}
```

## 🔧 Environment Variables

### Backend

- `NODE_ENV` - development/production
- `PORT` - Server port
- `MONGO_URI` - MongoDB connection string
- `JWT_ACCESS_SECRET` - Access token secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `CORS_ORIGIN` - Frontend URL
- `ACCESS_TOKEN_EXPIRY` - Access token expiry (e.g., 15m)
- `REFRESH_TOKEN_EXPIRY` - Refresh token expiry (e.g., 7d)

### Frontend

- `VITE_API_URL` - Backend API URL
- `VITE_SOCKET_URL` - Socket.IO server URL

## 📦 Build for Production

### Backend

```bash
npm start
```

### Frontend

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🐛 Troubleshooting

### CORS Issues

Ensure `CORS_ORIGIN` in backend matches your frontend URL exactly.

### Socket Connection Issues

- Check `SOCKET_CORS_ORIGIN` in backend
- Verify `VITE_SOCKET_URL` in frontend
- Ensure WebSocket is enabled on hosting platform

### Database Connection

- Verify MongoDB URI format
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

## 📄 License

ISC

## 👨‍💻 Support

For issues and questions, please create an issue in the repository.
