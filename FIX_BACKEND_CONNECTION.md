# 🔧 Backend Connection Fix - AgriDetect

## समस्या (Problem)
Vercel deployed frontend "Cannot connect to server" error दिखा रहा है।

## कारण (Reason)
Backend 3 जगहों में से किसी एक से connect नहीं हो पा रहा:
1. ❌ Render backend slow/down है (free tier)
2. ❌ Local backend Vercel से accessible नहीं है
3. ❌ CORS issue हो सकता है

---

## ✅ Solution 1: Render Backend को Wake Up करो (Recommended)

Render free tier backend sleep mode में चला जाता है। Use karne ke liye:

### Step 1: Browser में Backend URL खोलो
```
https://agridetect-3uzz.onrender.com/api/health
```

**Wait करो**: 30-60 seconds (पहली request slow होती है)

### Step 2: जब Response आए तो Vercel Site Test करो
अब Vercel deployed site पर जाकर login try करो।

---

## ✅ Solution 2: Ngrok से Local Backend Expose करो

Local backend ko publicly accessible banana hai।

### Step 1: Ngrok Install करो
```bash
# Download from: https://ngrok.com/download
# Or use chocolatey:
choco install ngrok

# Or use scoop:
scoop install ngrok
```

### Step 2: Ngrok Account बनाओ
1. Visit: https://ngrok.com/signup
2. Sign up करो
3. Authtoken copy करो

### Step 3: Authtoken Set करो
```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

### Step 4: Backend को Expose करो
```bash
ngrok http 5000
```

आपको एक URL मिलेगा जैसे:
```
https://abc123.ngrok.io
```

### Step 5: Vercel में Environment Variable Update करो

1. Vercel Dashboard जाओ
2. Your Project → Settings → Environment Variables
3. `VITE_API_URL` को update करो:
   ```
   https://abc123.ngrok.io/api
   ```
4. Project को Redeploy करो

---

## ✅ Solution 3: Backend Ko Properly Deploy करो

### Option A: Render Backend Properly Setup

1. **Render Dashboard** जाओ: https://render.com
2. अपना backend service खोलो
3. Check करो:
   - ✅ Service running है
   - ✅ Logs में errors नहीं हैं
   - ✅ Build successful था

4. **Manual Restart करो**:
   - Settings → Manual Deploy
   - "Deploy latest commit" click करो

### Option B: Railway Deploy करो (Better than Render Free)

Railway free tier better है Render से:

1. **Visit**: https://railway.app
2. **Login** with GitHub
3. **New Project** → Deploy from GitHub
4. Select `Detect_Agri/backend` folder
5. Add Environment Variables:
   ```env
   PORT=5000
   NODE_ENV=production
   JWT_SECRET=your-secret-key
   ```
6. Deploy!
7. Railway आपको URL देगा
8. Vercel में `VITE_API_URL` update करो

---

## ✅ Solution 4: Local Testing के लिए

Sirf local testing के liye:

### Step 1: Local Frontend Start करो
```bash
npm run dev
```

### Step 2: Browser में खोलो
```
http://localhost:3000
```

Ye automatically local backend (port 5000) से connect हो जाएगा।

---

## 🔧 Quick Fix Script

Backend ko test करने के लिए script:

```powershell
# Save as test-backend.ps1

Write-Host "Testing Local Backend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing
    Write-Host "✅ Local Backend: WORKING" -ForegroundColor Green
    Write-Host $response.Content
} catch {
    Write-Host "❌ Local Backend: NOT WORKING" -ForegroundColor Red
}

Write-Host "`nTesting Render Backend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "https://agridetect-3uzz.onrender.com/api/health" -UseBasicParsing -TimeoutSec 30
    Write-Host "✅ Render Backend: WORKING" -ForegroundColor Green
    Write-Host $response.Content
} catch {
    Write-Host "❌ Render Backend: NOT WORKING (might be sleeping)" -ForegroundColor Red
    Write-Host "Visit https://agridetect-3uzz.onrender.com/api/health in browser to wake it up"
}
```

Run करो:
```bash
./test-backend.ps1
```

---

## 🎯 Recommended Solution

**अभी के लिए सबसे आसान**:

1. **Render Backend को Wake Up करो**
   - Browser में खोलो: `https://agridetect-3uzz.onrender.com/api/health`
   - 30-60 seconds wait करो
   - Response आने का wait करो

2. **Vercel Site Test करो**
   - अपनी Vercel site खोलो
   - Login try करो
   - अब काम करना चाहिए

**Long-term Solution**:
- Railway या Paid Render plan use करो
- Ya ngrok se local backend expose करो development के लिए

---

## 🐛 Still Not Working?

### Check CORS Settings

Backend में CORS properly configured होना चाहिए:

**File**: `backend/server.js`

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-vercel-url.vercel.app',  // ⬅️ Your Vercel URL add करो
  ],
  credentials: true
}));
```

### Check Environment Variables

Vercel Dashboard में check करो:
- `VITE_API_URL` सही set है
- Spelling correct है
- `/api` end में है

---

## 📞 Testing Commands

```bash
# Local Backend Test
curl http://localhost:5000/api/health

# Render Backend Test (Browser में बेहतर)
curl https://agridetect-3uzz.onrender.com/api/health

# Vercel Logs Check
vercel logs

# PM2 Status Check
pm2 status
pm2 logs agridetect-backend
```

---

## ✅ Success Indicators

Backend ठीक से काम कर रहा है जब:
1. ✅ `/api/health` endpoint respond कर रहा है
2. ✅ Login successful हो रहा है
3. ✅ Console में कोई CORS error नहीं है
4. ✅ Network tab में API calls green हैं

---

**Current Status:**
- ✅ Local Backend: Running on port 5000
- ⏳ Render Backend: Needs to wake up
- ✅ Vercel Frontend: Deployed
- ⚠️ Connection Issue: Backend sleeping/not accessible

**Next Step**: Render backend ko wake up करो ya ngrok use करो!
