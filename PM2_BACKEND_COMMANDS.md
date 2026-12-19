# 🚀 Backend Kaise Run Karein (PM2 Commands)

## ✅ Backend Ab Chal Raha Hai!

Backend restart ho gaya hai aur `online` status mein hai!

---

## 🎯 PM2 Basic Commands:

### 1️⃣ Backend Status Check Karo:
```powershell
cd D:\AgriDetect\backend
pm2 status
```

**Ya double-click:**
```
backend\pm2-status.bat
```

**Expected Output:**
```
┌────┬──────────────────────┬─────────┐
│ id │ name                 │ status  │
├────┼──────────────────────┼─────────┤
│ 0  │ agridetect-backend   │ online  │  ✅
└────┴──────────────────────┴─────────┘
```

### 2️⃣ Backend Restart Karo:
```powershell
cd D:\AgriDetect\backend
pm2 restart agridetect-backend
```

**Ya double-click:**
```
backend\pm2-restart.bat
```

### 3️⃣ Backend Stop Karo:
```powershell
cd D:\AgriDetect\backend
pm2 stop agridetect-backend
```

**Ya double-click:**
```
backend\pm2-stop.bat
```

### 4️⃣ Backend Start Karo:
```powershell
cd D:\AgriDetect\backend
pm2 start agridetect-backend
```

**Ya double-click:**
```
backend\pm2-start.bat
```

### 5️⃣ Logs Dekho:
```powershell
cd D:\AgriDetect\backend
pm2 logs agridetect-backend
```

**Ya double-click:**
```
backend\pm2-logs.bat
```

**Stop logs:** `Ctrl+C`

---

## 🧪 Video Test Karo:

### Method 1: Test Page (Recommended)
```
D:\AgriDetect\TEST_VIDEO_NOW.bat par double-click
```

### Method 2: Direct URL
```
Browser mein ye URL dalein:
http://localhost:5000/vr-videos/tomato-timelapse.mp4
```

### Method 3: App Mein Dekho
```
http://localhost:3001
→ Login: priya.sharma@student.com / Demo@123
→ VR Learning tab
→ Click "Growing Tomatoes" card
```

---

## 📂 PM2 Scripts Location:

```
D:\AgriDetect\backend\
├── pm2-status.bat    ← Backend status check
├── pm2-restart.bat   ← Backend restart
├── pm2-start.bat     ← Backend start
├── pm2-stop.bat      ← Backend stop
└── pm2-logs.bat      ← Backend logs dekho
```

**Double-click karo aur use karo!** 🖱️

---

## 🔄 Jab Backend Code Change Ho:

### Option 1 (Easy):
```
backend\pm2-restart.bat par double-click
```

### Option 2 (PowerShell):
```powershell
cd D:\AgriDetect\backend
pm2 restart agridetect-backend
```

**Restart ke baad test zaroor karo!**

---

## ✅ Current Status:

✅ Backend: **ONLINE** (PM2 se manage ho raha hai)
✅ Video file: Ready at `backend/public/vr-videos/tomato-timelapse.mp4`
✅ Database: Entry added for video
✅ Route: `/vr-videos/` configured

**Ab sirf test karna baki hai!** 🎬

---

## 🎯 Test Checklist:

- [ ] PM2 status check kiya (`pm2 status`)
- [ ] Backend `online` status mein hai
- [ ] Direct video URL test kiya
- [ ] Video browser mein play ho raha hai
- [ ] App mein login kiya
- [ ] VR Learning tab mein video dikha
- [ ] Video modal mein play ho raha hai

**All checked = Working! 🎉**

---

## 🐛 Agar Backend Offline Ho:

```powershell
# 1. Status check
pm2 status

# 2. Agar offline hai to start karo
pm2 start agridetect-backend

# 3. Logs dekho kya error hai
pm2 logs agridetect-backend

# 4. Agar error ho to restart karo
pm2 restart agridetect-backend
```

---

## 💡 Pro Tips:

1. **PM2 automatic restart:** Backend crash ho jaye to PM2 automatic restart karta hai
2. **Logs always save:** PM2 logs `backend/logs/` folder mein save hote hain
3. **Multiple servers:** PM2 se multiple backends manage kar sakte ho
4. **Status dekhne ke liye:** Kabhi bhi `pm2 status` run karo

---

## 🚀 Quick Reference:

| Task | Command | Bat File |
|------|---------|----------|
| Status | `pm2 status` | `pm2-status.bat` |
| Start | `pm2 start agridetect-backend` | `pm2-start.bat` |
| Stop | `pm2 stop agridetect-backend` | `pm2-stop.bat` |
| Restart | `pm2 restart agridetect-backend` | `pm2-restart.bat` |
| Logs | `pm2 logs agridetect-backend` | `pm2-logs.bat` |

---

**Backend chal raha hai! Ab test karo! 🎬**

Video URL: http://localhost:5000/vr-videos/tomato-timelapse.mp4
