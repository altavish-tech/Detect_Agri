import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

async function checkOfficerRole() {
  try {
    console.log('📁 Loading database...');
    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    console.log('\n🔍 Checking District Officer account...\n');
    const stmt = db.prepare("SELECT id, name, email, role, account_status FROM users WHERE email = 'admin@dao.bihar.gov.in'");

    if (stmt.step()) {
      const user = stmt.getAsObject();
      console.log('User Details:');
      console.log('  ID:', user.id);
      console.log('  Name:', user.name);
      console.log('  Email:', user.email);
      console.log('  Role:', user.role, user.role === 'officer' ? '✅ CORRECT' : '❌ WRONG - should be "officer"');
      console.log('  Status:', user.account_status);

      if (user.role !== 'officer') {
        console.log('\n🔧 Fixing role to "officer"...');
        const updateStmt = db.prepare("UPDATE users SET role = 'officer' WHERE email = 'admin@dao.bihar.gov.in'");
        updateStmt.step();
        updateStmt.free();

        console.log('💾 Saving database...');
        const data = db.export();
        fs.writeFileSync(DB_PATH, data);

        console.log('✅ Role fixed to "officer"!');
      } else {
        console.log('\n✅ Role is already correct!');
      }
    } else {
      console.log('❌ User not found!');
    }

    stmt.free();
    db.close();
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkOfficerRole();
