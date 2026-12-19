# Authentication System Testing Plan

## Test Environment
- **Frontend:** http://localhost:3000/
- **Backend:** http://localhost:5000/
- **Status:** Both servers running ✅
- **Date:** December 6, 2026

---

## Test Suite Overview

### Phase 1: Welcome Page & Navigation
- [ ] Welcome page loads with agriculture icon
- [ ] Sign In button visible in header
- [ ] Sign Up button visible in header
- [ ] Both buttons navigate to /auth correctly
- [ ] No broken images

### Phase 2: Authentication Flow - Sign In
- [ ] /auth page loads with Sign In as default view
- [ ] Email field validates format
- [ ] Password field shows/hides with toggle
- [ ] "Remember me" checkbox functional
- [ ] "Forgot Password?" link present
- [ ] Google Sign-In button present
- [ ] "Create new account" link navigates to Role Selection
- [ ] Error message shows for invalid credentials
- [ ] Success: Redirects to role-appropriate dashboard

### Phase 3: Role Selection Screen
- [ ] Accessible via "Create new account" link
- [ ] Shows 4 role cards:
  - Farmer (green) - "Create Account"
  - Agriculture Expert (blue) - "Request Access"
  - District Officer (purple) - "Request Access"
  - Agriculture Student (orange) - "Create Account"
- [ ] Each card shows appropriate icon and description
- [ ] Back button returns to Sign In

### Phase 4: Farmer Registration
**Fields:**
- [ ] Full Name (required)
- [ ] Email (required, format validation)
- [ ] Password (required, min 8 chars)
- [ ] Phone Number (required)
- [ ] State dropdown (required)
- [ ] District dropdown (required)
- [ ] Farm Size (optional)
- [ ] Primary Crops (optional)

**Validation:**
- [ ] Email format: `example@domain.com`
- [ ] Password: minimum 8 characters
- [ ] Required field warnings
- [ ] Unique email check (backend)

**Success Flow:**
- [ ] Registration successful
- [ ] Auto-login after registration
- [ ] Redirect to Farmer Dashboard
- [ ] "Create Account" button shows during registration

**Test Data:**
```json
{
  "fullName": "Rajesh Kumar",
  "email": "rajesh.farmer@test.com",
  "password": "Test@1234",
  "phone": "9876543210",
  "state": "Bihar",
  "district": "Patna",
  "farmSize": "5 acres",
  "primaryCrops": "Rice, Wheat"
}
```

### Phase 5: Student Registration
**Fields:**
- [ ] Full Name (required)
- [ ] Email (required, format validation)
- [ ] Password (required, min 8 chars)
- [ ] Phone Number (required)
- [ ] College Name (required)
- [ ] Course Name (required)
- [ ] Year of Study (required)
- [ ] State dropdown (required)
- [ ] District dropdown (required)
- [ ] Interests (optional)

**Validation:**
- [ ] Email format validation
- [ ] Password minimum 8 characters
- [ ] All required fields checked

**Success Flow:**
- [ ] Registration successful
- [ ] Auto-login after registration
- [ ] Redirect to Student Dashboard
- [ ] "Create Account" button shows during registration

**Test Data:**
```json
{
  "fullName": "Priya Sharma",
  "email": "priya.student@test.com",
  "password": "Test@1234",
  "phone": "9876543211",
  "collegeName": "Bihar Agriculture University",
  "courseName": "BSc Agriculture",
  "yearOfStudy": "3rd Year",
  "state": "Bihar",
  "district": "Muzaffarpur",
  "interests": "Crop Diseases, Organic Farming"
}
```

### Phase 6: Expert Registration
**Fields:**
- [ ] Full Name (required)
- [ ] Email (required, format validation)
- [ ] Password (required, min 8 chars)
- [ ] Phone Number (required)
- [ ] Qualification (required)
- [ ] Specialization (required)
- [ ] Years of Experience (required)
- [ ] Organization Name (required)
- [ ] Working District (required)
- [ ] License Number (optional)

**Validation:**
- [ ] Email format validation
- [ ] Password minimum 8 characters
- [ ] All required fields checked

**Success Flow:**
- [ ] Registration successful
- [ ] Shows "pending approval" message
- [ ] Does NOT auto-login
- [ ] Redirects to Sign In with approval message
- [ ] "Request Access" button shows during registration

**Test Data:**
```json
{
  "fullName": "Dr. Amit Verma",
  "email": "amit.expert@test.com",
  "password": "Test@1234",
  "phone": "9876543212",
  "qualification": "PhD in Plant Pathology",
  "specialization": "Rice Diseases",
  "experience": "15",
  "organization": "Bihar Agriculture Department",
  "workingDistrict": "Patna",
  "licenseNumber": "BAD/2010/12345"
}
```

### Phase 7: Officer Registration
**Fields:**
- [ ] Full Name (required)
- [ ] Email (required, format validation)
- [ ] Password (required, min 8 chars)
- [ ] Phone Number (required)
- [ ] Department (required)
- [ ] Designation (required)
- [ ] Employee ID (required)
- [ ] Assigned District (required)
- [ ] State dropdown (required)
- [ ] Office Address (optional)

**Validation:**
- [ ] Email format validation
- [ ] Password minimum 8 characters
- [ ] All required fields checked
- [ ] Employee ID format (if applicable)

**Success Flow:**
- [ ] Registration successful
- [ ] Shows "pending approval" message
- [ ] Does NOT auto-login
- [ ] Redirects to Sign In with approval message
- [ ] "Request Access" button shows during registration

**Test Data:**
```json
{
  "fullName": "Sanjay Singh",
  "email": "sanjay.officer@test.com",
  "password": "Test@1234",
  "phone": "9876543213",
  "department": "Agriculture Department",
  "designation": "District Agriculture Officer",
  "employeeId": "DAO/2020/045",
  "assignedDistrict": "Patna",
  "state": "Bihar",
  "officeAddress": "Collectorate, Patna"
}
```

