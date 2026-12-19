const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('Educational Videos Table Structure:\n');
const info = db.prepare('PRAGMA table_info(educational_videos)').all();
info.forEach(col => {
  console.log(`${col.name}: ${col.type}`);
});

db.close();
