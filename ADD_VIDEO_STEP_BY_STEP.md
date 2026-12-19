# 🎥 Manually Video Add Karne Ka Complete Guide

## Method 1: Script Run Karke (Easiest)

### Step 1: Apni Video Files Taiyar Karein

Pehle apni video files ko ek folder mein rakhe:

```
d:\AgriDetect\public\videos\
├── tomato-disease.mp4
├── rice-pest.mp4
├── wheat-symptoms.mp4
└── ...
```

Thumbnails ke liye (optional):
```
d:\AgriDetect\public\images\thumbnails\
├── tomato-disease.jpg
├── rice-pest.jpg
└── ...
```

### Step 2: Script Edit Karein

File: `d:\AgriDetect\backend\database\add_videos_manually.js`

Apni video details ke saath edit karein:

```javascript
const videos = [
  {
    title: 'Apni Video Ka Title',
    description: 'Complete description...',
    short_description: 'Short summary',
    category_id: 1,  // Check categories pehle
    crop_name: 'Tomato',
    disease_pest_name: 'Early Blight',
    video_type: 'Disease Development',

    // IMPORTANT: Apni video ka path
    video_url: '/videos/YOUR_VIDEO_FILE.mp4',
    thumbnail_url: '/images/thumbnails/YOUR_THUMBNAIL.jpg',

    storage_provider: 'local',
    storage_path: 'public/videos/YOUR_VIDEO_FILE.mp4',
    duration: 720,  // seconds mein
    file_size: 45000000,  // bytes mein
    difficulty_level: 'Beginner',
    language: 'hi',
    learning_objectives: JSON.stringify([
      'Point 1',
      'Point 2'
    ]),
    tags: JSON.stringify(['Tag1', 'Tag2']),
    uploaded_by: 1,
    is_published: 1
  }
];
```

### Step 3: Script Run Karein

```bash
cd d:\AgriDetect\backend\database
node add_videos_manually.js
```

### Step 4: Verify Karein

```bash
node -e "const Database = require('better-sqlite3'); const db = new Database('./agridetect.db'); const videos = db.prepare('SELECT * FROM educational_videos').all(); console.log('Total videos:', videos.length); videos.forEach(v => console.log('-', v.title));"
```

---

## Method 2: Direct SQL Query (Quickest)

### Step 1: SQLite Database Kholein

```bash
cd d:\AgriDetect\backend\database
sqlite3 agridetect.db
```

### Step 2: Categories Dekhe

```sql
SELECT id, category_name FROM video_categories;
```

Output:
```
1|Crop Diseases
2|Pest Management
3|Disease Development
...
```

### Step 3: Video Insert Karein

**Example 1: Tomato Disease Video**

```sql
INSERT INTO educational_videos (
  title,
  description,
  short_description,
  category_id,
  crop_name,
  disease_pest_name,
  video_type,
  video_url,
  thumbnail_url,
  storage_provider,
  storage_path,
  duration,
  file_size,
  difficulty_level,
  language,
  learning_objectives,
  tags,
  uploaded_by,
  is_published,
  created_at
) VALUES (
  'टमाटर में अगेती झुलसा रोग का विकास',
  'इस वीडियो में देखें कैसे टमाटर में अगेती झुलसा रोग विकसित होता है। रोग के शुरुआती लक्षण, प्रगति के चरण, और गंभीर संक्रमण की पहचान सीखें।',
  'टमाटर में Early Blight रोग का विकास - शुरुआत से गंभीर संक्रमण तक',
  1,
  'Tomato',
  'Early Blight',
  'Disease Development',
  '/videos/tomato-disease.mp4',
  '/images/thumbnails/tomato-disease.jpg',
  'local',
  'public/videos/tomato-disease.mp4',
  720,
  45000000,
  'Beginner',
  'hi',
  '["स्वस्थ टमाटर पौधे की पहचान करें","रोग के शुरुआती लक्षण देखें","रोग प्रगति के विभिन्न चरणों को समझें","गंभीर संक्रमण की पहचान करें"]',
  '["Tomato","Disease","Early Blight","Fungal","Symptoms"]',
  1,
  1,
  CURRENT_TIMESTAMP
);
```

**Example 2: Rice Pest Video**

