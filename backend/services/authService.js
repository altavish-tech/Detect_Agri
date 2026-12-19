import bcrypt from 'bcrypt';
import { generateToken, generateResetToken } from '../middleware/auth.js';

const SALT_ROUNDS = 10;

/**
 * Register a new farmer
 */
export async function registerFarmer(db, userData) {
  const { name, email, phone, password, state, district, village } = userData;

  // Check if user already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    // Insert user
    const userResult = db.prepare(`
      INSERT INTO users (email, password_hash, role, name, phone, account_status)
      VALUES (?, ?, 'farmer', ?, ?, 'active')
    `).run(email, password_hash, name, phone);

    const userId = userResult.lastInsertRowid;

    // Generate farm ID
    const farmId = `FM-${state.substring(0, 2).toUpperCase()}-${Date.now().toString().slice(-6)}`;

    // Insert farmer profile
    db.prepare(`
      INSERT INTO farmers (user_id, farm_id, state, district, village, language_preference)
      VALUES (?, ?, ?, ?, ?, 'en')
    `).run(userId, farmId, state, district, village || null);

    // Get complete user data
    const user = db.prepare(`
      SELECT u.id, u.email, u.role, u.name, u.phone, u.account_status,
             f.farm_id, f.state, f.district, f.village
      FROM users u
      JOIN farmers f ON u.id = f.user_id
      WHERE u.id = ?
    `).get(userId);

    // Generate token
    const token = generateToken(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        account_status: user.account_status,
        profile: {
          farm_id: user.farm_id,
          state: user.state,
          district: user.district,
          village: user.village
        }
      },
      token
    };
  } catch (error) {
    console.error('Error registering farmer:', error);
    throw new Error('Failed to register farmer');
  }
}

/**
 * Register a new student
 */
export async function registerStudent(db, userData) {
  const { name, email, phone, password, college_university, course, current_year, current_semester, state, district } = userData;

  // Check if user already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    // Insert user
    const userResult = db.prepare(`
      INSERT INTO users (email, password_hash, role, name, phone, account_status)
      VALUES (?, ?, 'student', ?, ?, 'active')
    `).run(email, password_hash, name, phone);

    const userId = userResult.lastInsertRowid;

    // Insert student profile
    db.prepare(`
      INSERT INTO students (user_id, college_university, course, current_year, current_semester, state, district, language_preference)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'en')
    `).run(userId, college_university, course, current_year, current_semester || null, state, district);

    // Get complete user data
    const user = db.prepare(`
      SELECT u.id, u.email, u.role, u.name, u.phone, u.account_status,
             s.college_university, s.course, s.current_year, s.state, s.district
      FROM users u
      JOIN students s ON u.id = s.user_id
      WHERE u.id = ?
    `).get(userId);

    // Generate token
    const token = generateToken(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        account_status: user.account_status,
        profile: {
          college_university: user.college_university,
          course: user.course,
          current_year: user.current_year,
          state: user.state,
          district: user.district
        }
      },
      token
    };
  } catch (error) {
    console.error('Error registering student:', error);
    throw new Error('Failed to register student');
  }
}

/**
 * Register a new expert (requires approval)
 */
export async function registerExpert(db, userData) {
  const { name, email, phone, password, qualification, specialization, experience_years, organization, working_district, supporting_documents } = userData;

  // Check if user already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    // Insert user with pending status
    const userResult = db.prepare(`
      INSERT INTO users (email, password_hash, role, name, phone, account_status)
      VALUES (?, ?, 'expert', ?, ?, 'pending')
    `).run(email, password_hash, name, phone);

    const userId = userResult.lastInsertRowid;

    // Insert expert profile
    db.prepare(`
      INSERT INTO experts (user_id, qualification, specialization, experience_years, organization, working_district, supporting_documents, approval_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `).run(userId, qualification, specialization, experience_years, organization, working_district,
           supporting_documents ? JSON.stringify(supporting_documents) : null);

    // Get complete user data
    const user = db.prepare(`
      SELECT u.id, u.email, u.role, u.name, u.phone, u.account_status,
             e.qualification, e.specialization, e.experience_years, e.organization, e.approval_status
      FROM users u
      JOIN experts e ON u.id = e.user_id
      WHERE u.id = ?
    `).get(userId);

    // Generate token (but account is pending)
    const token = generateToken(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        account_status: user.account_status,
        approval_status: user.approval_status,
        profile: {
          qualification: user.qualification,
          specialization: user.specialization,
          experience_years: user.experience_years,
          organization: user.organization
        }
      },
      token,
      message: 'Registration successful. Your account is pending administrative approval.'
    };
  } catch (error) {
    console.error('Error registering expert:', error);
    throw new Error('Failed to register expert');
  }
}

/**
 * Register a new district officer (requires approval)
 */
