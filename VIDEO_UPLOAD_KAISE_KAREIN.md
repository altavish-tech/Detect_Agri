# 📹 अपनी Videos कैसे Upload करें

## ✅ आसान तरीका (Step-by-Step)

### Step 1: Admin Account से Login करें
```
Email: admin@dao.bihar.gov.in
Password: Demo@123
```

### Step 2: Video Upload Page खोलें
Browser में जाएं:
```
http://localhost:5173/admin/video-upload
```

### Step 3: Video File Select करें
- "Select Video File" button पर click करें
- अपनी computer से video file चुनें (MP4 recommended)
- Maximum size: 500MB
- Video preview दिखेगा

### Step 4: Thumbnail Select करें (Optional)
- "Select Thumbnail" button पर click करें
- Image file चुनें (JPG या PNG)
- Recommended size: 1280x720 pixels

### Step 5: Form भरें

#### Basic Information:
1. **Title**: Video का नाम हिंदी या English में
   - उदाहरण: "टमाटर में अगेती झुलसा रोग का विकास"

2. **Short Description**: छोटा विवरण (2-3 lines)
   - उदाहरण: "इस video में देखें कैसे Early Blight रोग develop होता है"

3. **Detailed Description**: पूरा विवरण (4-5 paragraphs)
   - क्या सीखेंगे
   - Video में क्या दिखाया गया है
   - Important points

#### Classification:
1. **Category**: Select करें
   - Crop Diseases (फसल रोग)
   - Pest Management (कीट प्रबंधन)
   - Disease Development (रोग विकास)
   - IPM Strategies
   - Field Demonstrations
   - Prevention Techniques
   - Treatment Methods

2. **Crop Name**: फसल का नाम
   - Tomato, Rice, Wheat, Potato, Cotton, etc.

3. **Disease/Pest Name**: रोग या कीट का नाम
   - Early Blight, Late Blight, Fruit Borer, Stem Borer, etc.

4. **Video Type**: Video का प्रकार
   - Disease Development (रोग विकास)
   - Pest Attack (कीट आक्रमण)
   - Symptoms Recognition (लक्षण पहचान)
   - Treatment Method (उपचार विधि)
   - Prevention Technique (रोकथाम तकनीक)
   - Field Demonstration (फील्ड प्रदर्शन)
   - IPM Strategy

5. **Difficulty Level**: कठिनाई स्तर
   - Beginner (शुरुआती)
   - Intermediate (मध्यम)
   - Advanced (उन्नत)

6. **Language**: भाषा
   - Hindi (हिंदी)
   - English
   - Hindi + English (दोनों)

7. **Duration**: Video की लंबाई (seconds में)
   - Auto-detect होगा या manual enter करें

#### Learning Objectives:
Video से क्या सीखेंगे (Points add करें):
1. "Identify early symptoms of Early Blight"
2. "Understand disease progression stages"
3. "Learn preventive measures"

**Add Objective** button से और objectives add कर सकते हैं।

#### Tags:
Relevant keywords add करें:
- Tomato
- Disease
- Fungal
- Early Blight
- Symptoms
- Prevention

Tag type करें और **Add** button click करें।

### Step 6: Upload करें
- सभी fields check करें
- **"Upload Video"** button पर click करें
- Progress bar दिखेगा (0% to 100%)
- Wait करें जब तक upload complete न हो

### Step 7: Success Message
Upload successful होने पर:
- ✅ "Video uploaded successfully!" message दिखेगा
- Automatically redirect होगा admin dashboard पर
- Video database में save हो जाएगी

### Step 8: Publish करें (Optional)
- Admin dashboard से video को publish कर सकते हैं
- Published videos student section में दिखेंगी

---

## 🎥 Video Requirements:

### Format:
- **Recommended**: MP4 (H.264 codec)
- **Also Supported**: WebM, AVI, MOV
- **Resolution**: 720p या 1080p
- **Frame Rate**: 30fps या 60fps

### File Size:
- **Maximum**: 500MB
- Agar file badi hai to compress karein
- Online tools: HandBrake, FFmpeg

### Content Ideas:

#### Disease Development Videos:
- Day 1: Healthy plant close-up
- Day 3: First symptoms appear
- Day 7: Disease spread
- Day 14: Severe infection
- Day 21: Treatment results

