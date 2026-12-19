/**
 * Setup Videos Folder System
 * Creates a simple folder structure where you can drop any video
 * and it will automatically be accessible
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VIDEOS_FOLDER = path.join(__dirname, 'public', 'vr-videos');

console.log('📁 Setting up Videos Folder System...\n');

// Create videos folder
if (!fs.existsSync(VIDEOS_FOLDER)) {
  fs.mkdirSync(VIDEOS_FOLDER, { recursive: true });
  console.log('✅ Created folder: backend/public/vr-videos/');
} else {
  console.log('✅ Folder already exists: backend/public/vr-videos/');
}

// Create README
const readme = `# VR Videos Folder

## How to Add Videos:

1. **Download your video** (MP4 format recommended)

2. **Copy video to this folder:**
   \`D:\\AgriDetect\\backend\\public\\vr-videos\\\`

3. **Give it a simple name:**
   - Good: \`tomato-growing.mp4\`
   - Good: \`rice-farming.mp4\`
   - Avoid spaces and special characters

4. **Add to database:**
   Edit: \`backend/add-vr-video.js\`

   Add this block:
   \`\`\`javascript
   {
     title: 'Your Video Title',
     description: 'Your description',
     filename: 'your-video.mp4',
     duration: 600,
     difficulty: 'Beginner'
   }
   \`\`\`

5. **Run the script:**
   \`\`\`
   node backend/add-vr-video.js
   \`\`\`

6. **Restart backend:**
   \`\`\`
   cd backend
   npm start
   \`\`\`

## Current Videos:

Check this folder for all available videos.

## URL Format:

Videos in this folder will be accessible at:
\`http://localhost:5000/vr-videos/filename.mp4\`

## Supported Formats:

- MP4 (recommended)
- WebM
- OGG

## File Size:

Keep videos under 500MB for smooth streaming.
`;

fs.writeFileSync(path.join(VIDEOS_FOLDER, 'README.md'), readme);
console.log('✅ Created README.md with instructions\n');

console.log('📋 Folder Location:');
console.log(`   ${VIDEOS_FOLDER}\n`);

console.log('🎬 Next Steps:');
console.log('   1. Copy your tomato video to: backend/public/vr-videos/');
console.log('   2. Rename it to: tomato-timelapse.mp4');
console.log('   3. Run: node backend/copy-tomato-video.js');
console.log('   4. Run: node backend/add-vr-video.js');
console.log('   5. Restart backend server\n');
