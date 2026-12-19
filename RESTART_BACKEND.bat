@echo off
echo ========================================
echo   RESTARTING AGRIDETECT BACKEND
echo ========================================
echo.

cd /d "%~dp0backend"

echo Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul

echo.
echo Waiting 2 seconds...
timeout /t 2 /nobreak >nul

echo.
echo Starting backend server...
echo.

start "AgriDetect Backend" cmd /k "npm start"

echo.
echo ========================================
echo   Backend is starting in new window!
echo ========================================
echo.
echo Now you can:
echo 1. Test video URL: http://localhost:5000/vr-videos/tomato-timelapse.mp4
echo 2. Open TEST_VIDEO_URL.html in browser
echo 3. Or open the app: http://localhost:3001
echo.
pause
