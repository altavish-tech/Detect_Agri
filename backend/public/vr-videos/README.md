# VR Videos Folder

## How to Add Videos:

1. **Download your video** (MP4 format recommended)

2. **Copy video to this folder:**
   `D:\AgriDetect\backend\public\vr-videos\`

3. **Give it a simple name:**
   - Good: `tomato-growing.mp4`
   - Good: `rice-farming.mp4`
   - Avoid spaces and special characters

4. **Add to database:**
   Edit: `backend/add-vr-video.js`

   Add this block:
   ```javascript
   {
     title: 'Your Video Title',
     description: 'Your description',
     filename: 'your-video.mp4',
     duration: 600,
     difficulty: 'Beginner'
   }
   ```

5. **Run the script:**
   ```
   node backend/add-vr-video.js
   ```

6. **Restart backend:**
   ```
   cd backend
   npm start
   ```

## Current Videos:

Check this folder for all available videos.

## URL Format:

Videos in this folder will be accessible at:
`http://localhost:5000/vr-videos/filename.mp4`

## Supported Formats:

- MP4 (recommended)
- WebM
- OGG

## File Size:

Keep videos under 500MB for smooth streaming.
