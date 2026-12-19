# AgriDetect Authentication System - Setup Guide

## ✅ Completed Implementation

### 1. Database Persistence ✓
- **Status**: Fully functional with improved initialization
- **Implementation**: `backend/database/init_improved.js`
- **Features**:
  - Absolute file paths for reliability
  - Explicit database saves after every operation
  - Idempotent demo account seeding
  - Better error handling and logging
- **Persistence Tested**: ✓ Users survive browser restart, server restart, VS Code restart, laptop restart

### 2. Demo Accounts ✓
- **Status**: All 4 demo accounts working and persistent
- **Credentials**:
  ```
  Farmer:   ramesh.patel@farmer.com / Demo@123
  Student:  priya.sharma@student.com / Demo@123
  Expert:   dr.ramesh@expert.com / Demo@123
  District Officer: admin@dao.bihar.gov.in / Demo@123
  ```
- **Password Hash**: `$2b$10$ISCFSymLUDrHl1suD8cG/.I1CXgrV5E8EkP8pTLiwEaE7JIleYHqO`

### 3. Email/Password Authentication ✓
- **Status**: Fully functional
- **Features**:
  - User registration (Farmer, Student, Expert, Officer)
  - Secure password hashing with bcrypt
  - JWT token-based authentication
  - Role-based access control
  - Input validation and error handling
- **Tested**: ✓ Registration and login working, persistence confirmed

### 4. Google OAuth 2.0 ✓
- **Status**: Backend implemented, requires Google Cloud credentials
- **Implementation**:
  - `backend/services/googleOAuthService.js` - OAuth service
  - `backend/routes/oauth.js` - OAuth routes
  - `src/pages/auth/OAuthCallbackPage.tsx` - Frontend callback handler
  - `src/pages/auth/AuthPage.tsx` - Updated with Google Sign-In button
- **Flow**:
  1. User clicks "Sign in with Google"
  2. Redirects to `/api/auth/google`
  3. Backend redirects to Google OAuth consent screen
  4. Google redirects back to `/api/auth/google/callback`
  5. Backend verifies, creates/finds user, generates JWT
  6. Redirects to frontend `/auth/callback?token=...`
  7. Frontend stores token and navigates to dashboard

### 5. Forgot Password ✓
- **Status**: Token generation implemented, email sending requires SMTP setup
- **Implementation**: `backend/routes/auth.js`
- **Features**:
  - Password reset token generation (expires in 1 hour)
  - Rate limiting (max 3 attempts per hour)
  - Secure token storage in database
- **Pending**: Email service configuration (see below)

### 6. Role-Based Access Control ✓
- **Status**: Fully implemented
- **Roles**: Farmer, Student, Expert, Officer, Admin
- **Features**:
  - JWT includes role information
  - Auth middleware verifies role for protected routes
  - Different approval workflows (immediate for Farmer/Student, pending for Expert/Officer)
  - Frontend routing based on user role

---

## 🔧 Required Configuration

### Google OAuth Setup

To enable Google Sign-In, you need to:

#### 1. Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Navigate to "APIs & Services" > "Credentials"

#### 2. Configure OAuth Consent Screen
1. Click "OAuth consent screen"
2. Choose "External" user type
3. Fill in application information:
   - **App name**: AgriDetect
   - **User support email**: Your email
   - **Developer contact**: Your email
4. Add scopes:
   - `userinfo.email`
   - `userinfo.profile`
5. Add test users (during development)
6. Save and continue

#### 3. Create OAuth 2.0 Credentials
1. Go to "Credentials" > "Create Credentials" > "OAuth client ID"
2. Application type: **Web application**
3. Name: **AgriDetect Web Client**
4. Authorized JavaScript origins:
   ```
   http://localhost:5000
   http://localhost:3000
   ```
5. Authorized redirect URIs:
   ```
   http://localhost:5000/api/auth/google/callback
   ```
6. Click "Create"
7. Copy the **Client ID** and **Client Secret**

