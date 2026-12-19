# Google Sign-In Setup करें / Setup Google Sign-In

## 🌐 Google Sign-In क्यों काम नहीं कर रहा है? / Why is Google Sign-In not working?

Google Sign-In को काम करने के लिए Google Cloud Console में setup करना होता है। यह एक बार का काम है जो सिर्फ 10-15 मिनट में हो जाता है।

**English**: Google Sign-In requires one-time setup in Google Cloud Console. This takes only 10-15 minutes to complete.

---

## ✅ अभी के लिए क्या करें? / What to do now?

**आप Email और Password से login कर सकते हैं!**
**You can login using Email and Password!**

### Demo Accounts (तुरंत login करें / Instant Login):
```
Farmer:           ramesh.patel@farmer.com / Demo@123
Student:          priya.sharma@student.com / Demo@123
Expert:           dr.ramesh@expert.com / Demo@123
District Officer: admin@dao.bihar.gov.in / Demo@123
```

### नया Account बनाएं / Create New Account:
1. "Create Account" पर click करें
2. अपनी role चुनें (Farmer/Student/Expert/Officer)
3. Form भरें
4. Sign Up करें - तुरंत login हो जाएगा!

---

## 🔧 Google Sign-In Setup करने के लिए / To Setup Google Sign-In

### Step 1: Google Cloud Console में जाएं
1. खोलें: https://console.cloud.google.com/
2. नया project बनाएं या existing चुनें

### Step 2: OAuth Consent Screen Setup
1. बाएं menu में "APIs & Services" → "OAuth consent screen" चुनें
2. User type: **External** चुनें
3. Application information भरें:
   - **App name**: AgriDetect
   - **User support email**: आपकी email
   - **Developer contact**: आपकी email
4. Scopes में add करें:
   - `userinfo.email`
   - `userinfo.profile`
5. Save करें

### Step 3: OAuth Credentials बनाएं
1. "Credentials" → "Create Credentials" → "OAuth client ID"
2. Application type: **Web application**
3. Name: **AgriDetect Web Client**
4. Authorized JavaScript origins में add करें:
   ```
   http://localhost:5000
   http://localhost:3000
   ```
5. Authorized redirect URIs में add करें:
   ```
   http://localhost:5000/api/auth/google/callback
   ```
6. "Create" button पर click करें
7. **Client ID** और **Client Secret** को copy करें

### Step 4: Backend में Credentials Add करें
1. File खोलें: `d:\AgriDetect\backend\.env`
2. ये lines add करें (अपने credentials के साथ):
   ```env
   GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret-here
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```
3. File save करें

### Step 5: Backend Restart करें
Backend terminal में:
1. `Ctrl + C` press करके stop करें
2. फिर से start करें:
   ```powershell
   cd d:\AgriDetect\backend
   node server.js
   ```

### Step 6: Test करें!
1. Browser खोलें: http://localhost:3000/auth
2. "Sign in with Google" button पर click करें
3. Google account चुनें
4. Allow करें
5. Dashboard में redirect होगा! ✅

---

## 🎯 Important Notes / महत्वपूर्ण बातें

### Development के लिए (Testing):
- OAuth consent screen में "Test users" add करना ज़रूरी है
- सिर्फ test users ही Google Sign-In use कर पाएंगे

### Production के लिए (Live):
- OAuth consent screen को "In Production" mode में publish करना होगा
- Google का verification process complete करना होगा
- Domain verification की ज़रूरत होगी

---

## 🐛 Common Errors / आम समस्याएं

### Error: "Google OAuth not configured"
**समाधान**: `.env` file में credentials add करें और backend restart करें

### Error: "redirect_uri_mismatch"
**समाधान**:
- Google Cloud Console में check करें कि redirect URI exact match है
- होना चाहिए: `http://localhost:5000/api/auth/google/callback`

### Error: "Access blocked: AgriDetect has not completed the Google verification process"
**समाधान**:
- OAuth consent screen में अपनी email को "Test users" में add करें
- या "PUBLISH APP" करें (production के लिए)

---

## 📞 Help / मदद चाहिए?

### Quick Test Commands (PowerShell):
```powershell
# Check if Google OAuth is configured
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/google/status"

# यह दिखाएगा कि configuration है या नहीं
```

### Without Google Sign-In:
✅ Email/Password login **पूरी तरह काम कर रहा है**
✅ Demo accounts **तैयार हैं**
✅ New registration **working है**
✅ सभी data **permanently save हो रहा है**

**आप बिना Google Sign-In के भी AgriDetect पूरा use कर सकते हैं!**
**You can use AgriDetect completely without Google Sign-In!**

---

## 🎓 Summary / सारांश

| Feature | Status | Action Required |
|---------|--------|-----------------|
| Email/Password Login | ✅ Working | कुछ नहीं / None |
| Demo Accounts | ✅ Working | कुछ नहीं / None |
| New Registration | ✅ Working | कुछ नहीं / None |
| Google Sign-In | ⚙️ Setup Required | Google Cloud credentials चाहिए |

**Recommendation**: पहले Email/Password से login करें। Google Sign-In बाद में setup कर सकते हैं।

---

**Last Updated**: December 8, 2026
**Support**: See AUTHENTICATION_SETUP_GUIDE.md for detailed English instructions
