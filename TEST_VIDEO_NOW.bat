@echo off
echo ========================================
echo   TESTING VIDEO URL
echo ========================================
echo.
echo Opening test page in browser...
echo.
echo If videos play = Backend working! ✅
echo If videos don't play = Check backend logs
echo.
start "" "TEST_VIDEO_URL.html"
echo.
echo Also testing direct URL...
timeout /t 2 /nobreak >nul
start "" "http://localhost:5000/vr-videos/tomato-timelapse.mp4"
echo.
echo ========================================
echo   Tests opened in browser!
echo ========================================
pause
