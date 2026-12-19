/**
 * Update Tomato Video Thumbnail
 * Updates the thumbnail to use a placeholder image URL
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

console.log('🖼️  Updating Tomato Video Thumbnail...\n');

async function updateThumbnail() {
  try {
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    // Use a placeholder service or a simple color gradient
    const thumbnailUrl = 'https://placehold.co/800x450/4ade80/ffffff?text=🍅+Growing+Tomatoes+Time+Lapse&font=raleway';

    db.run(`
      UPDATE vr_experiences
      SET thumbnail_url = ?
      WHERE id = (SELECT MAX(id) FROM vr_experiences)
    `, [thumbnailUrl]);

    // Save
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    console.log('✅ Thumbnail updated successfully!');
    console.log(`   New thumbnail: ${thumbnailUrl}\n`);

    db.close();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

updateThumbnail();
