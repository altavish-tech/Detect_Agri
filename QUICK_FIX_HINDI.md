# 🔧 Backend Connection Fix - तुरंत ठीक करो!

## समस्या
Vercel पर deployed website "Cannot connect to server" error दे रही है।

## कारण
Backend (Render.com पर) sleep mode में है क्योंकि free tier use हो रहा है।

---

## ✅ Solution - 2 मिनट में Fix करो!

### Method 1: Render Backend को Wake Up करो (सबसे आसान)

#### Step 1: Browser खोलो
नीचे दिया हुआ link अपने browser में खोलो:
```
https://agridetect-3uzz.onrender.com/api/health
```

#### Step 2: Wait करो
30-60 seconds wait करो। आपको ये response दिखेगा:
```json
{"status":"ok","timestamp":"...","database":"connected"}
```

#### Step 3: Vercel Site Test करो
अब अपनी Vercel deployed site खोलो और login try करो।

**✅ बस! काम हो गया!**

---

### Method 2: Script से Automatically Wake Up करो

#### Windows पर:
```bash
./wake-up-backend.bat
```

#### PowerShell में:
```bash
./test-backend.ps1
```

ये script automatically backend ko wake up kar देगा।

---

## 🎯 Long-term Fix (हमेशा के लिए)

Render free tier हर 15 minutes में sleep हो जाता है। Permanent solution:

### Option A: Paid Render Plan ($7/month)
- Backend हमेशा awake रहेगा
- Fast performance
- No cold starts

### Option B: Railway.app Use करो (Free tier better है)
1. Visit: https://railway.app
2. GitHub से login करो
3. Backend deploy करो
4. Free tier में $5 credit monthly मिलता है

### Option C: Vercel Functions में Backend Deploy करो
Backend को Vercel serverless functions में convert करो।

---

## 📱 Testing Commands

### Local Backend Test करो:
```bash
# PowerShell में
Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing

# Command Prompt में
curl http://localhost:5000/api/health
```

### Render Backend Test करो:
```bash
# Browser में best रहता है
start https://agridetect-3uzz.onrender.com/api/health
```

---

## 🐛 अगर फिर भी काम नहीं कर रहा?

### Check 1: CORS Issue
Backend logs check करो:
```bash
pm2 logs agridetect-backend
```

CORS error दिख रहा है तो `backend/server.js` में अपना Vercel URL add करो:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-vercel-url.vercel.app',  // ⬅️ अपना URL add करो
  ],
  credentials: true
}));
```

### Check 2: Environment Variable
Vercel Dashboard में जाकर check करो:
- Settings → Environment Variables
- `VITE_API_URL` = `https://agridetect-3uzz.onrender.com/api`

### Check 3: Backend Actually Running है?
```bash
# Render Dashboard खोलो
https://dashboard.render.com

# अपना service खोलो
# Logs check करो
# Manual deploy करो if needed
```

---

## ✅ सही तरीके से काम कर रहा है या नहीं?

### Success Indicators:
1. ✅ Browser में `/api/health` खोलने पर JSON response आता है
2. ✅ Vercel site पर login हो जाता है
3. ✅ Browser console में कोई red error नहीं है
4. ✅ Network tab में API calls green (200) हैं

### Problem Indicators:
1. ❌ "Cannot connect to server" message
2. ❌ Console में "Failed to fetch" error
3. ❌ Network tab में API calls red (failed) हैं
4. ❌ Login button press करने पर कुछ नहीं होता

---

## 🚀 अभी क्या करें?

### तुरंत Fix के लिए:

1. **Script Run करो**:
   ```bash
   ./wake-up-backend.bat
   ```

2. **या Manual Wake Up करो**:
   - Browser खोलो
   - Visit: `https://agridetect-3uzz.onrender.com/api/health`
   - Wait: 30-60 seconds
   - Response देखो

3. **Vercel Site Test करो**:
   - अपनी deployment खोलो
   - Login try करो
   - ✅ काम हो जाना चाहिए!

---

## 📞 Extra Help

पूरी details के लिए देखो:
- `FIX_BACKEND_CONNECTION.md` - English में detailed guide
- `test-backend.ps1` - Backend test script
- `wake-up-backend.bat` - Quick wake up script

---

**अभी Run करो:**
```bash
./wake-up-backend.bat
```

**या**

Browser में खोलो:
```
https://agridetect-3uzz.onrender.com/api/health
```

**30 seconds wait करो, फिर Vercel site test करो!** ✅
