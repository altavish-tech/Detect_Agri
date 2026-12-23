Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Backend Connection Test" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Test Local Backend
Write-Host "1. Testing Local Backend (Port 5000)..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing -TimeoutSec 5
    Write-Host "   ✅ Local Backend: WORKING" -ForegroundColor Green
    Write-Host "   Response: $($response.Content)" -ForegroundColor Gray
} catch {
    Write-Host "   ❌ Local Backend: NOT WORKING" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Gray
}

Write-Host ""

# Test Render Backend
Write-Host "2. Testing Render Backend (might be slow on first request)..." -ForegroundColor Yellow
Write-Host "   Please wait 30-60 seconds..." -ForegroundColor Gray
try {
    $response = Invoke-WebRequest -Uri "https://agridetect-3uzz.onrender.com/api/health" -UseBasicParsing -TimeoutSec 60
    Write-Host "   ✅ Render Backend: WORKING" -ForegroundColor Green
    Write-Host "   Response: $($response.Content)" -ForegroundColor Gray
} catch {
    Write-Host "   ❌ Render Backend: NOT RESPONDING" -ForegroundColor Red
    Write-Host "   This is normal - Render free tier sleeps after inactivity" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   👉 Solution: Open this URL in browser to wake it up:" -ForegroundColor Cyan
    Write-Host "   https://agridetect-3uzz.onrender.com/api/health" -ForegroundColor White
    Write-Host ""
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  PM2 Status" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
pm2 status

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Recommendations" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

if ($response) {
    Write-Host "✅ Your backend is working!" -ForegroundColor Green
    Write-Host "   Now test your Vercel deployment" -ForegroundColor White
} else {
    Write-Host "⚠️  Backend needs to be woken up" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options:" -ForegroundColor White
    Write-Host "1. Open https://agridetect-3uzz.onrender.com/api/health in browser" -ForegroundColor Gray
    Write-Host "2. Wait 30-60 seconds for it to wake up" -ForegroundColor Gray
    Write-Host "3. Use ngrok to expose local backend (see FIX_BACKEND_CONNECTION.md)" -ForegroundColor Gray
}

Write-Host ""
pause
