@echo off
echo Starting AgriDetect Backend...
cd /d D:\AgriDetect\backend
pm2 start ecosystem.config.cjs
pm2 save
echo.
echo Backend started successfully!
echo Use 'pm2 status' to check status
pause
