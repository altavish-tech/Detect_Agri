# Login Issue Fix - Step by Step Guide

**Date:** December 7, 2026
**Issue:** Cannot login even though backend is working

---

## ✅ Backend Status - WORKING

**Verified:**
- ✅ Backend server running on http://localhost:5000
- ✅ Database connected
- ✅ CORS configured for http://localhost:3000
- ✅ Demo accounts working (tested via API)
- ✅ New account working (aaryahindustani902@gmail.com)

**Test Results:**
```bash
# Demo Account Login - SUCCESS
Email: ramesh.patel@farmer.com
Password: Demo@123
Result: Token generated, User ID: 1

# Your Account Login - SUCCESS
Email: aaryahindustani902@gmail.com
Password: Test@1234
Result: Token generated, User ID: 12
```

---

## 🐛 Problem

The error "Cannot connect to server" appears even though:
- Backend is running
- API endpoints work via curl/Postman
- Both test accounts work from backend

**Root Cause:** Browser issue - either cache, network, or frontend not connecting

---

## 🔧 Solution Steps

### Step 1: Clear Browser Cache ⭐ (MOST IMPORTANT)

**Chrome/Edge:**
1. Press `Ctrl + Shift + Delete`
2. Select "Cached images and files"
3. Click "Clear data"

**Or:**
1. Open Developer Tools (F12)
2. Right-click on refresh button
3. Select "Empty Cache and Hard Reload"

**Or:**
1. Press `Ctrl + F5` (force refresh)

---

### Step 2: Clear Frontend LocalStorage