```sql
INSERT INTO educational_videos (
  title, description, short_description, category_id, crop_name, disease_pest_name,
  video_type, video_url, thumbnail_url, storage_provider, storage_path,
  duration, file_size, difficulty_level, language, learning_objectives, tags,
  uploaded_by, is_published, created_at
) VALUES (
  'धान में तना छेदक कीट का आक्रमण',
  'धान की फसल में तना छेदक कीट के आक्रमण को समझें। इस वीडियो में दिखाया गया है कीट का जीवन चक्र, अंडे देना, लार्वा विकास और क्षति।',
  'धान में Stem Borer का complete life cycle और damage',
  2,
  'Rice',
  'Stem Borer',
  'Pest Attack',
  '/videos/rice-stem-borer.mp4',
  '/images/thumbnails/rice-stem-borer.jpg',
  'local',
  'public/videos/rice-stem-borer.mp4',
  540,
  38000000,
  'Intermediate',
  'hi',
  '["कीट की पहचान करें","अंडों को पहचानें","लार्वा के चरण समझें","क्षति का आकलन करें"]',
  '["Rice","Pest","Stem Borer","Insect","Attack"]',
  1,
  1,
  CURRENT_TIMESTAMP
);
```

### Step 4: Check Karein

```sql
SELECT id, title, crop_name, disease_pest_name FROM educational_videos;
```

### Step 5: Exit SQLite

```
.exit
```

---

## Method 3: YouTube/Online Videos Use Karein

Agar aapke paas local videos nahi hain, to YouTube links use kar sakte hain:

### Step 1: YouTube Video URL Copy Karein

Example: `https://www.youtube.com/watch?v=VIDEO_ID`

### Step 2: Embed URL Banayein

```
https://www.youtube.com/embed/VIDEO_ID
```

### Step 3: Database Mein Add Karein

```sql
INSERT INTO educational_videos (
  title, description, short_description, category_id, crop_name, disease_pest_name,
  video_type, video_url, thumbnail_url, storage_provider, storage_path,
  duration, file_size, difficulty_level, language, learning_objectives, tags,
  uploaded_by, is_published, created_at
) VALUES (
  'Tomato Disease Management',
  'Complete guide to tomato disease management practices',
  'Learn disease management in tomatoes',
  1,
  'Tomato',
  'Early Blight',
  'Disease Development',
  'https://www.youtube.com/embed/YOUR_VIDEO_ID',
  'https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg',
  'youtube',
  'youtube',
  600,
  0,
  'Beginner',
  'en',
  '["Identify diseases","Apply treatments","Prevent infections"]',
  '["Tomato","Disease","Management"]',
  1,
  1,
  CURRENT_TIMESTAMP
);
```

---

## 📂 File Structure Setup

### Create Required Folders:

```bash
# Windows
mkdir d:\AgriDetect\public\videos
mkdir d:\AgriDetect\public\images\thumbnails

# PowerShell
New-Item -ItemType Directory -Force -Path "d:\AgriDetect\public\videos"
New-Item -ItemType Directory -Force -Path "d:\AgriDetect\public\images\thumbnails"
```

### Copy Your Videos:

```bash
# Copy video files
copy "C:\Your\Videos\*.mp4" "d:\AgriDetect\public\videos\"

# Copy thumbnails
copy "C:\Your\Thumbnails\*.jpg" "d:\AgriDetect\public\images\thumbnails\"
```

---

## 🎯 Important Fields Explanation

### Required Fields:
- **title**: Video ka naam (Hindi/English)
- **description**: Detailed description
- **category_id**: Category ID (1-7, pehle check karein)
- **video_url**: Video file ka path
- **is_published**: 1 = Published, 0 = Draft

### Optional Fields:
- **thumbnail_url**: Thumbnail image path
- **crop_name**: Crop ka naam (Tomato, Rice, Wheat, etc.)
- **disease_pest_name**: Disease/Pest ka naam
- **video_type**: Type (Disease Development, Pest Attack, etc.)
- **difficulty_level**: Beginner, Intermediate, Advanced
- **language**: hi, en, hi-en
- **duration**: Seconds mein (720 = 12 minutes)
- **file_size**: Bytes mein
- **learning_objectives**: JSON array of learning points
- **tags**: JSON array of keywords

---

## 🎬 Quick Template (Copy-Paste Ready)

Apni video ke liye ye template use karein:

