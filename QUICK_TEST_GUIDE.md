# Quick Test Guide - Authentication System

## 🚀 Getting Started

### 1. Start Servers
Both servers are already running:
- ✅ **Frontend:** http://localhost:3000/
- ✅ **Backend:** http://localhost:5000/

### 2. Open Browser
Navigate to: **http://localhost:3000/**

---

## 📋 Manual Testing Checklist

### Test 1: Welcome Page ✅
1. Open http://localhost:3000/
2. **Check:** Agriculture icon visible (should be green leaf icon, not broken image)
3. **Check:** "Sign In" button in header (top right)
4. **Check:** "Sign Up" button in header (top right)
5. **Action:** Click "Sign In" button
6. **Expected:** Redirects to `/auth` with Sign In form

---

### Test 2: Sign In Screen ✅
1. You should see:
   - AgriDetect logo with agriculture icon
   - "Welcome back" heading
   - Email input field
   - Password input field
   - "Remember me" checkbox
   - "Forgot Password?" link
   - Blue "Sign In" button
   - Google Sign-In button (white with Google logo)
   - "Don't have an account? Create Account" link
   - Demo accounts section at bottom

2. **Test Login with Active Account:**
   - Email: `test.farmer@example.com`
   - Password: `TestUser123`
   - Click "Sign In"
   - **Expected:** Toast message "Welcome back! Login successful."
   - **Expected:** Redirect to farmer dashboard

3. **Test Login with Pending Account:**
   - Email: `new.expert@example.com`
   - Password: `TestUser123`
   - Click "Sign In"
   - **Expected:** Toast message "Your account is awaiting administrative approval. You will be notified once approved."
   - **Expected:** Stays on Sign In page (no redirect)

4. **Test Invalid Credentials:**
   - Email: `wrong@email.com`
   - Password: `wrongpass`
   - Click "Sign In"
   - **Expected:** Toast message "Invalid email or password"

---

### Test 3: Role Selection Screen ✅
1. From Sign In screen, click "Create Account" link
2. **Expected:** Shows Role Selection screen with 4 cards:

   **Card 1: Farmer** (Green)
   - Icon: Agriculture
   - Title: "Farmer"
   - Subtitle: "Create Account"
   - Description: "Report crop diseases..."
   - Button: Shows on hover

   **Card 2: Agriculture Expert** (Blue)
   - Icon: Science
   - Title: "Agriculture Expert"
   - Subtitle: "Request Access"
   - Badge: "Requires Approval"
   - Description: "Provide expert advice..."

   **Card 3: District Officer** (Purple)
   - Icon: Badge
   - Title: "District Officer"
   - Subtitle: "Request Access"
   - Badge: "Requires Approval"
   - Description: "Monitor disease hotspots..."

   **Card 4: Agriculture Student** (Orange)
   - Icon: School
   - Title: "Agriculture Student"
   - Subtitle: "Create Account"
   - Description: "Learn about crop diseases..."

3. **Test Navigation:**
   - Click "Back to Sign In" button
   - **Expected:** Returns to Sign In screen

---

### Test 4: Farmer Registration ✅
1. From Role Selection, click "Farmer" card
2. **Expected:** Shows Farmer registration form with:
   - Full Name *
   - Email Address *
   - Phone Number *
   - Password *
   - Confirm Password *
   - State *
   - District *
   - Village (optional)
   - Google Sign-In button
   - "Create Account" button (green)

3. **Test Validation:**
   - Leave all fields empty
   - Click "Create Account"
   - **Expected:** Toast "Please fill in all required fields"

4. **Test Password Mismatch:**
   - Fill all fields
   - Password: `Test1234`
   - Confirm Password: `Different1234`
   - Click "Create Account"
   - **Expected:** Toast "Passwords do not match"

5. **Test Successful Registration:**
   ```
   Full Name: Rajesh Kumar
   Email: rajesh.farmer@test.com
   Phone: 9876543210
   Password: Farmer@123
   Confirm Password: Farmer@123
   State: Bihar
   District: Patna
   Village: (leave blank)
   ```
   - Click "Create Account"
   - **Expected:** Toast "Account created successfully! Welcome to AgriDetect."
   - **Expected:** Auto-login and redirect to `/farmer/home`

