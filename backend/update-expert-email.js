import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

async function updateExpertEmail() {
  try {
    console.log('📁 Loading database...');
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    console.log('\n🔍 Current expert account:');
    let stmt = db.prepare("SELECT * FROM users WHERE email = 'dr.ramesh@expert.com'");
    if (stmt.step()) {
      const current = stmt.getAsObject();
      console.log('  Name:', current.name);
      console.log('  Email:', current.email);
      console.log('  Role:', current.role);
    }
    stmt.free();

    console.log('\n✏️  Updating email to dr.dipesh@expert.com...');
    const updateStmt = db.prepare("UPDATE users SET email = ? WHERE email = ?");
    updateStmt.bind(['dr.dipesh@expert.com', 'dr.ramesh@expert.com']);
    updateStmt.step();
    updateStmt.free();

    // Also update in experts table if exists
    console.log('✏️  Updating experts table...');
    const updateExpertsStmt = db.prepare("UPDATE experts SET user_id = (SELECT id FROM users WHERE email = 'dr.dipesh@expert.com') WHERE user_id = (SELECT id FROM users WHERE email = 'dr.ramesh@expert.com' OR email = 'dr.dipesh@expert.com')");
    try {
      updateExpertsStmt.step();
      updateExpertsStmt.free();
    } catch (e) {
      console.log('  (experts table update skipped - may not have records)');
    }

    console.log('💾 Saving database...');
    const data = db.export();
    fs.writeFileSync(DB_PATH, data);

    console.log('\n✅ Verification:');
    stmt = db.prepare("SELECT name, email, role FROM users WHERE email = 'dr.dipesh@expert.com'");
    if (stmt.step()) {
      const updated = stmt.getAsObject();
      console.log('  Name:', updated.name);
      console.log('  Email:', updated.email, '✅');
      console.log('  Role:', updated.role);
    }
    stmt.free();

    db.close();
    console.log('\n✅ Expert email updated successfully!');
    console.log('New credentials: dr.dipesh@expert.com / Demo@123');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

updateExpertEmail();
