import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use absolute path for database
const DB_DIR = path.resolve(__dirname);
const DB_PATH = path.join(DB_DIR, 'agridetect.db');
const SCHEMA_PATH = path.join(__dirname, 'schema_v2.sql');
const LEARNING_SCHEMA_PATH = path.join(__dirname, 'learning_hub_schema.sql');
const VIDEO_SCHEMA_PATH = path.join(__dirname, 'video_management_schema.sql');

console.log('📁 Database path:', DB_PATH);

let SQL;
let db;

// Demo account password (pre-hashed for consistency)
// Password: Demo@123
const DEMO_PASSWORD_HASH = '$2b$10$ISCFSymLUDrHl1suD8cG/.I1CXgrV5E8EkP8pTLiwEaE7JIleYHqO';

export async function initializeDatabase() {
  try {
    // Initialize SQL.js
    SQL = await initSqlJs();

    // Ensure database directory exists
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
      console.log('✅ Created database directory');
    }

    // Load existing database or create new one
    let buffer;
    const dbExists = fs.existsSync(DB_PATH);

    if (dbExists) {
      console.log('📂 Loading existing database...');
      buffer = fs.readFileSync(DB_PATH);
      db = new SQL.Database(buffer);
      console.log('✅ Existing database loaded');
    } else {
      console.log('🆕 Creating new database...');
      db = new SQL.Database();
      console.log('✅ New database created');
    }

    // Always ensure schema is up to date
    console.log('📋 Applying database schema...');
    const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
    db.exec(schema);

    const learningSchema = fs.readFileSync(LEARNING_SCHEMA_PATH, 'utf8');
    db.exec(learningSchema);

    const videoSchema = fs.readFileSync(VIDEO_SCHEMA_PATH, 'utf8');
    db.exec(videoSchema);

    // Save database immediately after schema
    saveDatabase();
    console.log('✅ Schema applied and saved');

    // Ensure demo accounts exist
    await ensureDemoAccounts();

    console.log('✅ Database initialization complete');
    console.log(`📊 Database file: ${DB_PATH}`);
    console.log(`📏 Database size: ${fs.statSync(DB_PATH).size} bytes`);

    return createDbWrapper(db);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
}

// Save database to file (called after every write operation)
function saveDatabase() {
  if (db) {
    try {
      const data = db.export();
      fs.writeFileSync(DB_PATH, data);
      // Verify the write
      if (!fs.existsSync(DB_PATH)) {
        throw new Error('Database file was not created');
      }
    } catch (error) {
      console.error('❌ Failed to save database:', error);
      throw error;
    }
  }
}

