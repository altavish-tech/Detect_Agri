# 📹 AgriDetect में अपनी Videos Upload कैसे करें

## 🔐 पहली शर्त: Admin Access

**महत्वपूर्ण**: Videos सिर्फ Admin role से upload की जा सकती हैं।

### Admin Login Credentials:
```
Email: admin@dao.bihar.gov.in
Password: Demo@123
```

---

## 📤 Video Upload करने का तरीका

### Method 1: API के Through Upload (Current Implementation)

#### API Endpoint:
```
POST http://localhost:5000/api/videos/upload
```

#### Required Data:
1. **Video File** (MP4, WebM, or AVI format, max 500MB)
2. **Thumbnail Image** (JPG/PNG, optional)
3. **Metadata**:
   - Title (शीर्षक)
   - Description (विवरण)
   - Short Description
   - Category ID (category चुनें)
   - Crop Name (फसल का नाम - Tomato, Rice, Wheat, etc.)
   - Disease/Pest Name (रोग/कीट का नाम)
   - Video Type (प्रकार)
   - Difficulty Level (Beginner/Intermediate/Advanced)
   - Language (hi/en)
   - Duration (seconds में)
   - Learning Objectives (सीखने के उद्देश्य)
   - Tags (टैग्स)

---

## 🛠️ Admin Video Upload Page बनाना (Solution)

आपके लिए एक simple admin page बनाते हैं जहाँ से आप videos upload कर सकें:

### Step 1: Admin Video Upload Page Create करें

**File Location**: `src/pages/admin/VideoUploadPage.tsx`

यह page में होगा:
- Video file select करने का option
- Thumbnail upload करने का option
- Form भरने के fields:
  - Title (Hindi/English)
  - Description
  - Category dropdown
  - Crop selection
  - Disease/Pest name
  - Video type (Disease Development, Pest Attack, Symptoms, Treatment)
  - Difficulty level
  - Language selection
  - Learning objectives (bullet points)
  - Tags

### Step 2: Upload Process:

```typescript
1. Admin login करें
2. Admin Dashboard → Video Management → Upload New Video
3. Video file select करें (MP4 recommended)
4. Thumbnail image upload करें (optional, auto-generated होगी)
5. Form भरें:
   - Title: "टमाटर में अगेती झुलसा रोग का विकास"
   - Category: "Crop Diseases"
   - Crop: "Tomato"
   - Disease: "Early Blight"
   - Type: "Disease Development"
   - Difficulty: "Beginner"
   - Language: "Hindi"
   - Duration: (auto-detect या manual enter)
6. Learning Objectives add करें
7. Tags add करें (Tomato, Disease, Fungal, etc.)
8. "Upload Video" button click करें
9. Progress bar देखें
10. Success होने पर "Publish" करें
```

---

## 📂 Video Categories Available:

Database में ये categories पहले से हैं:

1. **Crop Diseases** (फसल रोग)
   - Disease identification videos
   - Symptom recognition
   - Disease progression

2. **Pest Management** (कीट प्रबंधन)
   - Pest attack patterns
   - Life cycle videos
   - Control methods

3. **Disease Development** (रोग विकास)
   - How diseases develop step-by-step
   - Infection process
   - Spread patterns

4. **IPM Strategies** (IPM रणनीतियाँ)
   - Integrated Pest Management demonstrations
   - Field practices
   - Biological control

5. **Field Demonstrations** (फील्ड प्रदर्शन)
   - Real field scenarios
   - Farmer practices
   - Treatment applications

6. **Prevention Techniques** (रोकथाम तकनीक)
   - Preventive measures
   - Cultural practices
   - Sanitation methods

7. **Treatment Methods** (उपचार विधियाँ)
   - Chemical control
   - Biological control
   - Organic solutions

---

## 💡 Video Upload के लिए Best Practices:

### Video Format:
- **Recommended**: MP4 (H.264 codec)
- **Resolution**: 1080p (1920x1080) या 720p (1280x720)
- **Frame Rate**: 30fps या 60fps
- **Max Size**: 500MB (बड़ी files को compress करें)

### Thumbnail:
- **Size**: 1280x720 pixels
- **Format**: JPG या PNG
- **Clear image** जो video content दिखाए

### Title Guidelines:
- **Clear और descriptive**
- **Language**: Hindi या English (दोनों support हैं)
- **Example**: "टमाटर में अगेती झुलसा रोग - लक्षण और पहचान"

### Description:
- **Detailed explanation** (2-3 paragraphs)
- **Key points** mention करें
- **Learning outcomes** बताएं

### Tags:
- Relevant keywords add करें
- **Example**: "Tomato, Early Blight, Fungal Disease, Symptoms, Identification"

