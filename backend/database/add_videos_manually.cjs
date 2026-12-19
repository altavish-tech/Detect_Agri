/**
 * Manually Add Videos to Database
 * Run: node add_videos_manually.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'agridetect.db'));

console.log('🎥 Adding videos manually to database...\n');

// Step 1: Check available categories
console.log('📋 Available Categories:');
const categories = db.prepare('SELECT * FROM video_categories').all();
categories.forEach(cat => {
  console.log(`  ID: ${cat.id} - ${cat.category_name} (${cat.category_slug})`);
});
console.log('');

// Step 2: Add sample videos with LOCAL file paths
// Replace these paths with YOUR actual video file paths
const videos = [
  {
    title: 'टमाटर में अगेती झुलसा रोग का विकास',
    description: 'इस वीडियो में देखें कैसे टमाटर में अगेती झुलसा रोग विकसित होता है। रोग के शुरुआती लक्षण, प्रगति के चरण, और गंभीर संक्रमण की पहचान सीखें।',
    short_description: 'टमाटर में Early Blight रोग का विकास - शुरुआत से गंभीर संक्रमण तक',
    category_id: 1, // Crop Diseases
    crop_name: 'Tomato',
    disease_pest_name: 'Early Blight',
    video_type: 'Disease Development',
    
    // IMPORTANT: Replace with your actual video file path
    video_url: '/videos/tomato-early-blight-development.mp4',
    thumbnail_url: '/images/thumbnails/tomato-early-blight.jpg',
    
    storage_provider: 'local',
    storage_path: 'public/videos/tomato-early-blight-development.mp4',
    duration: 720, // 12 minutes in seconds
    file_size: 45000000, // 45MB in bytes
    difficulty_level: 'Beginner',
    language: 'hi',
    learning_objectives: JSON.stringify([
      'स्वस्थ टमाटर पौधे की पहचान करें',
      'रोग के शुरुआती लक्षण देखें',
      'रोग प्रगति के विभिन्न चरणों को समझें',
      'गंभीर संक्रमण की पहचान करें'
    ]),
    tags: JSON.stringify(['Tomato', 'Disease', 'Early Blight', 'Fungal', 'Symptoms', 'Development']),
    uploaded_by: 1, // Admin user ID
    is_published: 1
  },
  {
    title: 'धान की खेती - सम्पूर्ण मार्गदर्शन',
    description: 'धान की खेती का सम्पूर्ण मार्गदर्शन। कीट और रोग प्रबंधन, सिंचाई, और उर्वरक प्रबंधन सीखें।',
    short_description: 'धान की खेती की complete guide',
    category_id: 2, // Pest Management
    crop_name: 'Rice',
    disease_pest_name: 'Stem Borer',
    video_type: 'Pest Attack',
    
    // YouTube video for instant testing
    video_url: 'https://www.youtube.com/embed/j3G9yF9v8iU',
    thumbnail_url: 'https://img.youtube.com/vi/j3G9yF9v8iU/maxresdefault.jpg',
    
    storage_provider: 'youtube',
    storage_path: 'youtube',
    duration: 480, // 8 minutes
    file_size: 0,
    difficulty_level: 'Intermediate',
    language: 'hi',
    learning_objectives: JSON.stringify([
      'धान की बुवाई की विधि',
      'कीट प्रबंधन तकनीक',
      'रोग नियंत्रण के उपाय',
      'उचित सिंचाई प्रबंधन'
    ]),
    tags: JSON.stringify(['Rice', 'Pest', 'Stem Borer', 'Farming', 'Guide']),
    uploaded_by: 1,
    is_published: 1
  },
  {
    title: 'Wheat Disease Identification Guide',
    description: 'Complete guide to identifying wheat diseases in the field. Learn symptoms, signs, and management strategies.',
    short_description: 'Wheat disease symptoms and identification',
    category_id: 1, // Crop Diseases
    crop_name: 'Wheat',
    disease_pest_name: 'Rust',
    video_type: 'Symptoms',
    
    // YouTube video for instant testing
    video_url: 'https://www.youtube.com/embed/1fK5HWwD5DQ',
    thumbnail_url: 'https://img.youtube.com/vi/1fK5HWwD5DQ/maxresdefault.jpg',
    
    storage_provider: 'youtube',
    storage_path: 'youtube',
    duration: 420, // 7 minutes
    file_size: 0,
    difficulty_level: 'Beginner',
    language: 'en',
    learning_objectives: JSON.stringify([
      'Identify rust disease symptoms',
      'Distinguish between different rust types',
      'Assess disease severity',
      'Plan control strategies'
    ]),
    tags: JSON.stringify(['Wheat', 'Rust', 'Symptoms', 'Identification', 'Disease']),
    uploaded_by: 1,
    is_published: 1
  }
];

// Step 3: Insert videos into database
console.log('📥 Inserting videos...\n');

const insertVideo = db.prepare(`
  INSERT INTO educational_videos (
    title, description, short_description, category_id, crop_name, disease_pest_name,
    video_type, video_url, thumbnail_url, storage_provider, storage_path,
    duration, file_size, difficulty_level, language,
    learning_objectives, tags, uploaded_by, is_published, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
`);

videos.forEach((video, index) => {
  try {
    const result = insertVideo.run(
      video.title,
      video.description,
      video.short_description,
      video.category_id,
      video.crop_name,
      video.disease_pest_name,
      video.video_type,
      video.video_url,
      video.thumbnail_url,
      video.storage_provider,
      video.storage_path,
      video.duration,
      video.file_size,
      video.difficulty_level,
      video.language,
      video.learning_objectives,
      video.tags,
      video.uploaded_by,
      video.is_published
    );
    console.log(`✅ Video ${index + 1} added: ${video.title} (ID: ${result.lastInsertRowid})`);
  } catch (error) {
    console.error(`❌ Error adding video ${index + 1}:`, error.message);
  }
});

console.log('\n📊 Total videos in database:');
const count = db.prepare('SELECT COUNT(*) as count FROM educational_videos').get();
console.log(`  ${count.count} videos\n`);

console.log('✅ Done!\n');

db.close();