### Phase 8: Google Sign-In
- [ ] Google Sign-In button visible on Sign In screen
- [ ] Google Sign-In button visible on each registration form
- [ ] Button styling consistent (white background, Google logo)
- [ ] Click shows "OAuth integration pending" or initiates OAuth
- [ ] (Backend pending: Actual Google OAuth flow)

### Phase 9: Error Handling
**Network Errors:**
- [ ] Backend down: Clear message shown
- [ ] Timeout: Appropriate error message
- [ ] No internet: Connection error shown

**Validation Errors:**
- [ ] Invalid email format: Shows validation message
- [ ] Password too short: Shows min 8 chars message
- [ ] Missing required fields: Highlights fields in red
- [ ] Duplicate email: Shows "Email already registered"

**Form Errors:**
- [ ] Invalid credentials (Sign In): Shows error message
- [ ] Account pending approval: Appropriate message shown
- [ ] Account not approved: Cannot sign in

### Phase 10: Backend Endpoints
**Health Check:**
```bash
GET http://localhost:5000/api/health
Expected: {"status":"ok","timestamp":"...","database":"connected"}
```

**Registration Endpoints:**
- [ ] `POST /api/auth/register/farmer` - Returns 201 + user data + token
- [ ] `POST /api/auth/register/student` - Returns 201 + user data + token
- [ ] `POST /api/auth/register/expert` - Returns 201 + user data (no token)
- [ ] `POST /api/auth/register/officer` - Returns 201 + user data (no token)

**Login Endpoint:**
- [ ] `POST /api/auth/login` - Returns user data + token
- [ ] Checks approval status for Expert/Officer
- [ ] Rejects unapproved accounts

### Phase 11: Role-Based Access Control
**After Login:**
- [ ] Farmer → /farmer/dashboard
- [ ] Student → /student/dashboard
- [ ] Expert (approved) → /expert/dashboard
- [ ] Officer (approved) → /dao/monitoring
- [ ] Admin → /admin/dashboard

**Protected Routes:**
- [ ] Unauthenticated users redirected to /auth
- [ ] Farmer cannot access Expert dashboard
- [ ] Expert cannot access Officer dashboard
- [ ] Only admin can access /admin routes

### Phase 12: Admin Approval Workflow
**Admin Dashboard:**
- [ ] Admin can view pending Expert registrations
- [ ] Admin can view pending Officer registrations
- [ ] Admin can approve/reject requests
- [ ] Approval sends email notification (if implemented)

**Test Admin Login:**
```json
{
  "email": "admin@dao.bihar.gov.in",
  "password": "Demo@123"
}
```

---

## Success Criteria

### Must Pass:
1. All 4 registration flows complete successfully
2. Farmer & Student get immediate access after registration
3. Expert & Officer show "pending approval" after registration
4. Email and password validation works correctly
5. No broken images or UI elements
6. Backend health check passes
7. No console errors during registration

### Should Pass:
1. Google Sign-In button renders correctly
2. Error messages are user-friendly
3. Form validation is consistent across all roles
4. Navigation between screens is smooth
5. Mobile responsive (manual test)

### Nice to Have:
1. Google OAuth integration (backend)
2. Email verification flow
3. Password reset functionality
4. Admin approval email notifications

---

## Test Execution Log

### Test Run #1 - December 6, 2026

**Tester:** [Name]
**Environment:** Dev (localhost)

#### Welcome Page
- [ ] Tested
- Result:
- Notes:

#### Sign In
- [ ] Tested
- Result:
- Notes:

#### Farmer Registration
- [ ] Tested
- Result:
- Notes:

#### Student Registration
- [ ] Tested
- Result:
- Notes:

#### Expert Registration
- [ ] Tested
- Result:
- Notes:

#### Officer Registration
- [ ] Tested
- Result:
- Notes:

#### Error Handling
- [ ] Tested
- Result:
- Notes:

---

## Known Issues

### High Priority
- [ ] None currently

### Medium Priority
- [ ] Google OAuth backend integration pending
- [ ] Email verification not implemented
- [ ] Password reset not implemented

### Low Priority
- [ ] Admin approval email notifications not implemented

---

## Testing Tools

### Manual Testing
1. Open http://localhost:3000/ in browser
2. Use test data provided above
3. Check browser console for errors (F12)
4. Verify network requests in Network tab

### API Testing (Postman/curl)
```bash
# Health Check
curl http://localhost:5000/api/health

# Farmer Registration
curl -X POST http://localhost:5000/api/auth/register/farmer \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test Farmer",
    "email": "test@farmer.com",
    "password": "Test@1234",
    "phone": "9876543210",
    "state": "Bihar",
    "district": "Patna"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@farmer.com",
    "password": "Test@1234"
  }'
```

### Database Verification
```bash
# Connect to MongoDB
mongosh

# Check users collection
use agridetect
db.users.find().pretty()

# Check pending approvals
db.users.find({ status: "pending" }).pretty()
```

---

## Next Steps After Testing

1. **If all tests pass:**
   - Mark Phase 6 authentication as complete
   - Move to production deployment preparation
   - Document any edge cases found

2. **If tests fail:**
   - Log issues in Known Issues section
   - Prioritize critical bugs
   - Fix and retest

3. **Future Enhancements:**
   - Implement Google OAuth backend
   - Add email verification flow
   - Add password reset functionality
   - Add admin approval email notifications
   - Add session management and token refresh

---

## Contact

**Developer:** Kiro AI
**Project:** AgriDetect Platform
**Phase:** Phase 6 - Final Integration & Security Testing
