import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

async function updateExpertName() {
  try {
    console.log('📁 Loading database...');
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    console.log('🔍 Checking current expert name...');
    let stmt = db.prepare("SELECT name, email FROM users WHERE email = 'dr.ramesh@expert.com'");
    if (stmt.step()) {
      const current = stmt.getAsObject();
      console.log(`   Current name: ${current.name}`);
    }
    stmt.free();

    console.log('✏️  Updating expert name to "Dr. Dipesh Kumar"...');
    const updateStmt = db.prepare("UPDATE users SET name = ? WHERE email = ?");
    updateStmt.bind(['Dr. Dipesh Kumar', 'dr.ramesh@expert.com']);
    updateStmt.step();
    updateStmt.free();

    console.log('💾 Saving database...');
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    console.log('✅ Verifying update...');
    stmt = db.prepare("SELECT name, email FROM users WHERE email = 'dr.ramesh@expert.com'");
    if (stmt.step()) {
      const updated = stmt.getAsObject();
      console.log(`   Updated name: ${updated.name}`);
    }
    stmt.free();

    db.close();
    console.log('✅ Expert name updated successfully!');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

updateExpertName();
