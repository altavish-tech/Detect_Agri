import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database', 'agridetect.db');

async function updateOfficerName() {
  try {
    console.log('📝 Updating District Officer name...');

    const SQL = await initSqlJs();
    const dbBuffer = fs.readFileSync(dbPath);
    const db = new SQL.Database(dbBuffer);

    // Check current officer details
    console.log('\n📋 Current District Officer details:');
    const currentOfficer = db.exec(`
      SELECT u.id, u.email, u.name, u.role
      FROM users u
      WHERE u.email = 'admin@dao.bihar.gov.in'
    `);

    if (currentOfficer[0] && currentOfficer[0].values.length > 0) {
      const officer = currentOfficer[0].values[0];
      console.log(`   Email: ${officer[1]}`);
      console.log(`   Current Name: ${officer[2]}`);
      console.log(`   Role: ${officer[3]}`);
    }

    // Update officer name
    console.log('\n🔄 Updating name to "Vikash Kumar (DAO Officer)"...');
    db.run(`
      UPDATE users
      SET name = 'Vikash Kumar (DAO Officer)'
      WHERE email = 'admin@dao.bihar.gov.in'
    `);

    // Verify update
    console.log('\n✅ Verifying update:');
    const updatedOfficer = db.exec(`
      SELECT u.id, u.email, u.name, u.role
      FROM users u
      WHERE u.email = 'admin@dao.bihar.gov.in'
    `);

    if (updatedOfficer[0] && updatedOfficer[0].values.length > 0) {
      const officer = updatedOfficer[0].values[0];
      console.log(`   Email: ${officer[1]}`);
      console.log(`   New Name: ${officer[2]}`);
      console.log(`   Role: ${officer[3]}`);
    }

    // Save database
    console.log('\n💾 Saving database...');
    const data = db.export();
    fs.writeFileSync(dbPath, data);

    console.log('✅ Database saved successfully!');
    console.log(`📊 Database path: ${dbPath}`);

    db.close();

    console.log('\n🎉 District Officer name updated successfully!');
    console.log('   Old name: Ramesh Kumar (DAO Officer)');
    console.log('   New name: Vikash Kumar (DAO Officer)');
    console.log('\n⚠️  Please restart the backend for changes to take effect:');
    console.log('   pm2 restart agridetect-backend');

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

updateOfficerName();
