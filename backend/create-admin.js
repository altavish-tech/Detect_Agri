import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';

const db = new Database('./database/agridetect.db');

// Check existing users
console.log('\n=== EXISTING USERS ===');
const users = db.prepare('SELECT id, email, name, role, account_status FROM users').all();
users.forEach(u => {
  console.log(`ID: ${u.id}, Email: ${u.email}, Role: ${u.role}, Status: ${u.account_status}`);
});

// Check if admin exists
const adminExists = db.prepare("SELECT * FROM users WHERE role = 'admin'").get();

if (!adminExists) {
  console.log('\n=== CREATING ADMIN USER ===');

  const passwordHash = bcrypt.hashSync('Admin@123', 10);

  const result = db.prepare(`
    INSERT INTO users (email, password_hash, role, name, phone, account_status, email_verified)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    'admin@agridetect.com',
    passwordHash,
    'admin',
    'System Administrator',
    '+91-9000000000',
    'active',
    1
  );

  console.log(`Admin user created with ID: ${result.lastInsertRowid}`);
  console.log('Email: admin@agridetect.com');
  console.log('Password: Admin@123');
} else {
  console.log('\n=== ADMIN USER ALREADY EXISTS ===');
  console.log(`Email: ${adminExists.email}`);
  console.log(`Name: ${adminExists.name}`);
}

console.log('\n=== DONE ===\n');
db.close();
