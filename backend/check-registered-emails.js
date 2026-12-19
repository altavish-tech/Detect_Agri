import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database', 'agridetect.db');

async function checkEmails() {
  try {
    const SQL = await initSqlJs();
    const dbBuffer = fs.readFileSync(dbPath);
    const db = new SQL.Database(dbBuffer);

    console.log('\n=== ALL REGISTERED USERS ===\n');

    const users = db.exec(`
      SELECT email, name, role, account_status, created_at
      FROM users
      ORDER BY created_at DESC
    `);

    if (users[0] && users[0].values.length > 0) {
      console.log('Total Users:', users[0].values.length);
      console.log('\nList of registered emails:\n');
      users[0].values.forEach((user, index) => {
        console.log(`${index + 1}. ${user[0]}`);
        console.log(`   Name: ${user[1]}`);
        console.log(`   Role: ${user[2]}`);
        console.log(`   Status: ${user[3]}`);
        console.log(`   Created: ${user[4]}`);
        console.log('');
      });
    } else {
      console.log('No users found in database');
    }

    db.close();
  } catch (error) {
    console.error('Error:', error);
  }
}

checkEmails();
