@echo off
echo Stopping AgriDetect Backend...
pm2 stop agridetect-backend
pm2 save
echo.
echo Backend stopped successfully!
pause
