/**
 * Add VR Videos - Simple Script
 *
 * HOW TO USE:
 * 1. Copy your video to: backend/public/vr-videos/your-video.mp4
 * 2. Add video details in the 'videosToAdd' array below
 * 3. Run: node backend/add-vr-video.js
 * 4. Restart backend server
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');
const VIDEOS_FOLDER = path.join(__dirname, 'public', 'vr-videos');

console.log('🎬 Adding VR Videos to Database...\n');

// ============================================================
// ADD YOUR VIDEOS HERE:
// ============================================================
const videosToAdd = [
  {
    title: 'Growing Tomatoes: 160 Days Time Lapse',
    description: 'Complete time lapse of tomato cultivation from seed to harvest over 160 days. Watch germination, transplanting, flowering, and fruit development.',
    filename: 'tomato-timelapse.mp4',
    duration: 600,
    difficulty: 'Beginner',
    experienceType: 'Field Visit'
  },
  {
    title: 'Disease Forecasting: Predict Plant Diseases',
    description: 'Learn advanced techniques to predict plant diseases before they spread. Understand weather patterns, humidity effects, and early warning signs for disease prevention.',
    filename: 'disease-forecasting.mp4',
    duration: 480,
    difficulty: 'Advanced',
    experienceType: 'Disease Detection'
  },
  {
    title: 'Ontario Greenhouse VR 360 Experience',
    description: '360-degree virtual reality tour of a commercial greenhouse in Ontario. Experience modern greenhouse operations, climate control systems, and vegetable cultivation techniques.',
    filename: 'greenhouse-vr-360.mp4',
    duration: 720,
    difficulty: 'Intermediate',
    experienceType: 'Field Visit'
  },
  {
    title: 'Rust: Fungi That Attack Plants',
    description: 'Detailed examination of rust diseases in plants. Learn to identify rust fungi, understand their life cycle, recognize symptoms, and implement effective control measures.',
    filename: 'rust-fungi.mp4',
    duration: 540,
    difficulty: 'Intermediate',
    experienceType: 'Disease Detection'
  },
  {
    title: 'Virtual Reality Vegetable Garden Tour',
    description: 'Immersive VR180 tour of a thriving vegetable garden. Explore different vegetable varieties, proper spacing, companion planting, and organic gardening practices.',
    filename: 'vr-garden-tour.mp4',
    duration: 600,
    difficulty: 'Beginner',
    experienceType: 'Field Visit'
  },
  {
    title: 'VR Fly With A Bee: Pollination Experience',
    description: 'Unique 360° VR experience flying with a bee through flowers and visiting the hive. Understand pollination importance, bee behavior, and their role in agriculture.',
    filename: 'vr-bee-pollination.mp4',
    duration: 420,
    difficulty: 'Beginner',
    experienceType: 'Field Visit'
  }
];

async function addVideos() {
  try {
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    console.log('📊 Current VR Experiences:');
    const current = db.exec('SELECT id, title FROM vr_experiences');
    if (current && current.length > 0) {
      current[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
      });
    }
    console.log('');

    let addedCount = 0;
    let skippedCount = 0;

    for (const video of videosToAdd) {
      // Check if file exists
      const videoPath = path.join(VIDEOS_FOLDER, video.filename);
      if (!fs.existsSync(videoPath)) {
        console.log(`⚠️  Skipped: ${video.title}`);
        console.log(`   File not found: ${video.filename}`);
        console.log(`   Expected at: ${VIDEOS_FOLDER}\n`);
        skippedCount++;
        continue;
      }

      // Check if already exists
      const checkExisting = db.exec(
        `SELECT id FROM vr_experiences WHERE title = ?`,
        [video.title]
      );

      if (checkExisting && checkExisting.length > 0 && checkExisting[0].values.length > 0) {
        console.log(`ℹ️  Already exists: ${video.title}`);
        console.log(`   Updating video URL...\n`);

        db.run(`
          UPDATE vr_experiences
          SET video_url = ?,
              description = ?,
              difficulty_level = ?,
              experience_type = ?,
              updated_at = CURRENT_TIMESTAMP
          WHERE title = ?
        `, [
          `/vr-videos/${video.filename}`,
          video.description,
          video.difficulty,
          video.experienceType,
          video.title
        ]);

        skippedCount++;
        continue;
      }

      // Add new video
      const videoUrl = `/vr-videos/${video.filename}`;
      const thumbnailUrl = `https://placehold.co/800x450/22c55e/ffffff?text=${encodeURIComponent(video.title.substring(0, 30))}&font=raleway`;

      db.run(`
        INSERT INTO vr_experiences (
          title, description, experience_type,
          video_url, video_duration, thumbnail_url,
          learning_objectives, difficulty_level, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        video.title,
        video.description,
        video.experienceType,
        videoUrl,
        video.duration,
        thumbnailUrl,
        '["Watch complete process","Learn best practices","Understand growth stages"]',
        video.difficulty,
        1
      ]);

      console.log(`✅ Added: ${video.title}`);
      console.log(`   File: ${video.filename}`);
      console.log(`   URL: ${videoUrl}\n`);
      addedCount++;
    }

    // Save database
    if (addedCount > 0) {
      const data = db.export();
      fs.writeFileSync(DB_PATH, data);
      console.log(`💾 Database saved!\n`);
    }

    // Show final list
    console.log('📋 All VR Experiences:');
    const final = db.exec('SELECT id, title, video_url FROM vr_experiences ORDER BY id');
    if (final && final.length > 0) {
      final[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
        if (row[2].includes('/vr-videos/')) {
          console.log(`      🎬 ${row[2]}`);
        }
      });
    }

    db.close();

    console.log('\n📊 Summary:');
    console.log(`   ✅ Added: ${addedCount}`);
    console.log(`   ⏭️  Skipped: ${skippedCount}`);
    console.log(`   📁 Total: ${addedCount + skippedCount}`);

    if (addedCount > 0) {
      console.log('\n🎉 Done! Restart backend server to see changes:');
      console.log('   cd backend && npm start\n');
    } else {
      console.log('\n💡 No new videos added. All videos already exist.\n');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
  }
}

addVideos();