#### Pest Attack Videos:
- Pest identification (close-up shots)
- Egg laying process
- Larva development
- Damage progression
- Control demonstration

#### Symptoms Recognition:
- Close-up shots of symptoms
- Early stage vs late stage comparison
- Different angles
- Field identification tips

#### Treatment Videos:
- Spray preparation
- Application technique
- Safety gear
- Expected results
- Follow-up care

---

## 📱 Student Side पर कैसे दिखेगा:

Upload के बाद:

1. Student login करेगा
2. Learning Hub → Video Library tab
3. Category filter से select करेगा
4. आपकी video card दिखेगी:
   - ✅ Thumbnail preview
   - ✅ Title और description
   - ✅ Play button overlay
   - ✅ Duration badge
   - ✅ Difficulty tag
   - ✅ Crop और disease name
5. "Watch Now" पर click करने पर video play होगी

---

## 🔥 Tips:

### अच्छी Video बनाने के लिए:
- ✅ Clear और stable shots लें
- ✅ Good lighting हो
- ✅ Audio clear हो
- ✅ Focus symptoms पर रखें
- ✅ Each stage clearly दिखाएं
- ✅ Hindi या English commentary दें

### Title Guidelines:
- Clear और descriptive हो
- Keywords include करें
- Length: 50-100 characters
- उदाहरण:
  - ✅ "टमाटर में अगेती झुलसा - लक्षण और पहचान | Early Blight Symptoms"
  - ❌ "Video 1"

### Description Guidelines:
- Detailed जानकारी दें
- क्या सीखेंगे वो बताएं
- Key points highlight करें
- Length: 200-500 words

### Tags:
- Relevant keywords use करें
- 5-10 tags optimal हैं
- Crop name, disease name, symptoms जरूर add करें

---

## ❌ Common Problems और Solutions:

### Problem 1: "File too large"
**Solution**:
- Video को compress करें
- HandBrake software use करें
- Target: 720p, 30fps, H.264 codec

### Problem 2: "Upload failed"
**Solution**:
- Internet connection check करें
- File format check करें (MP4 best है)
- Browser refresh करके retry करें
- PM2 backend check करें: `pm2 status`

### Problem 3: "Video not showing in student section"
**Solution**:
- Admin dashboard से video को "Publish" करें
- Database में entry verify करें
- Browser cache clear करें

### Problem 4: "Thumbnail not uploading"
**Solution**:
- Image size check करें (< 5MB)
- Format: JPG या PNG
- Thumbnail optional है, skip कर सकते हैं

---

## 🚀 Quick Checklist:

Upload करने से पहले:
- [ ] Video file ready (MP4 format, < 500MB)
- [ ] Thumbnail image (optional, 1280x720)
- [ ] Title तय किया (Hindi/English)
- [ ] Description लिखा (detailed)
- [ ] Category decide किया
- [ ] Crop और Disease/Pest name ready
- [ ] Learning objectives list बनाई
- [ ] Tags list बनाई

Upload के दौरान:
- [ ] Admin account से login किया
- [ ] /admin/video-upload page खोला
- [ ] Video file select किया
- [ ] Form सही भरा
- [ ] Preview check किया
- [ ] Upload button click किया

Upload के बाद:
- [ ] Success message दिखा
- [ ] Student account से verify किया
- [ ] Video properly play हो रही है

---

## 📞 Help:

अगर कोई problem आए:

1. **Backend check करें**:
   ```bash
   pm2 status
   pm2 logs agridetect-backend
   ```

2. **Browser console check करें**:
   - F12 press करें
   - Console tab में errors देखें

3. **Database verify करें**:
   ```bash
   cd backend
   node -e "const Database = require('better-sqlite3'); const db = new Database('./database/agridetect.db'); console.log('Videos:', db.prepare('SELECT COUNT(*) as count FROM educational_videos').get());"
   ```

---

## ✅ Success!

Agar sab kuch sahi gaya to:
- ✅ Video uploaded successfully!
- ✅ Student section में दिख रहा है
- ✅ Play button working है
- ✅ Thumbnail दिख रहा है
- ✅ Category में show हो रहा है

**Congratulations! 🎉**

अब students आपकी uploaded videos से सीख सकेंगे!

---

**Next**: Upload page browser में खोलें:
```
http://localhost:5173/admin/video-upload
```
