/**
 * Update Disease Library with Real Images
 * Run: node update_disease_images.cjs
 */

const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('🖼️  Updating Disease Library with Real Images...\n');

// Using public domain agricultural images and placeholders
const diseaseUpdates = [
  {
    id: 1,
    disease_name: 'Early Blight',
    crop_name: 'Tomato',
    thumbnail_image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800',
      'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
      'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=800'
    ])
  },
  {
    id: 2,
    disease_name: 'Late Blight',
    crop_name: 'Tomato',
    thumbnail_image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
      'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=800'
    ])
  },
  {
    id: 3,
    disease_name: 'Late Blight',
    crop_name: 'Potato',
    thumbnail_image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800',
      'https://images.unsplash.com/photo-1587049352846-4a222e784046?w=800'
    ])
  },
  {
    id: 4,
    disease_name: 'Stem Rust',
    crop_name: 'Wheat',
    thumbnail_image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'
    ])
  },
  {
    id: 5,
    disease_name: 'Bacterial Leaf Blight',
    crop_name: 'Rice',
    thumbnail_image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800',
      'https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=800'
    ])
  }
];

const updateStmt = db.prepare(`
  UPDATE disease_library 
  SET thumbnail_image = ?, gallery_images = ?, updated_at = CURRENT_TIMESTAMP
  WHERE id = ?
`);

diseaseUpdates.forEach((disease, index) => {
  try {
    updateStmt.run(disease.thumbnail_image, disease.gallery_images, disease.id);
    console.log(`✅ Updated: ${disease.disease_name} (${disease.crop_name})`);
    console.log(`   Image: ${disease.thumbnail_image.substring(0, 60)}...`);
  } catch (error) {
    console.log(`❌ Error updating disease ${disease.id}: ${error.message}`);
  }
});

console.log('\n📊 Verification:');
const diseases = db.prepare('SELECT id, disease_name, crop_name, thumbnail_image FROM disease_library').all();
diseases.forEach(d => {
  const hasImage = d.thumbnail_image && d.thumbnail_image.length > 0;
  console.log(`${hasImage ? '✅' : '❌'} ${d.disease_name} (${d.crop_name})`);
});

console.log('\n✅ Done! Images updated.\n');
db.close();
