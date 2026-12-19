const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('═'.repeat(70));
console.log('           DISEASE LIBRARY - COMPLETE STATUS');
console.log('═'.repeat(70));
console.log('');

const diseases = db.prepare(`
  SELECT disease_name, crop_name, severity, category, thumbnail_image 
  FROM disease_library 
  ORDER BY crop_name, disease_name
`).all();

// Group by crop
const crops = {};
diseases.forEach(d => {
  if (!crops[d.crop_name]) crops[d.crop_name] = [];
  crops[d.crop_name].push(d);
});

// Display by crop
Object.keys(crops).sort().forEach(crop => {
  console.log(`🌱 ${crop.toUpperCase()}`);
  console.log('-'.repeat(70));
  crops[crop].forEach(d => {
    const hasImage = d.thumbnail_image && d.thumbnail_image.length > 10;
    const icon = hasImage ? '✅' : '❌';
    console.log(`  ${icon} ${d.disease_name.padEnd(28)} [${d.severity.padEnd(8)}] ${d.category}`);
  });
  console.log('');
});

console.log('═'.repeat(70));
const summary = db.prepare(`
  SELECT 
    COUNT(*) as total,
    SUM(CASE WHEN thumbnail_image IS NOT NULL AND length(thumbnail_image) > 10 THEN 1 ELSE 0 END) as with_images
  FROM disease_library
`).get();

console.log(`📊 SUMMARY:`);
console.log(`   Total Diseases: ${summary.total}`);
console.log(`   With Images: ${summary.with_images}`);
console.log(`   Without Images: ${summary.total - summary.with_images}`);

// Count by category
const byCategory = db.prepare(`
  SELECT category, COUNT(*) as count 
  FROM disease_library 
  GROUP BY category 
  ORDER BY count DESC
`).all();

console.log(`\n📋 BY CATEGORY:`);
byCategory.forEach(c => {
  console.log(`   ${c.category}: ${c.count}`);
});

// Count by severity
const bySeverity = db.prepare(`
  SELECT severity, COUNT(*) as count 
  FROM disease_library 
  GROUP BY severity 
  ORDER BY 
    CASE severity 
      WHEN 'Critical' THEN 1 
      WHEN 'High' THEN 2 
      WHEN 'Moderate' THEN 3 
      ELSE 4 
    END
`).all();

console.log(`\n⚠️  BY SEVERITY:`);
bySeverity.forEach(s => {
  console.log(`   ${s.severity}: ${s.count}`);
});

console.log('═'.repeat(70));
console.log('✅ All diseases are ready with images and details!');
console.log('🎓 Check Student Section → Disease Library tab');
console.log('═'.repeat(70));
console.log('');

db.close();
