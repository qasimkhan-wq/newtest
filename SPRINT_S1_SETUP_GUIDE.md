# Sprint S1 - Setup and Testing Guide

## ⚠️ Prerequisites Required

Before you can run and test Sprint S1, you need to install the following:

### 1. Install Python 3.11+
- Download from: https://www.python.org/downloads/
- **IMPORTANT**: During installation, check "Add Python to PATH"
- Verify installation: Open a new terminal and run `python --version`

### 2. Install Git
- Download from: https://git-scm.com/downloads
- Follow the installation wizard
- Verify installation: Open a new terminal and run `git --version`

## 🚀 Setup Instructions

Once Python and Git are installed, follow these steps:

### Step 1: Create Virtual Environment
```bash
cd backend
python -m venv venv
```

### Step 2: Activate Virtual Environment
**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

This will install:
- fastapi==0.115.0
- uvicorn[standard]==0.32.0
- motor==3.6.0
- pymongo==4.10.1
- python-dotenv==1.0.1
- pydantic==2.9.2
- pydantic-settings==2.6.0
- python-jose[cryptography]==3.3.0
- passlib[argon2]==1.7.4
- python-multipart==0.0.9

### Step 4: Start the Backend Server
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

You should see output like:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
✓ Successfully connected to MongoDB Atlas
INFO:     Application startup complete.
```

## 🧪 Testing Sprint S1

### Test 1: Health Check
Open your browser and visit:
```
http://localhost:8000/api/v1/healthz
```

Expected response:
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2025-11-17T20:30:00.000000"
}
```

### Test 2: API Documentation
Visit the interactive API documentation:
```
http://localhost:8000/docs
```

You should see all authentication endpoints listed.

### Test 3: Parent Signup Flow

#### 3a. Parent Signup
Using the `/docs` interface or a tool like Postman/curl:

**POST** `http://localhost:8000/api/v1/auth/parent/signup`

Request body:
```json
{
  "phone": "+1234567890"
}
```

Expected response:
```json
{
  "message": "Verification code sent to your phone",
  "user_id": "some-uuid-here"
}
```

**Save the `user_id` for the next step!**

#### 3b. Parent Verification
**POST** `http://localhost:8000/api/v1/auth/parent/verify`

Request body:
```json
{
  "user_id": "the-user-id-from-previous-step",
  "code": "123456",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "password": "SecurePassword123"
}
```

Expected response:
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "user": {
    "user_id": "...",
    "role": "parent",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "verified": true,
    "subscription_status": "free",
    "created_at": "2025-11-17T20:30:00"
  }
}
```

**Save the `access_token` for testing protected routes!**

### Test 4: Login
**POST** `http://localhost:8000/api/v1/auth/login`

Request body:
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePassword123"
}
```

Expected response: Same as verification response with new tokens.

### Test 5: Protected Route (/auth/me)
**GET** `http://localhost:8000/api/v1/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
```

Expected response:
```json
{
  "user": {
    "user_id": "...",
    "role": "parent",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "verified": true,
    "subscription_status": "free",
    "created_at": "2025-11-17T20:30:00"
  },
  "role": "parent"
}
```

### Test 6: Token Refresh
**POST** `http://localhost:8000/api/v1/auth/refresh`

Request body:
```json
{
  "refresh_token": "YOUR_REFRESH_TOKEN_HERE"
}
```

Expected response:
```json
{
  "access_token": "new-access-token-here"
}
```

### Test 7: Logout
**POST** `http://localhost:8000/api/v1/auth/logout`

Request body:
```json
{
  "refresh_token": "YOUR_REFRESH_TOKEN_HERE"
}
```

Expected response:
```json
{
  "message": "Logged out successfully"
}
```

## 📝 Git Commit

After successful testing, commit the Sprint S1 code:

```bash
# Stage all changes
git add .

# Commit with descriptive message
git commit -m "S1: Authentication complete - JWT-based auth with signup, login, logout, and token refresh"

# Push to main branch
git push origin main
```

## 🎯 Sprint S1 Completion Checklist

- [ ] Python 3.11+ installed and in PATH
- [ ] Git installed and in PATH
- [ ] Virtual environment created and activated
- [ ] Dependencies installed successfully
- [ ] Backend server starts without errors
- [ ] Health check endpoint returns "ok"
- [ ] API documentation accessible at /docs
- [ ] Parent signup flow works end-to-end
- [ ] Login works with email/password
- [ ] Protected route requires authentication
- [ ] Token refresh works correctly
- [ ] Logout revokes refresh token
- [ ] All changes committed to Git

## 📚 What Was Implemented

Sprint S1 implemented the complete authentication system:

1. ✅ JWT-based authentication with access and refresh tokens
2. ✅ Parent signup with phone verification
3. ✅ Student signup with invitation codes
4. ✅ Login endpoint for both user types
5. ✅ Logout with token revocation
6. ✅ Token refresh mechanism
7. ✅ Protected routes with authentication middleware
8. ✅ Password hashing with Argon2
9. ✅ Verification code generation (hardcoded to "123456" for dev)
10. ✅ MongoDB integration for user and token storage

## 🔐 Security Features

- Passwords hashed with Argon2 (industry standard)
- JWT tokens signed with HS256 algorithm
- Access tokens expire in 15 minutes
- Refresh tokens expire in 30 days
- Refresh tokens can be revoked on logout
- Verification codes expire after 10 minutes
- Protected routes require valid Bearer token

## 📁 Files Created/Modified

### New Files (18 total)
- `backend/config.py` - Settings management
- `backend/database.py` - MongoDB connection
- `backend/models/__init__.py`
- `backend/models/user.py` - User models and schemas
- `backend/models/invitation.py` - Invitation model
- `backend/models/refresh_token.py` - Token model
- `backend/utils/__init__.py`
- `backend/utils/password.py` - Password hashing
- `backend/utils/jwt.py` - JWT utilities
- `backend/utils/verification.py` - Code generation
- `backend/utils/auth_dependency.py` - Auth middleware
- `backend/routers/__init__.py`
- `backend/routers/auth.py` - All auth endpoints
- `backend/SPRINT_S1_SUMMARY.md` - Technical summary
- `SPRINT_S1_SETUP_GUIDE.md` - This file

### Modified Files (4 total)
- `backend/main.py` - Updated with new config and router
- `backend/requirements.txt` - Added JWT and crypto libraries
- `backend/.env` - Added JWT configuration
- `backend/.env.example` - Added JWT configuration template

## 🐛 Troubleshooting

### "Python not found"
- Reinstall Python and check "Add to PATH"
- Restart your terminal after installation
- Try `python3` instead of `python`

### "pip not found"
- Use `python -m pip` instead of `pip`
- Ensure Python is properly installed

### "Module not found" errors
- Ensure virtual environment is activated
- Run `pip install -r requirements.txt` again

### "MongoDB connection failed"
- Check internet connection
- Verify MONGODB_URI in `.env` file
- Ensure MongoDB Atlas cluster is running

### "Port 8000 already in use"
- Stop any other process using port 8000
- Or use a different port: `uvicorn main:app --reload --port 8001`

## 📞 Support

If you encounter issues:
1. Check the error message carefully
2. Verify all prerequisites are installed
3. Ensure virtual environment is activated
4. Check that all dependencies installed successfully
5. Review the SPRINT_S1_SUMMARY.md for technical details

## ✅ Ready for Sprint S2

Once all tests pass and code is committed, you're ready to proceed to Sprint S2:
- Parent onboarding and child management
- Child profile creation
- Parent chat message storage
- Chat history retrieval