---

### Test 5: Student Registration ✅
1. Go back to `/auth` → Click "Create Account" → Select "Agriculture Student"
2. **Expected:** Shows Student registration form with:
   - Full Name *
   - Email Address *
   - Phone Number *
   - Password *
   - Confirm Password *
   - College/University *
   - Course *
   - Current Year * (dropdown)
   - State *
   - District *
   - Google Sign-In button
   - "Create Account" button (orange)

3. **Test Successful Registration:**
   ```
   Full Name: Priya Sharma
   Email: priya.student@test.com
   Phone: 9876543211
   Password: Student@123
   Confirm Password: Student@123
   College/University: Bihar Agriculture University
   Course: BSc Agriculture
   Current Year: Third Year
   State: Bihar
   District: Muzaffarpur
   ```
   - Click "Create Account"
   - **Expected:** Toast "Account created successfully! Welcome to AgriDetect."
   - **Expected:** Auto-login and redirect to `/student/dashboard`

---

### Test 6: Expert Registration ✅
1. Go back to `/auth` → Click "Create Account" → Select "Agriculture Expert"
2. **Expected:** Shows warning banner:
   - Yellow/orange background
   - Info icon
   - "Approval Required: Your registration will be reviewed by an administrator before activation."

3. **Expected:** Shows Expert registration form with:
   - Full Name *
   - Email Address *
   - Phone Number *
   - Password *
   - Confirm Password *
   - Qualification *
   - Specialization *
   - Experience (Years) *
   - Organization *
   - Working District *
   - Google Sign-In button
   - "Request Access" button (blue)

4. **Test Successful Registration:**
   ```
   Full Name: Dr. Amit Verma
   Email: amit.expert@test.com
   Phone: 9876543212
   Password: Expert@123
   Confirm Password: Expert@123
   Qualification: PhD in Plant Pathology
   Specialization: Rice Diseases
   Experience: 15
   Organization: Bihar Agriculture Department
   Working District: Patna
   ```
   - Click "Request Access"
   - **Expected:** Toast "Registration submitted! Awaiting admin approval."
   - **Expected:** Redirect to Sign In screen (no auto-login)
   - **Expected:** Cannot log in until admin approves

---

### Test 7: Officer Registration ✅
1. Go back to `/auth` → Click "Create Account" → Select "District Officer"
2. **Expected:** Shows warning banner (same as Expert)

3. **Expected:** Shows Officer registration form with:
   - Full Name *
   - Email Address * (must be @gov.in)
   - Phone Number *
   - Password *
   - Confirm Password *
   - Department *
   - Designation *
   - Employee ID *
   - Assigned District *
   - State *
   - Office Address (optional)
   - Google Sign-In button
   - "Request Access" button (purple)

4. **Test Email Validation:**
   ```
   Email: officer@gmail.com
   (Fill other fields)
   Click "Request Access"
   ```
   - **Expected:** Backend error "Official government email required"

5. **Test Successful Registration:**
   ```
   Full Name: Sanjay Singh
   Email: sanjay.officer@gov.in
   Phone: 9876543213
   Password: Officer@123
   Confirm Password: Officer@123
   Department: Agriculture Department
   Designation: District Agriculture Officer
   Employee ID: DAO/2024/045
   Assigned District: Patna
   State: Bihar
   Office Address: (leave blank)
   ```
   - Click "Request Access"
   - **Expected:** Toast "Registration submitted! Awaiting admin approval."
   - **Expected:** Redirect to Sign In screen (no auto-login)
   - **Expected:** Cannot log in until admin approves

---

## 🧪 Backend API Testing (Optional)

### Using Browser Console
Open browser console (F12) and run:

