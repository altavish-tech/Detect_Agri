# 🔧 Render Backend Environment Variables Update Guide

## ⚠️ Issue
Login aur account creation mein "Failed to fetch" error aa raha hai kyunki:
1. Backend CORS mein Vercel URL missing hai
2. Environment variables properly set nahi hain

## ✅ Solution: Render Environment Variables Update Karo

### Step 1: Render Dashboard Par Jao
1. Visit: https://dashboard.render.com
2. Login karo
3. Apni "agridetect" service par click karo

### Step 2: Environment Variables Add Karo

**Left sidebar mein "Environment" par click karo**

Add these environment variables:

```
FRONTEND_URL = https://detect-agri.vercel.app
NODE_ENV = production
PORT = 10000
JWT_SECRET = agridetect-production-secret-key-change-this-in-production
DB_PATH = ./database/agridetect.db
MAX_FILE_SIZE = 10485760
UPLOAD_DIR = ./uploads
```

### Step 3: Save and Redeploy

1. Click **"Save Changes"** button
2. Render automatically redeploy karega (5-10 minutes)
3. Wait for deployment to complete

---

## 🔄 Alternative: Manual Redeploy Trigger

If automatic deploy nahi ho raha:

1. Go to "Manual Deploy" tab
2. Click **"Deploy latest commit"**
3. Wait 5-10 minutes

---

## ✅ Verification Steps

### 1. Check Backend Health
```bash
curl https://agridetect-3uzz.onrender.com/api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "database": "connected"
}
```

### 2. Test Login from Vercel
1. Visit: https://detect-agri.vercel.app
2. Enter credentials:
   - Email: `ramesh.patel@farmer.com`
   - Password: `farmer123`
3. Click "Sign In"
4. Should redirect to farmer dashboard ✅

### 3. Test Account Creation
1. Click "Create Account"
2. Select "Farmer"
3. Fill details:
   - Name: Test Farmer
   - Email: test@example.com
   - Phone: 9876543210
   - Password: test123
   - State: Maharashtra
   - District: Pune
4. Click "Sign Up"
5. Should create account and login ✅

---

## 🚨 Important Notes

1. **JWT_SECRET**: Production mein yeh value change karo with a strong random string
2. **DB_PATH**: Render persistent disk use karo for database
3. **FRONTEND_URL**: Exact Vercel URL use karo (no trailing slash)

---

## 🐛 Troubleshooting

### Still Getting "Failed to fetch"?

**Check 1: Render Logs**
```
Render Dashboard → Your Service → Logs
```
Look for CORS errors like: `CORS blocked origin: https://detect-agri.vercel.app`

**Check 2: Backend URL**
Ensure API calls go to: `https://agridetect-3uzz.onrender.com/api`

**Check 3: Vercel Environment Variable**
```
Vercel Dashboard → Your Project → Settings → Environment Variables
VITE_API_URL = https://agridetect-3uzz.onrender.com/api
```

---

## 📞 Backend CORS Update Summary

File: `backend/server.js` (Already Updated)

```javascript
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3001',
  'http://localhost:3000',
  'http://localhost:5173',
  'https://detect-agri.vercel.app',  // ✅ Added
  'https://agri-detect-git-agridetect-update-nex-gen-x-vercel.app'
];
```

---

## ✅ Complete Checklist

- [ ] Render dashboard mein environment variables add kiye
- [ ] Backend redeploy complete (5-10 min wait)
- [ ] Health endpoint check kiya: https://agridetect-3uzz.onrender.com/api/health
- [ ] Vercel site par login test kiya
- [ ] Account creation test kiya
- [ ] All errors resolved ✅

---

**Current Status:**
- ✅ Frontend Code Fixed (CORS-friendly API calls)
- ✅ Backend Code Fixed (server.js updated)
- ⏳ Render Environment Variables Pending
- ⏳ Backend Redeploy Pending

**Next Step:** Follow Step 1-3 above to complete the fix!
