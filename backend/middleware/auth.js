import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'agridetect-secret-key-change-in-production';

/**
 * Middleware to verify JWT token
 */
export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    req.user = user; // { id, email, role, account_status }
    next();
  });
}

/**
 * Middleware to check if account is active
 */
export function requireActiveAccount(req, res, next) {
  if (req.user.account_status !== 'active') {
    return res.status(403).json({
      error: 'Account not active',
      account_status: req.user.account_status,
      message: req.user.account_status === 'pending'
        ? 'Your account is pending approval'
        : 'Your account has been suspended'
    });
  }
  next();
}

/**
 * Middleware to check user role
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Insufficient permissions',
        required: allowedRoles,
        current: req.user.role
      });
    }

    next();
  };
}

/**
 * Middleware to check expert/officer approval status
 */
export function requireApproved(req, res, next) {
  const role = req.user.role;

  // Only experts and officers need approval
  if (role !== 'expert' && role !== 'officer') {
    return next();
  }

  // Check approval status from database
  const db = req.app.get('db');
  const table = role === 'expert' ? 'experts' : 'officers';

  const profile = db.prepare(`
    SELECT approval_status FROM ${table} WHERE user_id = ?
  `).get(req.user.id);

  if (!profile || profile.approval_status !== 'approved') {
    return res.status(403).json({
      error: 'Account not approved',
      message: 'Your account is pending administrative approval',
      approval_status: profile?.approval_status || 'pending'
    });
  }

  next();
}

/**
 * Generate JWT token
 */
export function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    account_status: user.account_status
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d' // Token valid for 7 days
  });
}

/**
 * Generate password reset token
 */
export function generateResetToken(userId) {
  const payload = {
    id: userId,
    type: 'reset'
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '1h' // Reset token valid for 1 hour
  });
}

/**
 * Verify reset token
 */
export function verifyResetToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.type !== 'reset') {
      return null;
    }
    return decoded;
  } catch (err) {
    return null;
  }
}
