/**
 * Add Local Tomato Growing Video to Database
 * This script adds the downloaded tomato video to the VR experiences table
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');
const VIDEO_FILE = 'vidssave.com Growing TOMATOES 🍅 From Seed - 160 Days Time Lapse 480P.mp4';
const VIDEO_PATH = path.join(__dirname, 'database', VIDEO_FILE);

console.log('🍅 Adding Local Tomato Video to VR Experiences...\n');

async function addLocalVideo() {
  try {
    // Initialize SQL.js
    const SQL = await initSqlJs();

    // Check if database exists
    if (!fs.existsSync(DB_PATH)) {
      console.error('❌ Database file not found at:', DB_PATH);
      return;
    }

    // Check if video file exists
    if (!fs.existsSync(VIDEO_PATH)) {
      console.error('❌ Video file not found at:', VIDEO_PATH);
      console.log('💡 Expected path:', VIDEO_PATH);
      return;
    }

    console.log('✅ Database found');
    console.log('✅ Video file found');
    console.log('📹 Video:', VIDEO_FILE);
    console.log('');

    // Load database
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    // Check if vr_experiences table exists
    const tableCheck = db.exec(`
      SELECT name FROM sqlite_master
      WHERE type='table' AND name='vr_experiences'
    `);

    if (!tableCheck || tableCheck.length === 0) {
      console.error('❌ Table vr_experiences does not exist');
      return;
    }

    // Get current count
    const countResult = db.exec('SELECT COUNT(*) as count FROM vr_experiences');
    const currentCount = countResult[0]?.values[0]?.[0] || 0;
    console.log(`📊 Current VR experiences: ${currentCount}`);

    // Add new video entry
    const videoUrl = `/api/videos/local/${encodeURIComponent(VIDEO_FILE)}`;
    const thumbnailUrl = '/images/tomato-growing-thumb.jpg'; // We'll create this

    const insertQuery = `
      INSERT INTO vr_experiences (
        title,
        description,
        experience_type,
        video_url,
        video_duration,
        thumbnail_url,
        learning_objectives,
        difficulty_level,
        is_published,
        view_count
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(insertQuery, [
      'Growing Tomatoes: 160 Days Time Lapse',
      'Complete journey of growing tomatoes from seed to harvest. Watch the entire 160-day process showing germination, transplanting, flowering, fruiting, and harvesting. Perfect for understanding tomato plant growth stages.',
      'Field Visit',
      videoUrl,
      160, // duration in seconds (approximate for time lapse)
      thumbnailUrl,
      JSON.stringify([
        'Understand tomato seed germination process',
        'Learn proper transplanting techniques',
        'Recognize growth stages from seedling to harvest',
        'Identify flowering and fruiting patterns',
        'Learn timing for harvest'
      ]),
      'Beginner',
      1, // is_published
      0  // view_count
    ]);

    // Save database
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    console.log('\n✅ Video entry added to database!');

    // Verify
    const verifyResult = db.exec('SELECT id, title, video_url FROM vr_experiences ORDER BY id DESC LIMIT 1');
    if (verifyResult && verifyResult.length > 0) {
      const lastVideo = verifyResult[0].values[0];
      console.log('\n📋 New VR Experience:');
      console.log(`   ID: ${lastVideo[0]}`);
      console.log(`   Title: ${lastVideo[1]}`);
      console.log(`   Video URL: ${lastVideo[2]}`);
    }

    // Get new count
    const newCountResult = db.exec('SELECT COUNT(*) as count FROM vr_experiences');
    const newCount = newCountResult[0]?.values[0]?.[0] || 0;
    console.log(`\n📊 Total VR experiences now: ${newCount}`);

    db.close();

    console.log('\n🎉 Done! Now we need to:');
    console.log('   1. Create video serving route in backend');
    console.log('   2. Move video to uploads folder');
    console.log('   3. Restart backend server\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

addLocalVideo();
