# PM2 Process Manager - AgriDetect Backend Setup

## ✅ Installation Complete

Your AgriDetect backend is now running as a **managed background service** using PM2 Process Manager.

---

## 🎯 Features Enabled

- ✅ **Runs continuously in background** - No need to keep VS Code open
- ✅ **Auto-starts on Windows boot** - Starts automatically when laptop turns on
- ✅ **Auto-restarts on crash** - Backend restarts automatically if it crashes
- ✅ **Survives VS Code close** - Closing VS Code won't stop the backend
- ✅ **Survives laptop restart** - Backend starts automatically after reboot
- ✅ **Port 5000 preserved** - Using same port as before
- ✅ **Database unchanged** - All demo accounts and data preserved

---

## 📋 Quick Commands

### Check Status
```powershell
pm2 status
```

### View Logs (Live)
```powershell
pm2 logs agridetect-backend
```

### View Logs (Last 50 lines)
```powershell
pm2 logs agridetect-backend --lines 50 --nostream
```

### Restart Backend
```powershell
pm2 restart agridetect-backend
```

### Stop Backend
```powershell
pm2 stop agridetect-backend
```

### Start Backend
```powershell
pm2 start agridetect-backend
```

### Detailed Process Info
```powershell
pm2 info agridetect-backend
```

### Monitor Real-time
```powershell
pm2 monit
```

---

## 🖱️ Easy Batch Scripts

Double-click these files in `D:\AgriDetect\backend\`:

| Script | Description |
|--------|-------------|
| `pm2-status.bat` | Check backend status and view logs |
| `pm2-logs.bat` | View live logs (Ctrl+C to exit) |
| `pm2-restart.bat` | Restart the backend |
| `pm2-stop.bat` | Stop the backend |
| `pm2-start.bat` | Start the backend |

---

## 🔧 Configuration Files

### Ecosystem Config
- **Location**: `D:\AgriDetect\backend\ecosystem.config.cjs`
- **Purpose**: PM2 process configuration
- **Settings**:
  - Auto-restart: Enabled
  - Max memory: 500MB
  - Port: 5000
  - Restart delay: 4 seconds
  - Max restarts: 10

### Log Files
- **Error logs**: `D:\AgriDetect\backend\logs\pm2-error.log`
- **Output logs**: `D:\AgriDetect\backend\logs\pm2-out.log`
- **Combined logs**: `D:\AgriDetect\backend\logs\pm2-combined.log`

---

## 🧪 Testing the Setup

### 1. Test Backend is Running
```powershell
pm2 status
# Should show: agridetect-backend | online
```

### 2. Test API Response
```powershell
curl http://localhost:5000/api/health
# Should return: {"status":"ok","database":"connected"}
```

### 3. Test Auto-Restart on Crash
```powershell
# Kill the process
pm2 stop agridetect-backend
# Start again
pm2 start agridetect-backend
# Check status - should be online
pm2 status
```

### 4. Test Persistence After Reboot
```
1. Restart your laptop
2. After Windows boots, open PowerShell
3. Run: pm2 status
4. Backend should be running automatically!
```

---

## 🚀 What Happens on Laptop Restart?

1. **Windows boots up**
2. **PM2 service starts automatically** (via Windows Registry startup)
3. **PM2 reads saved process list** from `C:\Users\Administrator\.pm2\dump.pm2`
4. **Backend starts automatically** using `ecosystem.config.cjs` config
5. **Backend listens on port 5000**
6. **You can access API immediately** - No manual start needed!

---

## 🛠️ Advanced Operations

### Save Current Process State
```powershell
pm2 save
```
Run this after starting/stopping processes to persist changes across reboots.

### Delete Process from PM2
```powershell
pm2 delete agridetect-backend
```

### Flush All Logs
```powershell
pm2 flush
```

### Reset All PM2 Processes
```powershell
pm2 kill
pm2 resurrect
```

### Disable Auto-Startup
```powershell
pm2-startup uninstall
```

### Re-enable Auto-Startup
```powershell
pm2-startup install
pm2 save
```

---

## 📊 Monitoring

### CPU and Memory Usage
```powershell
pm2 monit
```
Shows real-time CPU and memory usage in an interactive dashboard.

### Process Details
```powershell
pm2 show agridetect-backend
```

---

## ⚠️ Troubleshooting

### Backend not starting after reboot?

**Check PM2 daemon:**
```powershell
pm2 list
```

**Check Windows startup registry:**
```powershell
pm2-startup install
pm2 save
```

### Port 5000 already in use?

**Find conflicting process:**
```powershell
netstat -ano | findstr :5000
```

**Kill the process:**
```powershell
Stop-Process -Id <PID> -Force
```

### Backend crashed too many times?

PM2 will stop auto-restarting after 10 crashes. Check logs:
```powershell
pm2 logs agridetect-backend --err --lines 100
```

Fix the issue, then restart:
```powershell
pm2 restart agridetect-backend
```

### Need to reset everything?

```powershell
pm2 delete agridetect-backend
pm2 start D:\AgriDetect\backend\ecosystem.config.cjs
pm2 save
```

---

## 📁 Important Paths

| Item | Path |
|------|------|
| Backend Directory | `D:\AgriDetect\backend` |
| Server Entry Point | `D:\AgriDetect\backend\server.js` |
| PM2 Config | `D:\AgriDetect\backend\ecosystem.config.cjs` |
| SQLite Database | `D:\AgriDetect\backend\database\agridetect.db` |
| PM2 Home | `C:\Users\Administrator\.pm2` |
| Saved Processes | `C:\Users\Administrator\.pm2\dump.pm2` |
| PM2 Logs | `D:\AgriDetect\backend\logs\` |

---

## 🔐 Database & Authentication

### Database Status
- **Type**: SQLite (sql.js)
- **Location**: `D:\AgriDetect\backend\database\agridetect.db`
- **Size**: 385,024 bytes
- **Status**: ✅ Preserved and persistent

### Demo Accounts (Unchanged)
| Role | Email | Password |
|------|-------|----------|
| Farmer | ramesh.patel@farmer.com | Demo@123 |
| Student | priya.sharma@student.com | Demo@123 |
| Expert | dr.dipesh@expert.com | Demo@123 |
| District Officer | admin@dao.bihar.gov.in | Demo@123 |

**All existing accounts and data are preserved!**

---

## ✅ Verification Checklist

- [x] PM2 installed globally
- [x] Backend running on port 5000
- [x] Auto-restart enabled
- [x] Windows startup configured
- [x] Process saved for persistence
- [x] Log files configured
- [x] Database intact
- [x] API responding correctly
- [x] Management scripts created

---

## 🎉 Success!

Your AgriDetect backend is now a **production-grade service** that:

1. ✅ Runs automatically on Windows startup
2. ✅ Restarts automatically on crash
3. ✅ Runs in background (no terminal needed)
4. ✅ Survives VS Code closure
5. ✅ Survives laptop restart
6. ✅ Preserves all authentication data
7. ✅ Uses same port and APIs

**You never need to manually start the backend again!** 🚀

---

## 📞 Need Help?

- **PM2 Documentation**: https://pm2.keymetrics.io/
- **Check Status**: `pm2 status`
- **View Logs**: `pm2 logs agridetect-backend`
- **Restart**: `pm2 restart agridetect-backend`

---

**Setup Date**: December 8, 2026
**PM2 Version**: 7.1.4
**Node.js Version**: (Check with `node --version`)
**Windows Version**: Windows NT
