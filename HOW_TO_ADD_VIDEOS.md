# 📹 Kaise Add Karein Downloaded Videos

## ✅ System Ready Hai!

Aapka video system ab bilkul simple hai. Koi bhi video 4 steps mein add kar sakte ho!

---

## 🎬 Video Add Karne Ke 4 Steps:

### Step 1: Video Download Karo
```
Koi bhi video download karo (MP4 format best hai)
```

### Step 2: Video Copy Karo
```powershell
# Is folder mein copy karo:
D:\AgriDetect\backend\public\vr-videos\

# Simple name do (spaces avoid karo):
✅ Good: rice-farming.mp4
✅ Good: wheat-disease.mp4
❌ Avoid: my video with spaces.mp4
```

### Step 3: Database Mein Add Karo
```powershell
# File open karo:
D:\AgriDetect\backend\add-vr-video.js

# Line 25 ke baad ye add karo:
  {
    title: 'Aapka Video Title',
    description: 'Video ka description',
    filename: 'your-video.mp4',  // Step 2 mein diya hua naam
    duration: 300,  // Seconds mein
    difficulty: 'Beginner',  // Beginner, Intermediate, or Advanced
    experienceType: 'Field Visit'  // Field Visit, Disease Detection, IPM Demo
  },
```

### Step 4: Script Run Karo
```powershell
cd D:\AgriDetect
node backend/add-vr-video.js
```

**Done! Backend restart karo:**
```powershell
cd backend
npm start
```

---

## 📂 Folder Structure:

```
D:\AgriDetect\
  └── backend\
      └── public\
          └── vr-videos\          ← YAHAN VIDEOS RAKHO!
              ├── tomato-timelapse.mp4  ← Already added!
              ├── your-video-1.mp4      ← Aapki videos yahan
              ├── your-video-2.mp4
              └── README.md
```

---

## 🎯 Example: Rice Farming Video Add Karna

### 1. Video Download Karo
```
Let's say: "Rice Cultivation Complete Guide.mp4"
```

### 2. Copy & Rename
```powershell
# Copy to:
D:\AgriDetect\backend\public\vr-videos\rice-cultivation.mp4
```

### 3. Edit add-vr-video.js
```javascript
// Open: backend/add-vr-video.js
// Find line 16 (videosToAdd array)
// Add this:

const videosToAdd = [
  {
    title: 'Growing Tomatoes: 160 Days Time Lapse',
    description: '...',
    filename: 'tomato-timelapse.mp4',
    duration: 600,
    difficulty: 'Beginner',
    experienceType: 'Field Visit'
  },
  // NEW VIDEO - Add here:
  {
    title: 'Rice Cultivation Complete Guide',
    description: 'Complete guide to rice farming from land preparation to harvest',
    filename: 'rice-cultivation.mp4',
    duration: 480,
    difficulty: 'Intermediate',
    experienceType: 'Field Visit'
  }
];
```

### 4. Run Script
```powershell
node backend/add-vr-video.js
```

Output:
```
✅ Added: Rice Cultivation Complete Guide
   File: rice-cultivation.mp4
   URL: /vr-videos/rice-cultivation.mp4
```

### 5. Restart Backend
```powershell
cd backend
npm start
```

**Done! Ab rice video VR section mein dikhega!** 🎉

---

## 🎨 Video Options:

### Experience Types:
- `Field Visit` - Farm tours, field visits
- `Disease Detection` - Disease identification
- `IPM Demo` - Pest management demos
- `Pest Management` - Pest control techniques
- `Harvesting` - Harvest demonstrations

### Difficulty Levels:
- `Beginner` - Basic, easy to understand
- `Intermediate` - Moderate complexity
- `Advanced` - Expert level content

### Duration:
```javascript
duration: 300   // 5 minutes
duration: 600   // 10 minutes
duration: 1200  // 20 minutes
```

---

## ✅ Current Videos:

| # | Title | Filename | Status |
|---|-------|----------|--------|
| 5 | Growing Tomatoes: 160 Days | tomato-timelapse.mp4 | ✅ Ready |

---

## 🔧 Troubleshooting:

### Video file not found?
```powershell
# Check if file exists:
Test-Path "backend/public/vr-videos/your-video.mp4"
# Should return: True

# If False:
1. Check filename spelling
2. Check file is in correct folder
3. Use simple filename (no spaces, no special characters)
```

### Video not showing in app?
```
1. Check backend restarted: cd backend && npm start
2. Clear browser cache: Ctrl+Shift+Delete
3. Hard refresh: Ctrl+F5
4. Check browser console (F12) for errors
```

### Script error?
```
1. Check JSON syntax in add-vr-video.js
2. Make sure commas are correct
3. Each video object needs all fields
4. Last video in array should NOT have comma after }
```

---

## 📝 Template for New Videos:

Copy-paste this in add-vr-video.js:

```javascript
{
  title: 'Your Video Title Here',
  description: 'Detailed description of what video shows...',
  filename: 'simple-filename.mp4',
  duration: 300,
  difficulty: 'Beginner',
  experienceType: 'Field Visit'
},
```

---

## 🎥 Supported Formats:

- ✅ **MP4** (Best - recommended)
- ✅ **WebM** (Good browser support)
- ✅ **OGG** (Works but less common)

---

## 💡 Tips:

1. **File Size:** Keep under 200MB for smooth streaming
2. **Naming:** Use lowercase, hyphens instead of spaces
3. **Resolution:** 720p or 1080p works best
4. **Format:** Always prefer MP4 (H.264 codec)
5. **Testing:** Test video URL before adding to database:
   ```
   http://localhost:5000/vr-videos/your-video.mp4
   ```

---

## 🚀 Quick Reference Card:

```
┌─────────────────────────────────────────────────┐
│  QUICK STEPS TO ADD VIDEO                      │
├─────────────────────────────────────────────────┤
│  1. Copy video to:                              │
│     backend/public/vr-videos/my-video.mp4       │
│                                                 │
│  2. Edit:                                       │
│     backend/add-vr-video.js                     │
│     (Add video details in videosToAdd array)    │
│                                                 │
│  3. Run:                                        │
│     node backend/add-vr-video.js                │
│                                                 │
│  4. Restart:                                    │
│     cd backend && npm start                     │
│                                                 │
│  ✅ DONE! Video shows in VR Learning section!  │
└─────────────────────────────────────────────────┘
```

---

## 🎊 Summary:

**Setup:** ✅ Complete
**Current Videos:** 1 (Tomato Time Lapse)
**Videos Folder:** `backend/public/vr-videos/`
**Add Script:** `backend/add-vr-video.js`
**URL Pattern:** `/vr-videos/filename.mp4`

**Future videos:** Sirf 4 steps follow karo aur add karo! 🎬