---

## 🔧 Technical Implementation (Developer के लिए)

### Current Status:
✅ Backend API ready है: `/api/videos/upload`
✅ Database tables ready हैं
✅ Storage service configured है (Local/Supabase)
❌ Admin UI page missing है (create करना होगा)

### Solution: Admin Upload Page बनाएं

मैं अभी एक complete admin video upload page बना देता हूँ।

---

## 🎯 Video Types और Examples:

### 1. Disease Development Videos (रोग विकास)
**Example Content**:
- Day 1: Healthy plant
- Day 3: First symptoms appear
- Day 7: Disease spreads
- Day 14: Severe infection
- Day 21: Plant death or treatment response

### 2. Pest Attack Videos (कीट आक्रमण)
**Example Content**:
- Pest identification
- Egg laying process
- Larva development
- Damage progression
- Control measures

### 3. Symptoms Recognition (लक्षण पहचान)
**Example Content**:
- Close-up shots of symptoms
- Early vs late stage
- Similar diseases comparison
- Field identification tips

### 4. Treatment Demonstration (उपचार प्रदर्शन)
**Example Content**:
- Spray preparation
- Application technique
- Safety measures
- Expected results
- Follow-up care

---

## 📊 Upload Process Flow:

```
1. Admin Login
   ↓
2. Navigate to Video Management
   ↓
3. Click "Upload New Video"
   ↓
4. Select Video File
   ↓
5. Upload Thumbnail (optional)
   ↓
6. Fill Metadata Form
   ↓
7. Add Learning Objectives
   ↓
8. Add Tags
   ↓
9. Click "Upload"
   ↓
10. Wait for Processing
    ↓
11. Preview Uploaded Video
    ↓
12. Publish to Students
```

---

## ✅ Video Upload Checklist:

पहले तैयारी:
- [ ] Video file ready (MP4 format)
- [ ] Thumbnail image ready (1280x720)
- [ ] Title तय किया (Hindi/English)
- [ ] Description लिखा (detailed)
- [ ] Category चुना
- [ ] Crop और Disease/Pest तय किया
- [ ] Difficulty level decide किया
- [ ] Learning objectives list बनाई
- [ ] Relevant tags की list बनाई

Upload Process:
- [ ] Admin account से login किया
- [ ] Video upload page खोला
- [ ] Video file select किया
- [ ] Thumbnail upload किया
- [ ] All metadata fill किया
- [ ] Preview check किया
- [ ] Upload click किया
- [ ] Success confirmation मिला
- [ ] Published किया

Post-Upload:
- [ ] Student account से verify किया
- [ ] Video properly display हो रही है
- [ ] Thumbnail दिख रहा है
- [ ] Category में show हो रही है
- [ ] Playback working है

---

## 🚀 Quick Start (अभी upload करने के लिए):

### Manual Method (जब तक Admin UI ready न हो):

Postman या curl से direct API call करें:

```bash
curl -X POST http://localhost:5000/api/videos/upload \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -F "video=@/path/to/your/video.mp4" \
  -F "thumbnail=@/path/to/thumbnail.jpg" \
  -F "title=टमाटर रोग विकास" \
  -F "description=टमाटर में अगेती झुलसा रोग का विकास" \
  -F "category_id=1" \
  -F "crop_name=Tomato" \
  -F "disease_pest_name=Early Blight" \
  -F "video_type=Disease Development" \
  -F "difficulty_level=Beginner" \
  -F "language=hi" \
  -F "duration=720"
```

---

## 🎓 Student Side पर Video कैसे दिखेगी:

Upload करने के बाद:

1. Student login करेगा (priya.sharma@student.com)
2. Learning Hub dashboard खुलेगा
3. "Video Library" tab पर click करेगा
4. Category filter से select करेगा
5. आपकी uploaded video card दिखेगी:
   - Thumbnail preview
   - Play button overlay
   - Duration badge
   - Difficulty tag
   - Crop और disease name
   - "Watch Now" button
6. Click करने पर video play होगी

---

## 🛡️ Security और Permissions:

- ✅ सिर्फ Admin role upload कर सकता है
- ✅ File size limit: 500MB
- ✅ Allowed formats: MP4, WebM, AVI
- ✅ Virus scanning (optional, implement करें)
- ✅ Video encoding (auto-process होगा)
- ✅ Thumbnail generation (auto या manual)

---

## 📞 Support:

अगर कोई problem आए तो:

1. Backend logs check करें: `pm2 logs agridetect-backend`
2. Console errors देखें (Browser DevTools)
3. Network tab में upload request check करें
4. Database में entry verify करें

---

**Next Step**: मैं अभी Admin Video Upload Page बना देता हूँ! 🚀
