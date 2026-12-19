import express from 'express';
import {
  registerFarmer,
  registerStudent,
  registerExpert,
  registerOfficer,
  loginUser,
  requestPasswordReset,
  resetPassword
} from '../services/authService.js';
import {
  validateFarmerRegistration,
  validateStudentRegistration,
  validateExpertRegistration,
  validateOfficerRegistration,
  validateLogin,
  validateForgotPassword,
  validateResetPassword
} from '../middleware/validation.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/auth/register/farmer
 * Register a new farmer
 */
router.post('/register/farmer', validateFarmerRegistration, async (req, res) => {
  try {
    const db = req.app.get('db');
    const result = await registerFarmer(db, req.body);

    res.status(201).json({
      success: true,
      message: 'Farmer registered successfully',
      ...result
    });
  } catch (error) {
    console.error('Farmer registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/register/student
 * Register a new student
 */
router.post('/register/student', validateStudentRegistration, async (req, res) => {
  try {
    const db = req.app.get('db');
    const result = await registerStudent(db, req.body);

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      ...result
    });
  } catch (error) {
    console.error('Student registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/register/expert
 * Register a new expert (pending approval)
 */
router.post('/register/expert', validateExpertRegistration, async (req, res) => {
  try {
    const db = req.app.get('db');
    const result = await registerExpert(db, req.body);

    res.status(201).json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Expert registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/register/officer
 * Register a new district officer (pending approval)
 */
router.post('/register/officer', validateOfficerRegistration, async (req, res) => {
  try {
    const db = req.app.get('db');
    const result = await registerOfficer(db, req.body);

    res.status(201).json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Officer registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/login
 * Login user (all roles)
 */
router.post('/login', validateLogin, async (req, res) => {
  try {
    const db = req.app.get('db');
    const { email, password } = req.body;

    const result = await loginUser(db, email, password);

    res.json({
      success: true,
      message: 'Login successful',
      ...result
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(401).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/forgot-password
 * Request password reset
 */
router.post('/forgot-password', validateForgotPassword, async (req, res) => {
  try {
    const db = req.app.get('db');
    const { email } = req.body;

    const result = await requestPasswordReset(db, email);

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/auth/reset-password
 * Reset password with token
 */
router.post('/reset-password', validateResetPassword, async (req, res) => {
  try {
    const db = req.app.get('db');
    const { token, password } = req.body;

    const result = await resetPassword(db, token, password);

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/auth/me
 * Get current user profile
 */
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const db = req.app.get('db');
    const userId = req.user.id;

    // Get complete user data with profile
    const user = db.prepare(`
      SELECT u.id, u.email, u.name, u.phone, u.role, u.account_status, u.last_login,
             f.farm_id, f.state as farmer_state, f.district as farmer_district, f.village,
             s.college_university, s.course, s.current_year, s.state as student_state, s.district as student_district,
             e.qualification, e.specialization, e.experience_years, e.organization, e.approval_status as expert_approval,
             o.department, o.designation, o.employee_id, o.assigned_district, o.approval_status as officer_approval
      FROM users u
      LEFT JOIN farmers f ON u.id = f.user_id AND u.role = 'farmer'
      LEFT JOIN students s ON u.id = s.user_id AND u.role = 'student'
      LEFT JOIN experts e ON u.id = e.user_id AND u.role = 'expert'
      LEFT JOIN officers o ON u.id = o.user_id AND u.role = 'officer'
      WHERE u.id = ?
    `).get(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Build profile based on role
    let profile = {};
    if (user.role === 'farmer') {
      profile = {
        farm_id: user.farm_id,
        state: user.farmer_state,
        district: user.farmer_district,
        village: user.village
      };
    } else if (user.role === 'student') {
      profile = {
        college_university: user.college_university,
        course: user.course,
        current_year: user.current_year,
        state: user.student_state,
        district: user.student_district
      };
    } else if (user.role === 'expert') {
      profile = {
        qualification: user.qualification,
        specialization: user.specialization,
        experience_years: user.experience_years,
        organization: user.organization,
        approval_status: user.expert_approval
      };
    } else if (user.role === 'officer') {
      profile = {
        department: user.department,
        designation: user.designation,
        employee_id: user.employee_id,
        assigned_district: user.assigned_district,
        approval_status: user.officer_approval
      };
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        account_status: user.account_status,
        last_login: user.last_login,
        profile
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get user profile'
    });
  }
});

/**
 * POST /api/auth/logout
 * Logout user (client-side token removal)
 */
router.post('/logout', authenticateToken, (req, res) => {
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

/**
 * GET /api/auth/admin/pending-approvals
 * Get all pending expert and officer registrations (admin only)
 */
router.get('/admin/pending-approvals', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = req.app.get('db');

    // Get pending experts
    const pendingExperts = db.prepare(`
      SELECT
        e.id, e.user_id, u.name, u.email, u.phone,
        e.qualification, e.specialization, e.experience_years,
        e.organization, e.working_district, e.certification,
        e.approval_status, u.created_at
      FROM experts e
      JOIN users u ON e.user_id = u.id
      WHERE e.approval_status = 'pending'
      ORDER BY u.created_at DESC
    `).all();

    // Get pending officers
    const pendingOfficers = db.prepare(`
      SELECT
        o.id, o.user_id, u.name, u.email, u.phone,
        o.department, o.designation, o.employee_id,
        o.assigned_district, o.state, o.jurisdiction,
        o.approval_status, u.created_at
      FROM officers o
      JOIN users u ON o.user_id = u.id
      WHERE o.approval_status = 'pending'
      ORDER BY u.created_at DESC
    `).all();

    res.json({
      success: true,
      data: {
        experts: pendingExperts,
        officers: pendingOfficers,
        total: pendingExperts.length + pendingOfficers.length
      }
    });
  } catch (error) {
    console.error('Get pending approvals error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch pending approvals'
    });
  }
});

/**
 * POST /api/auth/admin/approve-expert/:expertId
 * Approve expert registration (admin only)
 */
router.post('/admin/approve-expert/:expertId', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { expertId } = req.params;
    const adminId = req.user.id;

    // Update expert approval status
    const updateExpert = db.prepare(`
      UPDATE experts
      SET approval_status = 'approved',
          approved_by = ?,
          approved_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    const result = updateExpert.run(adminId, expertId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'Expert not found'
      });
    }

    // Get expert user_id
    const expert = db.prepare('SELECT user_id FROM experts WHERE id = ?').get(expertId);

    // Update user account status
    db.prepare(`
      UPDATE users
      SET account_status = 'active'
      WHERE id = ?
    `).run(expert.user_id);

    // Log admin action
    db.prepare(`
      INSERT INTO admin_actions (admin_id, action_type, target_user_id, details)
      VALUES (?, 'approve_expert', ?, ?)
    `).run(adminId, expert.user_id, JSON.stringify({ expert_id: expertId }));

    res.json({
      success: true,
      message: 'Expert approved successfully'
    });
  } catch (error) {
    console.error('Approve expert error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to approve expert'
    });
  }
});

/**
 * POST /api/auth/admin/reject-expert/:expertId
 * Reject expert registration (admin only)
 */
router.post('/admin/reject-expert/:expertId', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { expertId } = req.params;
    const { reason } = req.body;
    const adminId = req.user.id;

    if (!reason) {
      return res.status(400).json({
        success: false,
        error: 'Rejection reason is required'
      });
    }

    // Update expert approval status
    const updateExpert = db.prepare(`
      UPDATE experts
      SET approval_status = 'rejected',
          rejection_reason = ?,
          approved_by = ?,
          approved_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    const result = updateExpert.run(reason, adminId, expertId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'Expert not found'
      });
    }

    // Get expert user_id
    const expert = db.prepare('SELECT user_id FROM experts WHERE id = ?').get(expertId);

    // Update user account status
    db.prepare(`
      UPDATE users
      SET account_status = 'rejected'
      WHERE id = ?
    `).run(expert.user_id);

    // Log admin action
    db.prepare(`
      INSERT INTO admin_actions (admin_id, action_type, target_user_id, details)
      VALUES (?, 'reject_expert', ?, ?)
    `).run(adminId, expert.user_id, JSON.stringify({ expert_id: expertId, reason }));

    res.json({
      success: true,
      message: 'Expert rejected successfully'
    });
  } catch (error) {
    console.error('Reject expert error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to reject expert'
    });
  }
});

/**
 * POST /api/auth/admin/approve-officer/:officerId
 * Approve officer registration (admin only)
 */
router.post('/admin/approve-officer/:officerId', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { officerId } = req.params;
    const adminId = req.user.id;

    // Update officer approval status
    const updateOfficer = db.prepare(`
      UPDATE officers
      SET approval_status = 'approved',
          approved_by = ?,
          approved_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    const result = updateOfficer.run(adminId, officerId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'Officer not found'
      });
    }

    // Get officer user_id
    const officer = db.prepare('SELECT user_id FROM officers WHERE id = ?').get(officerId);

    // Update user account status
    db.prepare(`
      UPDATE users
      SET account_status = 'active'
      WHERE id = ?
    `).run(officer.user_id);

    // Log admin action
    db.prepare(`
      INSERT INTO admin_actions (admin_id, action_type, target_user_id, details)
      VALUES (?, 'approve_officer', ?, ?)
    `).run(adminId, officer.user_id, JSON.stringify({ officer_id: officerId }));

    res.json({
      success: true,
      message: 'Officer approved successfully'
    });
  } catch (error) {
    console.error('Approve officer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to approve officer'
    });
  }
});

/**
 * POST /api/auth/admin/reject-officer/:officerId
 * Reject officer registration (admin only)
 */
router.post('/admin/reject-officer/:officerId', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { officerId } = req.params;
    const { reason } = req.body;
    const adminId = req.user.id;

    if (!reason) {
      return res.status(400).json({
        success: false,
        error: 'Rejection reason is required'
      });
    }

    // Update officer approval status
    const updateOfficer = db.prepare(`
      UPDATE officers
      SET approval_status = 'rejected',
          rejection_reason = ?,
          approved_by = ?,
          approved_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    const result = updateOfficer.run(reason, adminId, officerId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'Officer not found'
      });
    }

    // Get officer user_id
    const officer = db.prepare('SELECT user_id FROM officers WHERE id = ?').get(officerId);

    // Update user account status
    db.prepare(`
      UPDATE users
      SET account_status = 'rejected'
      WHERE id = ?
    `).run(officer.user_id);

    // Log admin action
    db.prepare(`
      INSERT INTO admin_actions (admin_id, action_type, target_user_id, details)
      VALUES (?, 'reject_officer', ?, ?)
    `).run(adminId, officer.user_id, JSON.stringify({ officer_id: officerId, reason }));

    res.json({
      success: true,
      message: 'Officer rejected successfully'
    });
  } catch (error) {
    console.error('Reject officer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to reject officer'
    });
  }
});

export default router;
