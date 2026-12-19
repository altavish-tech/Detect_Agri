# ===================================================================
# AgriDetect Authentication System - Comprehensive Test Script
# ===================================================================
# This script tests all authentication features
# Run with: .\TEST_AUTHENTICATION.ps1
# ===================================================================

Write-Host "`n" -NoNewline
Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host "    🌾 AgriDetect Authentication System - Test Suite" -ForegroundColor Cyan
Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:5000"
$passed = 0
$failed = 0

# ===================================================================
# Test 1: Backend Health Check
# ===================================================================
Write-Host "TEST 1: Backend Health Check" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/health" -Method Get
    if ($response.status -eq "ok") {
        Write-Host "   ✓ Backend is running and healthy" -ForegroundColor Green
        Write-Host "   - Database: $($response.database)" -ForegroundColor Gray
        $passed++
    } else {
        Write-Host "   ✗ Backend health check failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Cannot connect to backend" -ForegroundColor Red
    Write-Host "   - Make sure backend is running: cd backend; node server.js" -ForegroundColor Yellow
    $failed++
}
Write-Host ""

# ===================================================================
# Test 2: Demo Account - Farmer
# ===================================================================
Write-Host "TEST 2: Demo Account Login - Farmer" -ForegroundColor Yellow
try {
    $body = @{
        email = "ramesh.patel@farmer.com"
        password = "Demo@123"
        role = "farmer"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    
    if ($response.success) {
        Write-Host "   ✓ Farmer demo account login successful" -ForegroundColor Green
        Write-Host "   - User: $($response.user.name)" -ForegroundColor Gray
        Write-Host "   - Email: $($response.user.email)" -ForegroundColor Gray
        Write-Host "   - Role: $($response.user.role)" -ForegroundColor Gray
        $passed++
    } else {
        Write-Host "   ✗ Farmer login failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Error: $_" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test 3: Demo Account - Student
# ===================================================================
Write-Host "TEST 3: Demo Account Login - Student" -ForegroundColor Yellow
try {
    $body = @{
        email = "priya.sharma@student.com"
        password = "Demo@123"
        role = "student"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    
    if ($response.success) {
        Write-Host "   ✓ Student demo account login successful" -ForegroundColor Green
        Write-Host "   - User: $($response.user.name)" -ForegroundColor Gray
        $passed++
    } else {
        Write-Host "   ✗ Student login failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Error: $_" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test 4: Demo Account - Expert
# ===================================================================
Write-Host "TEST 4: Demo Account Login - Expert" -ForegroundColor Yellow
try {
    $body = @{
        email = "dr.ramesh@expert.com"
        password = "Demo@123"
        role = "expert"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    
    if ($response.success) {
        Write-Host "   ✓ Expert demo account login successful" -ForegroundColor Green
        Write-Host "   - User: $($response.user.name)" -ForegroundColor Gray
        $passed++
    } else {
        Write-Host "   ✗ Expert login failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Error: $_" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test 5: Demo Account - District Officer
# ===================================================================
Write-Host "TEST 5: Demo Account Login - District Officer" -ForegroundColor Yellow
try {
    $body = @{
        email = "admin@dao.bihar.gov.in"
        password = "Demo@123"
        role = "officer"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    
    if ($response.success) {
        Write-Host "   ✓ District Officer demo account login successful" -ForegroundColor Green
        Write-Host "   - User: $($response.user.name)" -ForegroundColor Gray
        $passed++
    } else {
        Write-Host "   ✗ District Officer login failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Error: $_" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test 6: New User Registration
# ===================================================================
Write-Host "TEST 6: New User Registration" -ForegroundColor Yellow
$timestamp = [DateTimeOffset]::Now.ToUnixTimeSeconds()
$testEmail = "test.user.$timestamp@farmer.com"

try {
    $body = @{
        email = $testEmail
        password = "Test@123"
        name = "Test User $timestamp"
        phone = "9876543299"
        state = "Bihar"
        district = "Siwan"
        village = "Test Village"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/register/farmer" -Method Post -Body $body -ContentType "application/json"
    
    if ($response.success) {
        Write-Host "   ✓ New user registration successful" -ForegroundColor Green
        Write-Host "   - Email: $testEmail" -ForegroundColor Gray
        Write-Host "   - Name: $($response.user.name)" -ForegroundColor Gray
        
        # Try to login immediately
        $loginBody = @{
            email = $testEmail
            password = "Test@123"
            role = "farmer"
        } | ConvertTo-Json
        
        $loginResponse = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
        
        if ($loginResponse.success) {
            Write-Host "   ✓ Immediate login after registration successful" -ForegroundColor Green
            $passed++
        } else {
            Write-Host "   ✗ Login after registration failed" -ForegroundColor Red
            $failed++
        }
    } else {
        Write-Host "   ✗ Registration failed" -ForegroundColor Red
        $failed++
    }
} catch {
    Write-Host "   ✗ Error: $_" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test 7: Invalid Credentials
# ===================================================================
Write-Host "TEST 7: Invalid Credentials Handling" -ForegroundColor Yellow
try {
    $body = @{
        email = "wrong@email.com"
        password = "WrongPassword"
        role = "farmer"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json" -ErrorAction SilentlyContinue
    
    if (-not $response.success) {
        Write-Host "   ✓ Invalid credentials properly rejected" -ForegroundColor Green
        $passed++
    } else {
        Write-Host "   ✗ Invalid credentials were accepted (security issue!)" -ForegroundColor Red
        $failed++
    }
} catch {
    # Expected to fail
    Write-Host "   ✓ Invalid credentials properly rejected (as expected)" -ForegroundColor Green
    $passed++
}
Write-Host ""

# ===================================================================
# Test 8: Database File Exists
# ===================================================================
Write-Host "TEST 8: Database File Existence" -ForegroundColor Yellow
$dbPath = "d:\AgriDetect\backend\database\agridetect.db"
if (Test-Path $dbPath) {
    $dbSize = (Get-Item $dbPath).Length
    Write-Host "   ✓ Database file exists" -ForegroundColor Green
    Write-Host "   - Path: $dbPath" -ForegroundColor Gray
    Write-Host "   - Size: $dbSize bytes" -ForegroundColor Gray
    $passed++
} else {
    Write-Host "   ✗ Database file not found" -ForegroundColor Red
    $failed++
}
Write-Host ""

# ===================================================================
# Test Results Summary
# ===================================================================
Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host "                        Test Results Summary" -ForegroundColor Cyan
Write-Host "=====================================================================" -ForegroundColor Cyan
$total = $passed + $failed
$percentage = [math]::Round(($passed / $total) * 100, 1)

Write-Host ""
Write-Host "Total Tests:  $total" -ForegroundColor White
Write-Host "Passed:       $passed" -ForegroundColor Green
Write-Host "Failed:       $failed" -ForegroundColor $(if ($failed -eq 0) { "Green" } else { "Red" })
Write-Host "Success Rate: $percentage%" -ForegroundColor $(if ($percentage -eq 100) { "Green" } elseif ($percentage -ge 75) { "Yellow" } else { "Red" })
Write-Host ""

if ($failed -eq 0) {
    Write-Host "🎉 ALL TESTS PASSED! Authentication system is fully functional." -ForegroundColor Green
} elseif ($failed -le 2) {
    Write-Host "⚠️  Most tests passed. Review failed tests above." -ForegroundColor Yellow
} else {
    Write-Host "❌ Multiple tests failed. Check backend status and logs." -ForegroundColor Red
}

Write-Host ""
Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host ""

# ===================================================================
# Next Steps
# ===================================================================
if ($passed -eq $total) {
    Write-Host "✅ Next Steps:" -ForegroundColor Green
    Write-Host "   1. Start frontend: npm run dev" -ForegroundColor White
    Write-Host "   2. Open browser: http://localhost:3000/auth" -ForegroundColor White
    Write-Host "   3. Try logging in with demo accounts" -ForegroundColor White
    Write-Host "   4. Create a new account to test registration" -ForegroundColor White
    Write-Host ""
    Write-Host "📖 For Google OAuth and Email setup:" -ForegroundColor Cyan
    Write-Host "   See: AUTHENTICATION_SETUP_GUIDE.md" -ForegroundColor White
    Write-Host ""
}