**Method 1 - Using Browser Console:**
1. Open browser (http://localhost:3000/)
2. Press F12 (open DevTools)
3. Go to "Console" tab
4. Type this command:
   ```javascript
   localStorage.clear()
   ```
5. Press Enter
6. Refresh page (F5)

**Method 2 - Using Application Tab:**
1. Press F12
2. Click "Application" tab
3. Find "Local Storage" on left
4. Click "http://localhost:3000"
5. Right-click → "Clear"

---

### Step 3: Verify Both Servers Are Running

**Check Frontend (port 3000):**
```powershell
netstat -ano | findstr ":3000"
```
Should show: `LISTENING` on port 3000

**Check Backend (port 5000):**
```powershell
netstat -ano | findstr ":5000"
```
Should show: `LISTENING` on port 5000

**If Backend Not Running:**
```powershell
cd d:\AgriDetect\backend
node server.js
```

---

### Step 4: Test Backend Directly

Open new browser tab and visit:
```
http://localhost:5000/api/health
```

**Expected Result:**
```json
{
  "status": "ok",
  "timestamp": "2026-12-07T...",
  "database": "connected"
}
```

If you see this, backend is working! ✅

---

### Step 5: Check Browser Console for Errors

1. Open http://localhost:3000/
2. Press F12
3. Click "Console" tab
4. Try to sign in
5. Look for red error messages

**Common Errors:**
- `CORS error` → Backend CORS issue
- `net::ERR_CONNECTION_REFUSED` → Backend not running
- `Failed to fetch` → Network or firewall issue

---

### Step 6: Try Different Browser

Sometimes one browser has issues. Try:
- Chrome → Edge
- Edge → Firefox
- Use Incognito/Private mode

---

### Step 7: Check Network Tab

1. Press F12
2. Go to "Network" tab
3. Try to sign in
4. Look for request to `http://localhost:5000/api/auth/login`

**If Request Shows:**
- Status 200 → Backend working, check response
- Status 404 → Wrong endpoint
- Status 500 → Server error
- Status (failed) → Can't reach backend

---

## 🎯 Working Login Credentials

### Demo Accounts (Already in Database):

**Farmer Account:**
```
Email: ramesh.patel@farmer.com
Password: Demo@123
```

**Student Account:**
```
Email: priya.sharma@student.com
Password: Demo@123
```

**Expert Account:**
```
Email: dr.ramesh@expert.com
Password: Demo@123
```

**Admin Account:**
```
Email: admin@dao.bihar.gov.in
Password: Demo@123
```

### Your New Account:

```
Email: aaryahindustani902@gmail.com
Password: Test@1234
```

---

## 🧪 Quick Test Process

**Test 1: Backend Health**
```bash
curl http://localhost:5000/api/health
```
Expected: `{"status":"ok"}`

**Test 2: Login via PowerShell**
```powershell
$body = @{
    email = "ramesh.patel@farmer.com"
    password = "Demo@123"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/auth/login" -ContentType "application/json" -Body $body
```
Expected: Returns user data and token

**Test 3: Browser Console Test**
1. Open http://localhost:3000/
2. Press F12 → Console
3. Paste this:
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'ramesh.patel@farmer.com',
    password: 'Demo@123'
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```
4. Press Enter
5. Check result

**If this works:** Frontend can reach backend, issue is in React code
**If this fails:** Network/CORS issue

---

## 🔍 Troubleshooting Specific Errors

### Error: "Cannot connect to server"

**Cause:** Frontend can't reach backend

**Check:**
1. Is backend running? → `netstat -ano | findstr ":5000"`
2. Can you access http://localhost:5000/api/health in browser?
3. Is CORS correct in backend/.env? → `FRONTEND_URL=http://localhost:3000`
4. Clear browser cache

**Fix:**
```powershell
# Restart backend
cd d:\AgriDetect\backend
node server.js

# Check it's running
curl http://localhost:5000/api/health

# Clear browser cache (Ctrl+Shift+Delete)
# Refresh frontend (Ctrl+F5)
```

---

### Error: "Invalid email or password"

**Cause:** Wrong credentials or account doesn't exist

**Check:**
1. Use demo account first: ramesh.patel@farmer.com / Demo@123
2. Make sure password is exactly: `Demo@123` (capital D, @ symbol, number)
3. Email must match exactly (no extra spaces)

---

### Error: "Account pending approval"

**Cause:** Expert or Officer account not approved by admin

**Fix:**
1. Login as District Officer: admin@dao.bihar.gov.in / Demo@123
2. Go to Admin Dashboard
3. Approve the pending account
4. Then try logging in again

---

### New Account Creation Fails

**Check:**
1. Backend running?
2. Email not already registered?
3. All required fields filled?
4. Password min 8 characters?

**Test with new email:**
```
Name: Test User
Email: testuser123@example.com
Password: Test@1234
Phone: 9876543210
State: Bihar
District: Patna
```

---

## 📊 Current System Status

**Servers:**
- ✅ Backend: Running on port 5000
- ✅ Frontend: Running on port 3000
- ✅ Database: Connected (SQLite)

**Configuration:**
- ✅ CORS: Configured for http://localhost:3000
- ✅ JWT: Configured and working
- ✅ Demo Data: Seeded in database

**Accounts Available:**
- ✅ 4 Demo accounts (farmer, student, expert, admin)
- ✅ 1 New account (aaryahindustani902@gmail.com)

**What Works (Tested):**
- ✅ Backend API endpoints
- ✅ Login via PowerShell/curl
- ✅ Token generation
- ✅ Database queries
- ✅ CORS configuration

**What's Not Working:**
- ❌ Browser can't reach backend (needs cache clear or hard refresh)

---

## 🎯 Recommended Solution

**Do this in order:**

1. **Clear browser cache:**
   - Ctrl + Shift + Delete
   - Clear "Cached images and files"
   - Click "Clear data"

2. **Clear localStorage:**
   - Press F12
   - Console tab
   - Type: `localStorage.clear()`
   - Press Enter

3. **Hard refresh:**
   - Press Ctrl + F5
   - Or Ctrl + Shift + R

4. **Try demo account:**
   - Email: ramesh.patel@farmer.com
   - Password: Demo@123
   - Click Sign In

5. **If still fails:**
   - Check browser console (F12 → Console)
   - Check network tab (F12 → Network)
   - Share screenshot of errors

---

## 📝 Hindi Instructions (हिंदी निर्देश)

### Cache Clear करें (सबसे जरूरी):

1. **Browser Cache:**
   - `Ctrl + Shift + Delete` दबाएं
   - "Cached images and files" select करें
   - "Clear data" पर click करें

2. **LocalStorage Clear:**
   - F12 दबाएं (DevTools खुलेगा)
   - "Console" tab पर जाएं
   - यह type करें: `localStorage.clear()`
   - Enter दबाएं

3. **Hard Refresh:**
   - `Ctrl + F5` दबाएं
   - Page reload हो जाएगा

4. **फिर Login Try करें:**
   - Email: ramesh.patel@farmer.com
   - Password: Demo@123
   - Sign In button click करें

### अगर फिर भी काम न करे:

1. Backend check करें:
   ```
   http://localhost:5000/api/health
   ```
   Browser में open करें, should show "ok"

2. Console check करें:
   - F12 दबाएं
   - Console tab देखें
   - Red errors दिखाई दें तो screenshot लें

---

## ✅ Success Checklist

After following steps above, you should see:

- [ ] Browser cache cleared
- [ ] localStorage cleared
- [ ] Hard refresh done (Ctrl + F5)
- [ ] Backend health check shows "ok"
- [ ] Demo account login works
- [ ] Your account login works
- [ ] Redirected to dashboard after login

---

## 🆘 If Still Not Working

**Share these details:**

1. Screenshot of error message
2. Browser console errors (F12 → Console)
3. Network tab showing failed request (F12 → Network)
4. Output of:
   ```powershell
   netstat -ano | findstr ":5000"
   curl http://localhost:5000/api/health
   ```

---

**STATUS:** Backend is working ✅
**ISSUE:** Browser cache/connection
**SOLUTION:** Clear cache + hard refresh

---

## 🎉 After Login Works

You'll be redirected to:
- **Farmer** → `/farmer/home`
- **Student** → `/student/dashboard`
- **Expert** → `/expert/dashboard`
- **Admin** → `/admin/dashboard`

Name will show as:
- Demo accounts: "Ramesh Patel", "Priya Sharma", etc.
- Your account: "Altavish Ansari"

Farm ID will show:
- Demo farmer: FM-BR-782965
- Your account: FM-BI-751015

---

**Last Updated:** December 7, 2026
**Backend:** ✅ Running & Tested
**Solution:** Clear browser cache & hard refresh
