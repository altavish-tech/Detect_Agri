@echo off
echo ====================================
echo   Wake Up Render Backend
echo ====================================
echo.
echo Opening Render backend in browser...
echo Please wait 30-60 seconds for it to wake up.
echo.

start https://agridetect-3uzz.onrender.com/api/health

echo.
echo Waiting for backend to respond...
timeout /t 30 /nobreak

echo.
echo Testing backend...
powershell -Command "try { $r = Invoke-WebRequest -Uri 'https://agridetect-3uzz.onrender.com/api/health' -UseBasicParsing -TimeoutSec 30; Write-Host 'SUCCESS: Backend is awake!' -ForegroundColor Green; $r.Content } catch { Write-Host 'Backend still warming up. Try again in a minute.' -ForegroundColor Yellow }"

echo.
echo ====================================
echo   Now test your Vercel deployment!
echo ====================================
pause
