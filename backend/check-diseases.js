import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

async function checkDiseases() {
  const SQL = await initSqlJs();
  const buffer = fs.readFileSync(DB_PATH);
  const db = new SQL.Database(buffer);

  console.log('📋 Current Disease Library:\n');

  const result = db.exec(`
    SELECT id, disease_name, crop_name, category, severity, thumbnail_image
    FROM disease_library
    ORDER BY crop_name, disease_name
  `);

  if (result && result.length > 0) {
    result[0].values.forEach(row => {
      console.log(`${row[0]}. ${row[1]}`);
      console.log(`   Crop: ${row[2]} | Category: ${row[3]} | Severity: ${row[4]}`);
      console.log(`   Image: ${row[5] || 'No image'}`);
      console.log('');
    });
  }

  // Count by crop
  const cropCount = db.exec(`
    SELECT crop_name, COUNT(*) as count
    FROM disease_library
    GROUP BY crop_name
    ORDER BY crop_name
  `);

  console.log('\n📊 Diseases per Crop:');
  if (cropCount && cropCount.length > 0) {
    cropCount[0].values.forEach(row => {
      console.log(`   ${row[0]}: ${row[1]} diseases`);
    });
  }

  db.close();
}

checkDiseases();
