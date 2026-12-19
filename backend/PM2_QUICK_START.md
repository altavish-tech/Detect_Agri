# PM2 Quick Start Guide - AgriDetect Backend

## 🎯 Problem Solved

**Before PM2:**
- ❌ Backend stopped when VS Code closed
- ❌ Backend stopped when laptop restarted
- ❌ Had to manually start backend every time
- ❌ Demo accounts seemed to disappear

**After PM2:**
- ✅ Backend runs continuously in background
- ✅ Backend starts automatically on laptop boot
- ✅ Backend restarts automatically if it crashes
- ✅ Demo accounts always available
- ✅ No need to open VS Code to run backend

---

## 🚀 Quick Commands

### Check if Backend is Running
```powershell
pm2 status
```
Expected output: `agridetect-backend | online`

### View Live Logs
```powershell
pm2 logs agridetect-backend
```
Press `Ctrl+C` to exit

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

---

## 🖱️ Double-Click Shortcuts

| File | What it Does |
|------|--------------|
| `pm2-status.bat` | Shows backend status and recent logs |
| `pm2-logs.bat` | Shows live logs (like a terminal) |
| `pm2-restart.bat` | Restarts the backend |
| `pm2-stop.bat` | Stops the backend |
| `pm2-start.bat` | Starts the backend |

**Location**: `D:\AgriDetect\backend\`

---

## ✅ Current Status

**Backend Status**: 🟢 **ONLINE**

**Running on**: http://localhost:5000

**Database**: `D:\AgriDetect\backend\database\agridetect.db` (385 KB)

**PM2 Config**: `D:\AgriDetect\backend\ecosystem.config.cjs`

**Uptime**: Since December 8, 2026, 9:20 PM

**Auto-Start**: ✅ Enabled (starts on Windows boot)

**Auto-Restart**: ✅ Enabled (restarts on crash)

---

## 🧪 Test Everything is Working

### 1. Check Backend Status
```powershell
pm2 status
```
Should show: `online`

### 2. Test API
```powershell
curl http://localhost:5000/api/health
```
Should return: `{"status":"ok","database":"connected"}`

### 3. Test Login (Expert)
```powershell
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"dr.dipesh@expert.com\",\"password\":\"Demo@123\"}"
```
Should return user data and token

### 4. Test Auto-Start (After Reboot)
1. Restart your laptop
2. Open PowerShell
3. Run: `pm2 status`
4. Backend should already be running! 🎉

---

## 📱 Demo Accounts (Ready to Use)

| Role | Email | Password |
|------|-------|----------|
| **Farmer** | ramesh.patel@farmer.com | Demo@123 |
| **Student** | priya.sharma@student.com | Demo@123 |
| **Expert** | dr.dipesh@expert.com | Demo@123 |
| **District Officer** | admin@dao.bihar.gov.in | Demo@123 |

**All accounts are permanent and work immediately!**

---

## ⚠️ Troubleshooting

### "Cannot connect to server" in UI?

**Check if backend is running:**
```powershell
pm2 status
```

If status is `stopped` or `errored`:
```powershell
pm2 restart agridetect-backend
```

### Backend not starting on laptop restart?

**Re-configure auto-start:**
```powershell
pm2-startup install
pm2 save
```

### Need to see error logs?

```powershell
pm2 logs agridetect-backend --err
```

### Backend using too much memory?

```powershell
pm2 restart agridetect-backend
```

---

## 🎉 What You Can Do Now

1. ✅ **Close VS Code** - Backend keeps running
2. ✅ **Close all terminals** - Backend keeps running
3. ✅ **Restart laptop** - Backend starts automatically
4. ✅ **Login anytime** - Demo accounts always work
5. ✅ **Focus on frontend** - Backend runs in background

---

## 📞 Important Commands Cheat Sheet

| Task | Command |
|------|---------|
| Check status | `pm2 status` |
| View logs | `pm2 logs agridetect-backend` |
| Restart | `pm2 restart agridetect-backend` |
| Stop | `pm2 stop agridetect-backend` |
| Start | `pm2 start agridetect-backend` |
| Monitor CPU/RAM | `pm2 monit` |
| Process details | `pm2 info agridetect-backend` |
| Save state | `pm2 save` |

---

## 📄 More Documentation

For detailed documentation, see: `PM2_SETUP_GUIDE.md`

---

**Setup Complete** ✅
**Backend Running** 🟢
**Auto-Start Enabled** ✅
**Demo Accounts Ready** ✅

**You're all set!** 🚀