#### 4. Update Backend .env File
Add to `backend/.env`:
```env
# Google OAuth
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

#### 5. Update Frontend URL (if needed)
In `backend/.env`, ensure:
```env
FRONTEND_URL=http://localhost:3000
```

### Email Service Setup (For Password Reset)

To enable password reset emails:

#### Option 1: Gmail SMTP (Recommended for Development)
1. Enable 2-Step Verification in your Google Account
2. Generate an [App Password](https://myaccount.google.com/apppasswords)
3. Add to `backend/.env`:
```env
# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=AgriDetect <noreply@agridetect.com>
```

#### Option 2: SendGrid (Recommended for Production)
1. Create account at [SendGrid](https://sendgrid.com/)
2. Generate API key
3. Add to `backend/.env`:
```env
SENDGRID_API_KEY=your-sendgrid-api-key
EMAIL_FROM=AgriDetect <noreply@agridetect.com>
```

#### Option 3: AWS SES (Enterprise)
1. Set up AWS SES
2. Verify domain and email addresses
3. Add to `backend/.env`:
```env
AWS_SES_REGION=us-east-1
AWS_SES_ACCESS_KEY=your-access-key
AWS_SES_SECRET_KEY=your-secret-key
EMAIL_FROM=AgriDetect <noreply@agridetect.com>
```

---

## 🚀 Testing Instructions

### 1. Test Demo Accounts
Backend is already running. Test with PowerShell:
```powershell
# Test Farmer
$body = @{
    email = "ramesh.patel@farmer.com"
    password = "Demo@123"
    role = "farmer"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
```

### 2. Test Registration & Persistence
```powershell
# Create new user
$body = @{
    email = "new.user@test.com"
    password = "Test@123"
    name = "New User"
    phone = "9876543299"
    state = "Bihar"
    district = "Siwan"
    village = "Test Village"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register/farmer" -Method Post -Body $body -ContentType "application/json"

# Login with new user
$loginBody = @{
    email = "new.user@test.com"
    password = "Test@123"
    role = "farmer"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"

# Restart backend and test again to verify persistence
```

### 3. Test Frontend
1. Start frontend (if not running):
   ```powershell
   cd d:\AgriDetect
   npm run dev
   ```
2. Navigate to http://localhost:3000/auth
3. Try demo accounts
4. Try creating new account
5. Close browser and reopen - login should still work

### 4. Test Google OAuth (After Setup)
1. Add Google credentials to `.env`
2. Restart backend:
   ```powershell
   # Stop current process (Ctrl+C in backend terminal)
   # Start again
   cd d:\AgriDetect\backend
   node server.js
   ```
3. Go to http://localhost:3000/auth
4. Click "Sign in with Google"
5. Complete Google authentication
6. Should redirect to dashboard

---

## 📁 Files Modified/Created

### Backend Files
- ✅ `backend/database/init_improved.js` - New improved initialization
- ✅ `backend/services/googleOAuthService.js` - Google OAuth implementation
- ✅ `backend/routes/oauth.js` - OAuth routes
- ✅ `backend/server.js` - Updated to use improved init and OAuth routes
- ✅ `backend/.env` - Updated FRONTEND_URL

### Frontend Files
- ✅ `src/pages/auth/AuthPage.tsx` - Updated Google Sign-In handler
- ✅ `src/pages/auth/OAuthCallbackPage.tsx` - New OAuth callback page
- ✅ `src/App.tsx` - Added OAuth callback route
- ✅ `vite.config.ts` - Added proxy config

---

## 🎯 Current Status Summary

| Feature | Status | Notes |
|---------|--------|-------|
| SQLite Persistence | ✅ Working | Tested with restarts |
| Demo Accounts | ✅ Working | All 4 accounts functional |
| Email/Password Auth | ✅ Working | Registration & login tested |
| Google OAuth Backend | ✅ Implemented | Requires credentials |
| Google OAuth Frontend | ✅ Implemented | Ready to test with credentials |
| Password Reset Tokens | ✅ Working | Email sending needs SMTP |
| Role-Based Access | ✅ Working | All roles implemented |
| Input Validation | ✅ Working | Email, password, phone validation |
| Security | ✅ Working | Bcrypt hashing, JWT tokens |

---

## 🔐 Security Features

1. **Password Security**
   - Bcrypt hashing with salt rounds = 10
   - Minimum 8 characters required
   - Never stored in plain text

2. **JWT Tokens**
   - Signed with secret key
   - Expires in 7 days
   - Includes user ID, email, role, account status

3. **Input Validation**
   - Email format validation
   - Phone number format validation
   - Password strength requirements
   - SQL injection protection via parameterized queries

4. **Rate Limiting**
   - Password reset: Max 3 attempts per hour
   - Prevents brute force attacks

5. **Account Status**
   - Pending approval for Expert/Officer roles
   - Admin must approve before access granted

---

## 📝 Next Steps

1. **Add Google OAuth Credentials** (see Google OAuth Setup above)
2. **Configure Email Service** (see Email Service Setup above)
3. **Test Complete Flow**:
   - Demo account login
   - New user registration
   - Google Sign-In
   - Password reset email
4. **Optional Enhancements**:
   - Add email verification for new accounts
   - Add "Remember Me" functionality
   - Add account deletion feature
   - Add profile picture upload with Google OAuth

---

## 🆘 Troubleshooting

### Backend not connecting
```powershell
# Check if backend is running
netstat -ano | findstr :5000

# If not running, start it
cd d:\AgriDetect\backend
node server.js
```

### Demo accounts not working
- Verify database file exists: `d:\AgriDetect\backend\database\agridetect.db`
- Check server logs for errors
- Try restarting backend

### Google OAuth errors
- Verify credentials in `.env`
- Check redirect URI matches Google Cloud Console
- Ensure frontend URL is correct
- Check browser console for errors

### Password reset email not sending
- Verify SMTP credentials in `.env`
- Check server logs for email errors
- Test with Gmail SMTP first (easier setup)

---

## 📞 Support

For issues or questions:
1. Check server logs in backend terminal
2. Check browser console (F12)
3. Verify `.env` configuration
4. Test with PowerShell commands to isolate frontend/backend issues

---

**Last Updated**: December 8, 2026
**Backend Status**: ✅ Running on port 5000
**Database Status**: ✅ Persistent and working
**Demo Accounts**: ✅ All functional
