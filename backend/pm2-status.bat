@echo off
echo AgriDetect Backend Status:
echo.
pm2 status
echo.
echo Detailed info:
pm2 info agridetect-backend
echo.
echo Recent logs:
pm2 logs agridetect-backend --lines 15 --nostream
pause