```sql
INSERT INTO educational_videos (
  title, description, short_description, category_id, crop_name, disease_pest_name,
  video_type, video_url, thumbnail_url, storage_provider, storage_path,
  duration, file_size, difficulty_level, language, learning_objectives, tags,
  uploaded_by, is_published, created_at
) VALUES (
  'YOUR_TITLE_HERE',
  'YOUR_DETAILED_DESCRIPTION_HERE',
  'YOUR_SHORT_DESCRIPTION_HERE',
  1,  -- Category ID: 1=Crop Diseases, 2=Pest Management, 3=Disease Development
  'YOUR_CROP_NAME',  -- Tomato, Rice, Wheat, etc.
  'YOUR_DISEASE_OR_PEST_NAME',  -- Early Blight, Stem Borer, etc.
  'Disease Development',  -- Video type
  '/videos/YOUR_VIDEO_FILE.mp4',  -- Video path
  '/images/thumbnails/YOUR_THUMBNAIL.jpg',  -- Thumbnail path
  'local',
  'public/videos/YOUR_VIDEO_FILE.mp4',
  720,  -- Duration in seconds
  45000000,  -- File size in bytes
  'Beginner',  -- Difficulty: Beginner, Intermediate, Advanced
  'hi',  -- Language: hi, en, hi-en
  '["Learning point 1","Learning point 2","Learning point 3"]',
  '["Tag1","Tag2","Tag3"]',
  1,  -- Uploaded by user ID 1 (admin)
  1,  -- Published (1=yes, 0=no)
  CURRENT_TIMESTAMP
);
```

---

## ✅ Verification Steps

### Step 1: Database Check

```bash
cd d:\AgriDetect\backend\database
node -e "const Database = require('better-sqlite3'); const db = new Database('./agridetect.db'); const videos = db.prepare('SELECT id, title, video_url, is_published FROM educational_videos').all(); console.log('Videos:', videos);"
```

### Step 2: API Check

```bash
curl http://localhost:5000/api/videos
```

### Step 3: Student Section Check

1. Login as student: `priya.sharma@student.com` / `Demo@123`
2. Go to Learning Hub
3. Click "Video Library" tab
4. Your videos should appear!

---

## 🔧 Troubleshooting

### Problem: Video not showing
**Solution**:
```sql
UPDATE educational_videos SET is_published = 1 WHERE id = YOUR_VIDEO_ID;
```

### Problem: Video not playing
**Solution**:
- Check video file path correct hai
- File `public/videos/` folder mein hai
- File format MP4 hai

### Problem: Thumbnail not showing
**Solution**:
- Thumbnail optional hai
- NULL set kar sakte hain: `thumbnail_url = NULL`

---

## 🚀 Quick Start (Sabse Aasan)

### Option A: YouTube Video Use Karein

```sql
-- Direct copy-paste karein, bas VIDEO_ID change karein

INSERT INTO educational_videos (
  title, description, category_id, crop_name, video_type, video_url,
  storage_provider, difficulty_level, language, is_published, created_at
) VALUES (
  'Sample Agricultural Video',
  'This is a sample video for demonstration',
  1,
  'Tomato',
  'Disease Development',
  'https://www.youtube.com/embed/dQw4w9WgXcQ',  -- Change this VIDEO_ID
  'youtube',
  'Beginner',
  'en',
  1,
  CURRENT_TIMESTAMP
);
```

### Option B: Local Test Video

```sql
-- Simple test entry

INSERT INTO educational_videos (
  title, description, category_id, video_url, is_published, created_at
) VALUES (
  'Test Video',
  'Test video description',
  1,
  '/videos/test.mp4',
  1,
  CURRENT_TIMESTAMP
);
```

---

## 📞 Commands Summary

```bash
# 1. Database open karein
cd d:\AgriDetect\backend\database
sqlite3 agridetect.db

# 2. Categories dekhe
SELECT * FROM video_categories;

# 3. Video add karein (SQL query upar se copy karein)
INSERT INTO educational_videos (...) VALUES (...);

# 4. Check karein
SELECT id, title FROM educational_videos;

# 5. Exit
.exit

# 6. Backend restart
cd d:\AgriDetect
pm2 restart agridetect-backend

# 7. Test on student section
# Login and check Video Library tab
```

---

✅ **Ab aap manually videos add kar sakte hain!**

Sabse aasan: YouTube link se start karein, baad mein apni videos use karein.
