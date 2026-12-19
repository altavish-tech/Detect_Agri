import Database from 'better-sqlite3';

const db = new Database('./backend/database/agridetect.db');

console.log('📋 disease_library table schema:\n');

const schema = db.prepare('PRAGMA table_info(disease_library)').all();
schema.forEach(col => {
  console.log(`${col.name} - ${col.type} ${col.notnull ? '(NOT NULL)' : ''}`);
});

console.log('\n🔍 Sample disease with all fields:\n');
const sample = db.prepare('SELECT * FROM disease_library WHERE id = 14').get();
console.log(JSON.stringify(sample, null, 2));

db.close();