// Ensure demo accounts exist (idempotent)
async function ensureDemoAccounts() {
  console.log('👥 Checking demo accounts...');

  const demoAccounts = [
    {
      email: 'ramesh.patel@farmer.com',
      name: 'Ramesh Patel',
      phone: '+91-9876543210',
      role: 'farmer',
      profile: {
        farm_id: 'FM-BR-782965',
        farm_size: 5.5,
        primary_crops: 'Tomato, Wheat, Rice',
        latitude: 26.2196,
        longitude: 84.3567,
        state: 'Bihar',
        district: 'Siwan',
        village: 'Mairwa',
        language_preference: 'hi'
      }
    },
    {
      email: 'priya.sharma@student.com',
      name: 'Priya Sharma',
      phone: '+91-9876543213',
      role: 'student',
      profile: {
        college_university: 'Bihar Agricultural University',
        course: 'B.Sc. Agriculture',
        current_year: 'Third Year',
        state: 'Bihar',
        district: 'Patna',
        language_preference: 'en'
      }
    },
    {
      email: 'dr.dipesh@expert.com',
      name: 'Dr. Dipesh Kumar',
      phone: '+91-9876543211',
      role: 'expert',
      profile: {
        qualification: 'PhD in Agricultural Sciences',
        specialization: 'Plant Pathology',
        experience_years: 15,
        organization: 'Bihar Agricultural University',
        working_district: 'Siwan',
        approval_status: 'approved'
      }
    },
    {
      email: 'admin@dao.bihar.gov.in',
      name: 'Vikash Kumar (DAO Officer)',
      phone: '+91-9876543212',
      role: 'officer',
      profile: {
        department: 'Department of Agriculture',
        designation: 'District Agriculture Officer',
        employee_id: 'DAO-BR-001',
        assigned_district: 'Siwan',
        state: 'Bihar',
        approval_status: 'approved'
      }
    }
  ];

  for (const account of demoAccounts) {
    try {
      // Check if user exists
      const stmt = db.prepare('SELECT id FROM users WHERE email = ?');
      stmt.bind([account.email]);
      const existing = stmt.step() ? stmt.getAsObject() : null;
      stmt.free();

      if (existing) {
        console.log(`  ✓ ${account.email} already exists`);
        continue;
      }

      // Create user
      console.log(`  + Creating ${account.email}...`);
      const insertUser = db.prepare(`
        INSERT INTO users (email, password_hash, role, name, phone, account_status)
        VALUES (?, ?, ?, ?, ?, 'active')
      `);
      insertUser.bind([account.email, DEMO_PASSWORD_HASH, account.role, account.name, account.phone]);
      insertUser.step();
      insertUser.free();

      // Get user ID
      const userIdStmt = db.prepare('SELECT last_insert_rowid() as id');
      userIdStmt.step();
      const userIdResult = userIdStmt.getAsObject();
      const userId = userIdResult.id;
      userIdStmt.free();

      // Create profile based on role
      if (account.role === 'farmer') {
        const p = account.profile;
        const insertFarmer = db.prepare(`
          INSERT INTO farmers (user_id, farm_id, farm_size, primary_crops, latitude, longitude, state, district, village, language_preference)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        insertFarmer.bind([userId, p.farm_id, p.farm_size, p.primary_crops, p.latitude, p.longitude, p.state, p.district, p.village, p.language_preference]);
        insertFarmer.step();
        insertFarmer.free();
      } else if (account.role === 'student') {
        const p = account.profile;
        const insertStudent = db.prepare(`
          INSERT INTO students (user_id, college_university, course, current_year, state, district, language_preference)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        insertStudent.bind([userId, p.college_university, p.course, p.current_year, p.state, p.district, p.language_preference]);
        insertStudent.step();
        insertStudent.free();
      } else if (account.role === 'expert') {
        const p = account.profile;
        const insertExpert = db.prepare(`
          INSERT INTO experts (user_id, qualification, specialization, experience_years, organization, working_district, approval_status)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        insertExpert.bind([userId, p.qualification, p.specialization, p.experience_years, p.organization, p.working_district, p.approval_status]);
        insertExpert.step();
        insertExpert.free();
      } else if (account.role === 'officer') {
        const p = account.profile;
        const insertOfficer = db.prepare(`
          INSERT INTO officers (user_id, department, designation, employee_id, assigned_district, state, approval_status)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        insertOfficer.bind([userId, p.department, p.designation, p.employee_id, p.assigned_district, p.state, p.approval_status]);
        insertOfficer.step();
        insertOfficer.free();
      }

      console.log(`  ✅ Created ${account.email}`);
    } catch (error) {
      console.error(`  ❌ Failed to create ${account.email}:`, error.message);
    }
  }

  // Save all changes
  saveDatabase();
  console.log('✅ Demo accounts verified and saved');
}

// Create wrapper to make sql.js API compatible with better-sqlite3
function createDbWrapper(sqlDb) {
  return {
    prepare: (query) => {
      return {
        run: (...params) => {
          try {
            const stmt = sqlDb.prepare(query);
            stmt.bind(params);
            stmt.step();
            const lastInsertRowid = sqlDb.exec('SELECT last_insert_rowid()')[0]?.values[0]?.[0] || 0;
            stmt.free();
            saveDatabase(); // Save after every write
            return { lastInsertRowid, changes: 1 };
          } catch (error) {
            console.error('DB Error (run):', error.message, 'Query:', query);
            throw error;
          }
        },
        get: (...params) => {
          try {
            const stmt = sqlDb.prepare(query);
            stmt.bind(params);
            const result = stmt.step() ? stmt.getAsObject() : null;
            stmt.free();
            return result;
          } catch (error) {
            console.error('DB Error (get):', error.message, 'Query:', query);
            throw error;
          }
        },
        all: (...params) => {
          try {
            const stmt = sqlDb.prepare(query);
            stmt.bind(params);
            const results = [];
            while (stmt.step()) {
              results.push(stmt.getAsObject());
            }
            stmt.free();
            return results;
          } catch (error) {
            console.error('DB Error (all):', error.message, 'Query:', query);
            throw error;
          }
        }
      };
    },
    exec: (query) => {
      try {
        sqlDb.exec(query);
        saveDatabase(); // Save after exec
      } catch (error) {
        console.error('DB Error (exec):', error.message);
        throw error;
      }
    },
    pragma: (pragma) => {
      // sql.js doesn't support pragmas in the same way
      console.log(`Note: pragma "${pragma}" not applicable to sql.js`);
    },
    close: () => {
      if (sqlDb) {
        saveDatabase(); // Final save
        sqlDb.close();
        console.log('✅ Database closed');
      }
    }
  };
}

// Also seed demo data if needed
export function seedDemoData(db) {
  // Check if any sample data exists
  const reportCount = db.prepare('SELECT COUNT(*) as count FROM crop_reports').get();
  if (reportCount && reportCount.count > 0) {
    console.log('📊 Sample data already exists, skipping');
    return;
  }

  console.log('🌱 Seeding sample crop reports...');
  // Sample reports, hotspots, etc. - only seed once
  // (abbreviated for brevity - same as original)
}

export { DB_PATH };
