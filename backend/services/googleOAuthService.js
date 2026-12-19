/**
 * Google OAuth 2.0 Service
 * Handles Google Sign-In authentication
 */

import { generateToken } from '../middleware/auth.js';

// Google OAuth configuration
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback';

/**
 * Check if Google OAuth is configured
 */
export function isGoogleOAuthConfigured() {
  return GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET;
}

/**
 * Generate Google OAuth URL
 */
export function getGoogleAuthUrl() {
  if (!isGoogleOAuthConfigured()) {
    throw new Error('Google OAuth not configured');
  }

  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';

  const options = {
    redirect_uri: GOOGLE_REDIRECT_URI,
    client_id: GOOGLE_CLIENT_ID,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
  };

  const qs = new URLSearchParams(options);
  return `${rootUrl}?${qs.toString()}`;
}

/**
 * Exchange authorization code for tokens
 */
export async function getGoogleTokens(code) {
  const url = 'https://oauth2.googleapis.com/token';

  const values = {
    code,
    client_id: GOOGLE_CLIENT_ID,
    client_secret: GOOGLE_CLIENT_SECRET,
    redirect_uri: GOOGLE_REDIRECT_URI,
    grant_type: 'authorization_code',
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(values).toString(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Google tokens');
  }

  return await response.json();
}

/**
 * Get Google user info
 */
export async function getGoogleUser(accessToken) {
  const response = await fetch(
    `https://www.googleapis.com/oauth2/v3/userinfo`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Google user');
  }

  return await response.json();
}

/**
 * Handle Google authentication
 * Returns or creates user based on Google profile
 */
export async function handleGoogleAuth(db, googleUser, rolePreference = null) {
  const { sub: googleId, email, name, picture, email_verified } = googleUser;

  if (!email_verified) {
    throw new Error('Google email not verified');
  }

  // Check if user exists
  let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

  if (user) {
    // User exists - update last login
    db.prepare('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?').run(user.id);

    // Get profile data
    let profile = {};
    if (user.role === 'farmer') {
      const farmerProfile = db.prepare('SELECT * FROM farmers WHERE user_id = ?').get(user.id);
      if (farmerProfile) {
        profile = {
          farm_id: farmerProfile.farm_id,
          state: farmerProfile.state,
          district: farmerProfile.district
        };
      }
    } else if (user.role === 'student') {
      const studentProfile = db.prepare('SELECT * FROM students WHERE user_id = ?').get(user.id);
      if (studentProfile) {
        profile = {
          college_university: studentProfile.college_university,
          course: studentProfile.course,
          state: studentProfile.state,
          district: studentProfile.district
        };
      }
    } else if (user.role === 'expert') {
      const expertProfile = db.prepare('SELECT * FROM experts WHERE user_id = ?').get(user.id);
      if (expertProfile) {
        profile = {
          qualification: expertProfile.qualification,
          specialization: expertProfile.specialization,
          approval_status: expertProfile.approval_status
        };
      }
    } else if (user.role === 'officer') {
      const officerProfile = db.prepare('SELECT * FROM officers WHERE user_id = ?').get(user.id);
      if (officerProfile) {
        profile = {
          department: officerProfile.department,
          designation: officerProfile.designation,
          approval_status: officerProfile.approval_status
        };
      }
    }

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
      token,
      isNewUser: false
    };
  }

  // User doesn't exist - need role selection
  if (!rolePreference || !['farmer', 'student', 'expert', 'officer'].includes(rolePreference)) {
    return {
      needsRoleSelection: true,
      googleId,
      email,
      name,
      picture
    };
  }

  // Create new user with selected role
  // Note: Phone is optional for Google users
  const phone = `+91-${Date.now().toString().slice(-10)}`; // Generate placeholder

  // All Google users get a placeholder password hash (they won't use it)
  const googlePasswordHash = '$2b$10$GoogleOAuthPlaceholderHashNotUsedForLoginOnlyForSchema';

  const userResult = db.prepare(`
    INSERT INTO users (email, password_hash, role, name, phone, account_status, email_verified)
    VALUES (?, ?, ?, ?, ?, ?, 1)
  `).run(email, googlePasswordHash, rolePreference, name, phone,
         rolePreference === 'farmer' || rolePreference === 'student' ? 'active' : 'pending');

  const userId = userResult.lastInsertRowid;

  // Create basic profile (will need completion later)
  if (rolePreference === 'farmer') {
    const farmId = `FM-GL-${Date.now().toString().slice(-6)}`;
    db.prepare(`
      INSERT INTO farmers (user_id, farm_id, state, district, language_preference)
      VALUES (?, ?, 'To be updated', 'To be updated', 'en')
    `).run(userId, farmId);
  } else if (rolePreference === 'student') {
    db.prepare(`
      INSERT INTO students (user_id, college_university, course, current_year, state, district, language_preference)
      VALUES (?, ?, ?, ?, ?, ?, 'en')
    `).run(userId, 'To be updated', 'To be updated', 'To be updated', 'To be updated', 'To be updated');
  } else if (rolePreference === 'expert') {
    db.prepare(`
      INSERT INTO experts (user_id, qualification, specialization, experience_years, organization, working_district, approval_status)
      VALUES (?, ?, ?, 0, ?, ?, 'pending')
    `).run(userId, 'To be updated', 'To be updated', 'To be updated', 'To be updated');
  } else if (rolePreference === 'officer') {
    db.prepare(`
      INSERT INTO officers (user_id, department, designation, employee_id, assigned_district, state, approval_status)
      VALUES (?, ?, ?, ?, ?, ?, 'pending')
    `).run(userId, 'To be updated', 'To be updated', `GOV-${userId}`, 'To be updated', 'To be updated');
  }

  // Get created user
  user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  const token = generateToken(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      account_status: user.account_status,
      needsProfileCompletion: true
    },
    token,
    isNewUser: true
  };
}
