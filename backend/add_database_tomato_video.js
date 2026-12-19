/**
 * Add Tomato Video from Database Folder
 * This adds the video that's already in the database folder
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

console.log('🍅 Adding Tomato Video from Database Folder...\n');

async function addVideo() {
  try {
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    // Original filename
    const videoFileName = 'vidssave.com Growing TOMATOES 🍅 From Seed - 160 Days Time Lapse 480P.mp4';

    // URL encode the filename for the URL
    const encodedFileName = encodeURIComponent(videoFileName);
    const videoUrl = `/database-videos/${encodedFileName}`;

    console.log('📋 Current VR Experiences:');
    const current = db.exec('SELECT id, title FROM vr_experiences');
    if (current && current.length > 0) {
      current[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
      });
    }
    console.log('');

    // Check if already exists
    const checkExisting = db.exec(`SELECT id FROM vr_experiences WHERE title LIKE '%Growing Tomatoes%'`);
    if (checkExisting && checkExisting.length > 0 && checkExisting[0].values.length > 0) {
      console.log('⚠️  Tomato video already exists! Updating instead...');

      db.run(`
        UPDATE vr_experiences
        SET video_url = ?,
            thumbnail_url = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE title LIKE '%Growing Tomatoes%'
      `, [videoUrl, 'https://placehold.co/800x450/22c55e/ffffff?text=🍅+Growing+Tomatoes+Time+Lapse&font=raleway']);

      console.log('✅ Video URL updated!\n');
    } else {
      // Add new video
      db.run(`
        INSERT INTO vr_experiences (
          title, description, experience_type,
          video_url, video_duration, thumbnail_url,
          learning_objectives, difficulty_level, is_published
        ) VALUES (
          'Growing Tomatoes: 160 Days Time Lapse',
          'Complete time lapse of tomato cultivation from seed to harvest over 160 days. Watch the entire growing process including germination, transplanting, flowering, and fruit development.',
          'Field Visit',
          ?,
          600,
          'https://placehold.co/800x450/22c55e/ffffff?text=🍅+Growing+Tomatoes+Time+Lapse&font=raleway',
          '["Watch seed germination","Learn transplanting timing","Observe flowering patterns","Understand fruit development","See complete growth cycle"]',
          'Beginner',
          1
        )
      `, [videoUrl]);

      console.log('✅ New video entry added!\n');
    }

    // Save
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    // Verify
    console.log('📋 Updated VR Experiences:');
    const updated = db.exec('SELECT id, title, video_url FROM vr_experiences ORDER BY id');
    if (updated && updated.length > 0) {
      updated[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
        if (row[1].includes('Tomato')) {
          console.log(`      🎬 Video: ${row[2]}`);
        }
      });
    }

    console.log('\n📂 Video File Location:');
    console.log(`   backend/database/${videoFileName}`);

    console.log('\n🌐 Access URLs:');
    console.log(`   Direct: http://localhost:5000/database-videos/${encodedFileName}`);
    console.log(`   In App: Through VR Learning modal`);

    db.close();
    console.log('\n🎉 Done! Restart backend server to see changes.\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
  }
}

addVideo();