export async function registerOfficer(db, userData) {
  const { name, email, phone, password, department, designation, employee_id, assigned_district, state, supporting_documents } = userData;

  // Check if user already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    // Insert user with pending status
    const userResult = db.prepare(`
      INSERT INTO users (email, password_hash, role, name, phone, account_status)
      VALUES (?, ?, 'officer', ?, ?, 'pending')
    `).run(email, password_hash, name, phone);

    const userId = userResult.lastInsertRowid;

    // Insert officer profile
    db.prepare(`
      INSERT INTO officers (user_id, department, designation, employee_id, assigned_district, state, supporting_documents, approval_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `).run(userId, department, designation, employee_id, assigned_district, state,
           supporting_documents ? JSON.stringify(supporting_documents) : null);

    // Get complete user data
    const user = db.prepare(`
      SELECT u.id, u.email, u.role, u.name, u.phone, u.account_status,
             o.department, o.designation, o.employee_id, o.assigned_district, o.approval_status
      FROM users u
      JOIN officers o ON u.id = o.user_id
      WHERE u.id = ?
    `).get(userId);

    // Generate token (but account is pending)
    const token = generateToken(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        account_status: user.account_status,
        approval_status: user.approval_status,
        profile: {
          department: user.department,
          designation: user.designation,
          employee_id: user.employee_id,
          assigned_district: user.assigned_district
        }
      },
      token,
      message: 'Registration successful. Your account is pending administrative approval.'
    };
  } catch (error) {
    console.error('Error registering officer:', error);
    throw new Error('Failed to register officer');
  }
}

/**
 * Login user
 */
export async function loginUser(db, email, password) {
  // Get user with profile data
  const user = db.prepare(`
    SELECT u.*,
           f.farm_id, f.state as farmer_state, f.district as farmer_district,
           s.college_university, s.course, s.state as student_state, s.district as student_district,
           e.qualification, e.specialization, e.approval_status as expert_approval,
           o.department, o.designation, o.approval_status as officer_approval
    FROM users u
    LEFT JOIN farmers f ON u.id = f.user_id AND u.role = 'farmer'
    LEFT JOIN students s ON u.id = s.user_id AND u.role = 'student'
    LEFT JOIN experts e ON u.id = e.user_id AND u.role = 'expert'
    LEFT JOIN officers o ON u.id = o.user_id AND u.role = 'officer'
    WHERE u.email = ?
  `).get(email);

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    throw new Error('Invalid email or password');
  }

  // Update last login
  db.prepare('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?').run(user.id);

  // Build profile based on role
  let profile = {};
  if (user.role === 'farmer') {
    profile = {
      farm_id: user.farm_id,
      state: user.farmer_state,
      district: user.farmer_district
    };
  } else if (user.role === 'student') {
    profile = {
      college_university: user.college_university,
      course: user.course,
      state: user.student_state,
      district: user.student_district
    };
  } else if (user.role === 'expert') {
    profile = {
      qualification: user.qualification,
      specialization: user.specialization,
      approval_status: user.expert_approval
    };
  } else if (user.role === 'officer') {
    profile = {
      department: user.department,
      designation: user.designation,
      approval_status: user.officer_approval
    };
  }

  // Generate token
  const token = generateToken(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      account_status: user.account_status,
      profile
    },
    token
  };
}

/**
 * Request password reset
 */
export async function requestPasswordReset(db, email) {
  const user = db.prepare('SELECT id, email, name FROM users WHERE email = ?').get(email);

  if (!user) {
    // Don't reveal if email exists
    return { message: 'If the email exists, a reset link has been sent' };
  }

  // Generate reset token
  const resetToken = generateResetToken(user.id);
  const expiresAt = new Date(Date.now() + 3600000).toISOString(); // 1 hour

  // Store reset token
  db.prepare(`
    INSERT INTO password_reset_attempts (user_id, token, expires_at)
    VALUES (?, ?, ?)
  `).run(user.id, resetToken, expiresAt);

  // TODO: Send email with reset link
  // For now, return token (in production, this would be emailed)

  return {
    message: 'Password reset link sent to your email',
    // Remove this in production:
    resetToken,
    resetLink: `http://localhost:3000/reset-password?token=${resetToken}`
  };
}

/**
 * Reset password
 */
export async function resetPassword(db, token, newPassword) {
  // Verify token hasn't been used
  const resetAttempt = db.prepare(`
    SELECT user_id, expires_at, used
    FROM password_reset_attempts
    WHERE token = ? AND used = 0
    ORDER BY created_at DESC
    LIMIT 1
  `).get(token);

  if (!resetAttempt) {
    throw new Error('Invalid or expired reset token');
  }

  // Check if token is expired
  if (new Date(resetAttempt.expires_at) < new Date()) {
    throw new Error('Reset token has expired');
  }

  // Hash new password
  const password_hash = await bcrypt.hash(newPassword, SALT_ROUNDS);

  // Update password
  db.prepare(`
    UPDATE users
    SET password_hash = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(password_hash, resetAttempt.user_id);

  // Mark token as used
  db.prepare(`
    UPDATE password_reset_attempts
    SET used = 1
    WHERE token = ?
  `).run(token);

  return { message: 'Password reset successful' };
}
