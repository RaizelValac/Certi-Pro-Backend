# 🎓 Certi-Pro Backend API

A robust backend API for the Certi-Pro Certificate Issuance & Verification Platform. 

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Database Setup](#-database-setup)
- [Running the Server](#-running-the-server)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Default Accounts](#-default-accounts)

---

## ✨ Features

### Authentication
- ✅ User & Organization Registration
- ✅ Email Verification (6-digit code)
- ✅ Login with JWT
- ✅ Google OAuth (Users & Organizations)
- ✅ Password Reset Flow
- ✅ Remember Me (7-day sessions)

### User Dashboard
- ✅ Dashboard Statistics
- ✅ Certificate QR Views Tracking
- ✅ Recent Activities
- ✅ Earned Certificates (Platform & Organization)
- ✅ Certificate Download with Template Selection
- ✅ Certificate Sharing

### Skills & Courses
- ✅ Browse All Skills (with filters & search)
- ✅ Trending Skills
- ✅ Skill Categories
- ✅ Cooldown System for Retakes

### Certificate Verification
- ✅ Public QR Code Verification
- ✅ Styled Certificate Display
- ✅ View Count Tracking

---

## 🛠 Tech Stack

| Component | Technology |
|-----------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT + Passport.js |
| Email | Nodemailer (Gmail SMTP) |
| QR Codes | qrcode |
| Validation | express-validator |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign Up](https://www.mongodb.com/atlas)
- **Gmail Account** (for sending emails)
- **Google Cloud Console Account** (for OAuth) - [Console](https://console.cloud.google.com/)

 Initialize Project & Install Dependencies

```bash
npm install express mongoose bcryptjs jsonwebtoken nodemailer passport passport-google-oauth20 cors dotenv express-validator qrcode uuid
npm install -D nodemon
```

## 🗄 Database Setup

### Seed the Database: 

Run this command to populate initial data (skills, templates, admin user):

```bash
npm run seed
```

This will create:
- 20 Skills (OOP, DSA, Python, JavaScript, etc.)
- 6 Certificate Templates
- 1 Admin User

### Clear Database (Optional):

```bash
node src/seeders/clear.js
```

⚠️ **Warning:** This deletes ALL data! 

---

## ▶️ Running the Server

### Development Mode (with auto-reload):

```bash
npm run dev
```

### Production Mode:

```bash
npm start
```

### Verify Server is Running:

Open browser or use curl:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Certi-Pro API is running"
}
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register/user` | Register new user | Public |
| POST | `/auth/register/organization` | Register new organization | Public |
| POST | `/auth/login` | Login (user or org) | Public |
| POST | `/auth/verify-email` | Verify email with code | Public |
| POST | `/auth/resend-code` | Resend verification/reset code | Public |
| POST | `/auth/forgot-password` | Request password reset | Public |
| POST | `/auth/verify-reset-code` | Verify reset code | Public |
| POST | `/auth/reset-password` | Reset password | Public |
| GET | `/auth/google? type=user` | Google OAuth (User) | Public |
| GET | `/auth/google?type=organization` | Google OAuth (Org) | Public |
| GET | `/auth/me` | Get current user | Private |

### User Dashboard Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/user/dashboard/stats` | Get dashboard statistics | Private |
| GET | `/user/certificates` | Get earned certificates | Private |
| GET | `/user/certificates/qr-views` | Get QR view stats | Private |
| GET | `/user/certificates/: id` | Get single certificate | Private |
| GET | `/user/certificates/:id/download` | Download certificate | Private |
| POST | `/user/certificates/:id/share` | Share certificate | Private |
| GET | `/user/templates` | Get available templates | Private |
| GET | `/user/activities` | Get recent activities | Private |

### Skills Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/skills` | Get all skills | Public |
| GET | `/skills/trending` | Get trending skills | Public |
| GET | `/skills/categories` | Get all categories | Public |
| GET | `/skills/: id` | Get skill details | Public |
| GET | `/skills/:id/can-attempt` | Check if can attempt | Private |
| GET | `/skills/:id/progress` | Get user's skill progress | Private |

### Certificate Verification Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/verify/:code` | Full certificate verification | Public |
| GET | `/verify/:code/display` | Get certificate display data | Public |
| GET | `/verify/:code/quick` | Quick validity check | Public |

---

## 📁 Project Structure

```
certi-pro-backend/
├── src/
│   ├── config/
│   │   ├── db.js                    # MongoDB connection
│   │   └── passport.js              # Google OAuth config
│   │
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   ├── Organization.js          # Organization schema
│   │   ├── Skill.js                 # Skill/Course schema
│   │   ├── Certificate.js           # Platform certificate schema
│   │   ├── OrgCertificate. js        # Org-issued certificate schema
│   │   ├── Activity.js              # User activity schema
│   │   └── Template.js              # Certificate template schema
│   │
│   ├── controllers/
│   │   ├── auth.controller.js       # Authentication logic
│   │   ├── user.controller.js       # User dashboard logic
│   │   ├── skill.controller.js      # Skills/courses logic
│   │   └── verify.controller.js     # Certificate verification logic
│   │
│   ├── routes/
│   │   ├── auth.routes.js           # Auth routes
│   │   ├── user.routes.js           # User routes
│   │   ├── skill.routes.js          # Skill routes
│   │   ├── certificate.routes.js    # Certificate routes
│   │   └── verify.routes.js         # Public verification routes
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js       # JWT & role verification
│   │   ├── error.middleware.js      # Global error handler
│   │   └── validate.middleware.js   # Request validation
│   │
│   ├── validators/
│   │   ├── auth.validator.js        # Auth input validation
│   │   ├── user.validator.js        # User input validation
│   │   └── skill.validator.js       # Skill input validation
│   │
│   ├── utils/
│   │   ├── sendEmail.js             # Email utilities
│   │   ├── generateQR.js            # QR code generation
│   │   └── helpers.js               # Helper functions
│   │
│   ├── seeders/
│   │   ├── index.js                 # Main seeder script
│   │   ├── skills.seed.js           # Skills seed data
│   │   ├── templates.seed.js        # Templates seed data
│   │   └── clear.js                 # Clear database script
│   │
│   └── app.js                       # Express app setup
│
├── . env                             # Environment variables
├── .env.example                     # Environment template
├── .gitignore                       # Git ignore file
├── package.json                     # Dependencies
├── README.md                        # Documentation
└── server.js                        # Entry point
```

---

## 👤 Default Accounts

After running `npm run seed`, these accounts are available:

### Admin Account
- **Email:** admin@certipro.com
- **Password:** Admin@123456
- **Role:** admin

⚠️ **Important:** Change the admin password immediately in production!

---

## 🧪 Testing the API

### Using cURL:

```bash
# Health Check
curl http://localhost:5000/api/health

# Register User
curl -X POST http://localhost:5000/api/auth/register/user \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "Test@123456",
    "confirmPassword": "Test@123456",
    "termsAccepted": "true"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123456"
  }'

# Get Skills (Public)
curl http://localhost:5000/api/skills

# Get Trending Skills
curl http://localhost:5000/api/skills/trending
```

### Using Postman:

1. Import the API endpoints
2. Set base URL to `http://localhost:5000/api`
3. For protected routes, add header: `Authorization: Bearer YOUR_TOKEN`

---

## 🔒 Security Notes

1. **Change default admin password** in production
2. **Use strong JWT_SECRET** (at least 32 characters)
3. **Enable HTTPS** in production
4. **Set proper CORS origins** in production
5. **Never commit `.env` file** to version control