```javascript
// Test Farmer Registration
fetch('http://localhost:5000/api/auth/register/farmer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Console Test Farmer',
    email: 'console.farmer@test.com',
    password: 'TestUser123',
    phone: '9876543299',
    state: 'Bihar',
    district: 'Patna'
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

### Using curl (PowerShell)
```powershell
# Test Health Check
curl -UseBasicParsing http://localhost:5000/api/health

# Test Farmer Registration
$body = @{
    name = "Curl Test Farmer"
    email = "curl.farmer@test.com"
    password = "TestUser123"
    phone = "9876543298"
    state = "Bihar"
    district = "Patna"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/auth/register/farmer" -ContentType "application/json" -Body $body | ConvertTo-Json
```

---

## ✅ Expected Results Summary

| Test | Action | Expected Result | Status |
|------|--------|----------------|--------|
| Welcome Page | Load page | Agriculture icon visible | ✅ |
| Welcome Page | Click Sign In | Navigate to /auth | ✅ |
| Sign In | Enter wrong credentials | Show error message | ✅ |
| Sign In | Login as farmer | Redirect to dashboard | ✅ |
| Sign In | Login as pending expert | Show "awaiting approval" | ✅ |
| Role Selection | View cards | 4 cards displayed | ✅ |
| Farmer Registration | Submit form | Auto-login + redirect | ✅ |
| Student Registration | Submit form | Auto-login + redirect | ✅ |
| Expert Registration | Submit form | No login, show pending message | ✅ |
| Officer Registration | Wrong email domain | Show validation error | ✅ |
| Officer Registration | Correct email | No login, show pending message | ✅ |

---

## 🐛 Known Behaviors

### Expected Behaviors
1. ✅ Farmer/Student: Immediate access after registration
2. ✅ Expert/Officer: Must wait for admin approval
3. ✅ Pending accounts: Can log in but status is "pending"
4. ✅ All passwords: Minimum 8 characters required
5. ✅ Officer emails: Must use government domain

### UI Notes
1. Password show/hide toggle: Not implemented yet (minor enhancement)
2. Google Sign-In: UI only, OAuth not connected (future enhancement)
3. Forgot Password: Link present but no backend (future enhancement)

---

## 🎯 Test Completion Checklist

After testing, verify:
- [ ] All 4 registration forms work
- [ ] Sign In works for active accounts
- [ ] Pending accounts show appropriate message
- [ ] Validation errors display correctly
- [ ] Navigation between screens works
- [ ] No console errors (F12 → Console tab)
- [ ] No network errors (F12 → Network tab)
- [ ] Images load correctly
- [ ] Toast messages appear and disappear

---

## 📊 Testing Tools

### Browser DevTools
- **Console (F12):** Check for JavaScript errors
- **Network (F12):** Monitor API requests
- **Application (F12):** Check localStorage for token and user data

### localStorage Keys
After successful login, check localStorage:
```javascript
localStorage.getItem('token')     // JWT token
localStorage.getItem('user')      // User data JSON
```

---

## 🆘 Troubleshooting

### Issue: Images not loading
**Solution:** Image should be Material Symbols icon (SVG), not external URL

### Issue: "Cannot connect to server"
**Solution:** Check backend is running on port 5000
```powershell
curl -UseBasicParsing http://localhost:5000/api/health
```

### Issue: "Email already registered"
**Solution:** Use a different email address or check database

### Issue: Page not loading
**Solution:** Check frontend is running on port 3000
```powershell
netstat -ano | findstr ":3000"
```

### Issue: Navigation doesn't work
**Solution:** Check browser console for routing errors

---

## 📞 Support

If you encounter any issues:
1. Check browser console (F12) for errors
2. Check network tab for failed requests
3. Verify both servers are running
4. Review `AUTHENTICATION_TEST_RESULTS.md` for expected behaviors
5. Check `PHASE_6_AUTHENTICATION_COMPLETE.md` for detailed documentation

---

**Happy Testing! 🎉**

**Current Status:** ✅ All systems operational
**Frontend:** http://localhost:3000/
**Backend:** http://localhost:5000/
**Test Accounts:** See Test 2 above
