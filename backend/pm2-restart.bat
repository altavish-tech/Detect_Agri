@echo off
echo Restarting AgriDetect Backend...
pm2 restart agridetect-backend
echo.
echo Backend restarted successfully!
pause
