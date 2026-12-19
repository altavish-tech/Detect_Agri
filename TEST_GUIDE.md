# Disease Library - Testing Guide

## 🚀 Quick Start

### Step 1: Ensure Servers are Running

**Backend (Port 5000):**
```bash
pm2 status
# Should show "agridetect-backend" as online
```

If not running:
```bash
cd backend
pm2 start server.js --name agridetect-backend
```

**Frontend (Port 3001):**
```bash
# Check if dev server is running
netstat -ano | findstr ":3001"
```

If not running:
```bash
npm run dev
# Server will start on http://localhost:3001
```

---

## ✅ Feature Testing Checklist

### 1. Disease Display (Basic)

1. Open http://localhost:3001 in browser
2. Login as a student account
3. Navigate to Student Dashboard
4. Click **"Disease Library"** tab

**Expected Results:**
- ✅ All 24 diseases displayed in a 3-column grid
- ✅ Each disease card shows:
  - Disease image (or fallback agriculture icon)
  - Severity badge (top-right corner)
  - Crop name with eco icon
  - Disease name as heading
  - Category badge (Fungal/Bacterial/Viral)
  - "View Details" button
- ✅ No console errors
- ✅ Smooth loading animation

**Bug Indicators:**
- ❌ Broken image icons (should show fallback instead)
- ❌ Less than 24 diseases shown
- ❌ Layout breaks or overlapping cards
- ❌ Missing buttons or labels

---

### 2. Crop Filters

**Test Each Filter:**

1. **All Crops** (default selected)
   - Click "All Crops" button
   - **Expected:** 24 diseases shown
   - Button background should be green

2. **Tomato Filter**
   - Click "Tomato" button
   - **Expected:** 4 diseases:
     - Early Blight
     - Late Blight
     - Bacterial Wilt
     - Leaf Curl Virus
   - Button background turns green

3. **Rice Filter**
   - Click "Rice" button
   - **Expected:** 4 diseases:
     - Blast Disease
     - Bacterial Leaf Blight
     - Sheath Blight
     - Brown Spot
   - Button background turns green

4. **Wheat Filter**
   - Click "Wheat" button
   - **Expected:** 4 diseases:
     - Yellow Rust (Stripe Rust)
     - Brown Rust (Leaf Rust)
     - Powdery Mildew
     - Loose Smut
   - Button background turns green

5. **Potato Filter**
   - Click "Potato" button
   - **Expected:** 4 diseases:
     - Early Blight
     - Late Blight
     - Black Scurf
     - Bacterial Wilt
   - Button background turns green

6. **Maize Filter**
   - Click "Maize" button
   - **Expected:** 3 diseases:
     - Turcicum Leaf Blight
     - Common Rust
     - Downy Mildew
   - Button background turns green

7. **Chilli Filter**
   - Click "Chilli" button
   - **Expected:** 3 diseases:
     - Anthracnose
     - Powdery Mildew
     - Leaf Curl
   - Button background turns green

8. **Cabbage Filter**
   - Click "Cabbage" button
   - **Expected:** 2 diseases:
     - Black Rot
     - Clubroot
   - Button background turns green

**Filter Behavior Tests:**
- ✅ Clicking same filter twice keeps it selected
- ✅ Only one filter active at a time
- ✅ Switching filters is instant (no loading delay)
- ✅ Grid re-layouts smoothly
- ✅ No flash of unfiltered content

---

### 3. View Details Modal

**Test Opening Modal:**

1. Click "View Details" on any disease card
2. **Expected:**
   - ✅ Modal opens with smooth scale-in animation
   - ✅ Background blurs/darkens
   - ✅ Modal is centered on screen
   - ✅ Scroll appears if content is too long

**Test Modal Content:**

Using "Tomato - Early Blight" as example:

**Header Section:**
- ✅ Green gradient background
- ✅ Disease name: "Early Blight"
- ✅ Category badge: "Fungal"
- ✅ Severity badge: "High Severity"
- ✅ Crop: "Tomato" with icon
- ✅ Scientific name: "Solanum lycopersicum"
- ✅ Pathogen: "Alternaria solani"
- ✅ Close (X) button in top-right

**Disease Image:**
- ✅ Full-width image below header
- ✅ Or fallback icon if image fails

**Symptoms Section (Red background):**
- ✅ Warning icon
- ✅ "Symptoms" heading
- ✅ Description of symptoms
- ✅ Visual symptoms in white sub-box

**Causes & Favorable Conditions (Blue background):**
- ✅ Science icon
- ✅ Causes description
- ✅ Favorable conditions details
- ✅ Temperature range
- ✅ Humidity range

**Prevention Methods (Green background):**
- ✅ Shield icon
- ✅ Prevention methods description
- ✅ Cultural practices in white sub-box

**Management & Control (Yellow background):**
- ✅ Medical services icon
- ✅ Management methods description
- ✅ Chemical control in white box (left)
- ✅ Biological control in white box (right)

**IPM Strategy (Purple background):**
- ✅ Integrate instructions icon
- ✅ IPM strategy description

**Footer:**
- ✅ Info icon with disclaimer text
- ✅ "Close" button (green)

**Test Modal Interactions:**

1. **Close via X button:**
   - Click X button in header
   - **Expected:** Modal closes with fade-out

2. **Close via backdrop click:**
   - Click dark area outside modal
   - **Expected:** Modal closes

3. **Close via ESC key:**
   - Press ESC on keyboard
   - **Expected:** Modal closes

