/**
 * Simple Video Add Script
 * Usage: node add_simple_videos.cjs
 */

const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('🎥 Adding Sample Videos to Database...\n');

// YouTube videos for instant testing (no file upload needed!)
const videos = [
 {
    title: 'टमाटर की फसल में रोग प्रबंधन - Complete Guide',
    description: 'टमाटर की फसल में विभिन्न रोगों का प्रबंधन और उपचार के तरीके सीखें। अगेती झुलसा, पछेती झुलसा और अन्य रोगों की पहचान और नियंत्रण।',
    short_description: 'टमाटर रोग प्रबंधन की संपूर्ण जानकारी',

    category_id: 1,
    crop_name: 'Tomato',
    disease_pest_name: 'Multiple Diseases',

    video_url: 'https://www.youtube.com/embed/5Dy4oSv9nL4',

    thumbnail_url: 'https://img.youtube.com/vi/5Dy4oSv9nL4/hqdefault.jpg',

    storage_provider: 'youtube',
    duration: 600,
    difficulty_level: 'Beginner',
    language: 'hi',
    is_published: 1
},
  {
    title: 'Rice Farming Complete Guide - Cultivation to Harvest',
    description: 'Complete guide to rice farming including land preparation, planting, pest management, disease control, and harvesting techniques.',
    short_description: 'Rice cultivation complete guide for farmers',
    category_id: 5, // Field Experiences
    crop_name: 'Rice',
    disease_pest_name: 'Stem Borer',
    video_url: 'https://www.youtube.com/embed/j3G9yF9v8iU',
    thumbnail_url: 'https://img.youtube.com/vi/j3G9yF9v8iU/maxresdefault.jpg',
    storage_provider: 'youtube',
    duration: 480,
    difficulty_level: 'Intermediate',
    language: 'en',
    is_published: 1
  },
  {
    title: 'Wheat Disease Identification and Management',
    description: 'Learn to identify and manage common wheat diseases including rust, blight, and other fungal infections. Field demonstration of symptoms and control methods.',
    short_description: 'Wheat disease identification guide',
    category_id: 1, // Crop Disease Experiences
    crop_name: 'Wheat',
    disease_pest_name: 'Rust',
    video_url: 'https://www.youtube.com/embed/1fK5HWwD5DQ',
    thumbnail_url: 'https://img.youtube.com/vi/1fK5HWwD5DQ/maxresdefault.jpg',
    storage_provider: 'youtube',
    duration: 420,
    difficulty_level: 'Beginner',
    language: 'en',
    is_published: 1
  },
  {
    title: 'आलू में पछेती झुलसा रोग - Late Blight Control',
    description: 'आलू की फसल में पछेती झुलसा रोग की पहचान और नियंत्रण। रोकथाम के उपाय, रासायनिक नियंत्रण, और फसल प्रबंधन तकनीक।',
    short_description: 'आलू में Late Blight का complete management',
    category_id: 4, // Disease Progression
    crop_name: 'Potato',
    disease_pest_name: 'Late Blight',
    video_url: 'https://www.youtube.com/embed/8nF5e0QRgXw',
    thumbnail_url: 'https://img.youtube.com/vi/8nF5e0QRgXw/maxresdefault.jpg',
    storage_provider: 'youtube',
    duration: 540,
    difficulty_level: 'Intermediate',
    language: 'hi',
    is_published: 1
  },
  {
    title: 'IPM in Agriculture - Integrated Pest Management',
    description: 'Complete guide to Integrated Pest Management (IPM) strategies in agriculture. Learn biological control, cultural practices, and chemical control methods.',
    short_description: 'IPM strategies for sustainable agriculture',
    category_id: 6, // IPM Demonstrations
    crop_name: 'Multiple Crops',
    disease_pest_name: 'Various Pests',
    video_url: 'https://www.youtube.com/embed/hzLdYX7fHdg',
    thumbnail_url: 'https://img.youtube.com/vi/hzLdYX7fHdg/maxresdefault.jpg',
    storage_provider: 'youtube',
    duration: 720,
    difficulty_level: 'Advanced',
    language: 'en',
    is_published: 1
  }
];

// Insert videos
const insert = db.prepare(`
  INSERT INTO educational_videos (
    title, description, short_description, category_id, crop_name, disease_pest_name,
    video_type, video_url, thumbnail_url, storage_provider, duration,
    difficulty_level, language, uploaded_by, is_published, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
`);

let successCount = 0;
let errorCount = 0;

videos.forEach((video, index) => {
  try {
    const result = insert.run(
      video.title,
      video.description,
      video.short_description,
      video.category_id,
      video.crop_name,
      video.disease_pest_name,
      'normal', // video_type: 'normal' or 'vr_360'
      video.video_url,
      video.thumbnail_url,
      video.storage_provider,
      video.duration,
      video.difficulty_level,
      video.language,
      video.is_published
    );
    console.log(`✅ Video ${index + 1}: ${video.title}`);
    console.log(`   ID: ${result.lastInsertRowid}, Category: ${video.category_id}, Crop: ${video.crop_name}\n`);
    successCount++;
  } catch (error) {
    console.log(`❌ Video ${index + 1} failed: ${error.message}\n`);
    errorCount++;
  }
});

// Show summary
const totalVideos = db.prepare('SELECT COUNT(*) as count FROM educational_videos').get();
console.log('═'.repeat(60));
console.log(`✅ Successfully added: ${successCount} videos`);
if (errorCount > 0) {
  console.log(`❌ Failed: ${errorCount} videos`);
}
console.log(`📊 Total videos in database: ${totalVideos.count}`);
console.log('═'.repeat(60));
console.log('\n🎉 Done! Check student section to see videos.\n');
console.log('Login: priya.sharma@student.com / Demo@123');
console.log('Go to: Learning Hub → Video Library tab\n');

db.close();
