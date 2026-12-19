# 🚀 Quick Restart Guide - See Your Tomato Video

## ✅ Setup Complete!

Your local tomato growing video is ready to show in VR section!

## 🔄 Restart Servers (2 Simple Steps)

### Step 1: Restart Backend (PowerShell Window 1)
```powershell
cd D:\AgriDetect\backend
npm start
```

Wait for this message:
```
✅ Server running on: http://localhost:5000
```

### Step 2: Restart Frontend (PowerShell Window 2)
```powershell
cd D:\AgriDetect
npm run dev
```

Wait for this message:
```
Local: http://localhost:3001
```

## 🎬 Test Your Video (3 Simple Steps)

### Step 1: Open Browser
```
http://localhost:3001
```

### Step 2: Login as Student
```
Email: priya.sharma@student.com
Password: Demo@123
```

### Step 3: Watch Video!
1. Click on **Student Dashboard**
2. Click on **"VR Learning"** tab
3. Scroll down - you'll see **5 VR experiences**
4. Look for the new one: **"Growing Tomatoes: Complete Life Cycle"** 🍅
5. **Click anywhere** on the video card
6. **Video player opens!** ✅
7. **Your tomato video plays!** 🎥

## 📊 What You'll See

```
┌─────────────────────────────────────────┐
│  VR Learning Tab                        │
├─────────────────────────────────────────┤
│                                         │
│  [Card 1: Tomato Farm Field Visit]     │
│  [Card 2: Rice Paddy Disease]          │
│  [Card 3: IPM in Wheat]                │
│  [Card 4: Potato Late Blight]          │
│  [Card 5: 🍅 Growing Tomatoes] ← NEW!  │
│                                         │
└─────────────────────────────────────────┘

Click on Card 5 ↓

┌─────────────────────────────────────────┐
│  🎬 Growing Tomatoes: Complete...   [×] │
│  ┌────────────────────────────────────┐ │
│  │                                    │ │
│  │  [Your 160-day time lapse video]  │ │
│  │  ▶ ━━━━━━━━━━ 🔊 ⚙ ⛶             │ │
│  │                                    │ │
│  └────────────────────────────────────┘ │
│  [Close Video]                          │
└─────────────────────────────────────────┘
```

## 🎯 Video Details

- **Title:** Growing Tomatoes: Complete Life Cycle
- **Description:** 160-day time lapse showing complete tomato growing process
- **Type:** VR Experience - Field Visit
- **Difficulty:** Beginner
- **Location:** VR Learning Section (Experience #5)
- **File:** `backend/uploads/videos/tomato-growing-timelapse.mp4`

## ✨ Features Working

✅ Click on video card → Modal opens
✅ Local MP4 video plays
✅ HTML5 video controls (play, pause, seek, volume, fullscreen)
✅ Close button works
✅ Click outside modal to close
✅ Smooth animations
✅ Professional UI

## 🐛 If Video Doesn't Show?

### Quick Checks:

**1. Backend Running?**
```powershell
# Should see this in backend terminal:
✅ Server running on: http://localhost:5000
```

**2. File Exists?**
```powershell
# Run this:
Test-Path "D:\AgriDetect\backend\uploads\videos\tomato-growing-timelapse.mp4"
# Should return: True
```

**3. Database Entry?**
```powershell
# Run this:
node backend/add_tomato_video_simple.js
# Should show: ID 5 with Tomato video
```

**4. Test Video URL Directly:**
```
Open in browser: http://localhost:5000/videos/tomato-growing-timelapse.mp4
Should start playing!
```

**5. Clear Browser Cache:**
```
Press: Ctrl + Shift + Delete
Clear: Cached images and files
Then: Reload page (Ctrl + F5)
```

## 📞 Need Help?

See detailed documentation:
- **Full Setup:** `LOCAL_VIDEO_SETUP_COMPLETE.md`
- **Troubleshooting:** See "🐛 Troubleshooting" section in setup doc

## 🎉 That's It!

**3 Commands Total:**
```powershell
# Terminal 1
cd D:\AgriDetect\backend && npm start

# Terminal 2
cd D:\AgriDetect && npm run dev

# Browser
http://localhost:3001 → Login → VR Learning → Click Tomato Video
```

**Happy Watching! 🍅🎬**

---

**Video:** Growing Tomatoes - 160 Days Time Lapse
**Status:** ✅ Ready to Play
**Location:** VR Learning Section, Card #5
