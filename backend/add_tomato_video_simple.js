/**
 * Add Local Tomato Video to VR Experiences
 * Simple script to add the downloaded video to database
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

console.log('🍅 Adding Tomato Growing Video...\n');

async function addVideo() {
  try {
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    // Check current videos
    console.log('📊 Current VR Experiences:');
    const current = db.exec('SELECT id, title FROM vr_experiences');
    if (current && current.length > 0) {
      current[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
      });
    }
    console.log('');

    // Add new video
    db.run(`
      INSERT INTO vr_experiences (
        title, description, experience_type,
        video_url, video_duration, thumbnail_url,
        learning_objectives, difficulty_level, is_published
      ) VALUES (
        'Growing Tomatoes: Complete Life Cycle',
        '160-day time lapse showing complete tomato growing process from seed to harvest. Watch germination, transplanting, flowering, fruiting and harvesting in an amazing visual journey.',
        'Field Visit',
        '/videos/tomato-growing-timelapse.mp4',
        9600,
        '/images/tomato-growing-thumb.jpg',
        '["Seed germination process","Transplanting techniques","Growth stages identification","Flowering and fruiting patterns","Harvest timing"]',
        'Beginner',
        1
      )
    `);

    // Save
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    // Verify
    console.log('✅ Video added successfully!\n');
    console.log('📋 Updated VR Experiences:');
    const updated = db.exec('SELECT id, title, video_url FROM vr_experiences ORDER BY id');
    if (updated && updated.length > 0) {
      updated[0].values.forEach(row => {
        console.log(`   ${row[0]}: ${row[1]}`);
        console.log(`      Video: ${row[2]}`);
      });
    }

    db.close();
    console.log('\n🎉 Done! Restart backend server to see changes.\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

addVideo();