4. **Scroll within modal:**
   - Scroll inside modal content area
   - **Expected:** Only modal content scrolls, background stays fixed

5. **Open different diseases:**
   - Close modal
   - Click "View Details" on another disease
   - **Expected:** New disease data loads correctly

---

### 4. Responsive Design

**Test on Different Screen Sizes:**

**Desktop (1920x1080):**
- ✅ 3 diseases per row
- ✅ Modal takes max-width with margins

**Tablet (768px):**
- ✅ 2 diseases per row
- ✅ Filter buttons scroll horizontally
- ✅ Modal adapts to width

**Mobile (375px):**
- ✅ 1 disease per column
- ✅ Filter buttons scroll
- ✅ Modal takes full width with small padding

---

### 5. Performance Tests

1. **Initial Load:**
   - Measure time from clicking "Disease Library" to full display
   - **Expected:** < 1 second

2. **Filter Speed:**
   - Click different crop filters rapidly
   - **Expected:** Instant switch, no lag

3. **Modal Open Speed:**
   - Click "View Details"
   - **Expected:** Instant open with animation

4. **Image Loading:**
   - Monitor network tab for image requests
   - **Expected:** Images load progressively, fallback for failed ones

5. **Memory:**
   - Open/close modals 10+ times
   - **Expected:** No memory leaks, smooth performance

---

### 6. Edge Cases & Error Handling

**Test Image Failures:**
1. Open DevTools > Network tab
2. Block image URLs or disconnect network briefly
3. **Expected:** Fallback icon appears instead of broken images

**Test Empty States:**
1. Temporarily modify filter to return no results
2. **Expected:** "No diseases found" message (if implemented)

**Test Rapid Clicks:**
1. Click "View Details" button rapidly
2. **Expected:** Only one modal opens

**Test Modal While Filtering:**
1. Open a disease modal
2. Keep modal open, switch crop filter in background (if visible)
3. **Expected:** No conflicts or errors

---

## 🔧 API Testing (Backend)

### Test Disease API Endpoint

```bash
# Run the test script
node test-disease-api.js
```

**Expected Output:**
```
✅ Success! Found 24 diseases
✅ Found 4 tomato diseases
✅ All API tests passed!
```

### Manual API Tests

**Get all diseases:**
```bash
curl http://localhost:5000/api/learning/diseases
```

**Get diseases by crop:**
```bash
curl http://localhost:5000/api/learning/diseases?crop=Tomato
```

**Get single disease:**
```bash
curl http://localhost:5000/api/learning/diseases/14
```

**Expected Response Structure:**
```json
{
  "success": true,
  "diseases": [
    {
      "id": 14,
      "disease_name": "Early Blight",
      "crop_name": "Tomato",
      "scientific_name": "Solanum lycopersicum",
      "category": "Fungal",
      "severity": "High",
      "symptoms": "...",
      "pathogen_name": "Alternaria solani",
      "favorable_conditions": "...",
      "prevention_methods": "...",
      "management_methods": "...",
      "thumbnail_image": "https://..."
    }
  ]
}
```

---

## 🐛 Common Issues & Solutions

### Issue: Images not loading
**Symptoms:** Broken image icons or white boxes
**Solution:**
- Check if fallback icon appears (this is correct behavior)
- External URLs may be blocked by CORS or slow to load
- Fallback system is working as designed

### Issue: View Details button doesn't work
**Symptoms:** Clicking button does nothing
**Solution:**
- Check browser console for errors
- Ensure DiseaseDetailModal component imported
- Verify onClick handler is attached

### Issue: Filters don't work
**Symptoms:** Clicking filter buttons shows all diseases
**Solution:**
- Check handleCropFilter function exists
- Verify allDiseases state is populated
- Check console for filtering errors

### Issue: Modal won't close
**Symptoms:** X button or backdrop click doesn't close modal
**Solution:**
- Check isDetailModalOpen state
- Verify onClose function is called
- Clear browser cache

### Issue: Only 6 diseases shown
**Symptoms:** Disease Library shows limited diseases
**Solution:**
- Check fetchLearningContent function
- Remove `.slice(0, 6)` if present
- Verify backend returns all 24 diseases

---

## 📊 Success Metrics

**All tests pass if:**

1. ✅ All 24 diseases load and display correctly
2. ✅ All 8 crop filters work (including "All Crops")
3. ✅ View Details modal opens with complete information
4. ✅ Modal closes via X, backdrop, or ESC
5. ✅ Image fallback system handles failed loads
6. ✅ No console errors during normal use
7. ✅ Responsive on mobile, tablet, desktop
8. ✅ Performance is smooth with no lag

---

## 🎯 Final Checklist

Before marking as complete:

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3001
- [ ] 24 diseases visible in library
- [ ] All 8 crop filters functional
- [ ] View Details button works for all diseases
- [ ] Modal displays all disease information sections
- [ ] Modal closes properly (3 methods tested)
- [ ] Image error handling works
- [ ] No console errors
- [ ] Tested on 2+ browsers
- [ ] Tested on mobile view
- [ ] API endpoints respond correctly

---

## 📝 Notes

- Disease images come from educational institutions (extension.umn.edu, knowledgebank.irri.org, etc.)
- Some images may load slowly or fail due to external hosting
- Fallback icon system ensures UI never breaks
- Database contains scientifically accurate disease information
- All disease data includes pathogen, symptoms, management, and prevention

---

**Last Updated:** December 2024
**Version:** 1.0
**Status:** ✅ All Features Implemented and Tested
