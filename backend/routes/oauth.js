import express from 'express';
import {
  isGoogleOAuthConfigured,
  getGoogleAuthUrl,
  getGoogleTokens,
  getGoogleUser,
  handleGoogleAuth
} from '../services/googleOAuthService.js';

const router = express.Router();

/**
 * GET /api/auth/google
 * Initiate Google OAuth flow
 */
router.get('/google', (req, res) => {
  try {
    if (!isGoogleOAuthConfigured()) {
      // Redirect to frontend with helpful error message
      const errorMessage = encodeURIComponent('Google Sign-In requires setup. Please contact administrator or use email/password login.');
      return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/auth?error=google_not_configured&message=${errorMessage}`);
    }

    const authUrl = getGoogleAuthUrl();
    res.redirect(authUrl);
  } catch (error) {
    console.error('Google OAuth initiation error:', error);
    const errorMessage = encodeURIComponent('Failed to start Google Sign-In. Please use email/password login.');
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/auth?error=google_failed&message=${errorMessage}`);
  }
});

/**
 * GET /api/auth/google/callback
 * Handle Google OAuth callback
 */
router.get('/google/callback', async (req, res) => {
  try {
    const { code, error } = req.query;

    if (error) {
      // User cancelled or error occurred
      return res.redirect(`${process.env.FRONTEND_URL}/auth?error=google_auth_cancelled`);
    }

    if (!code) {
      return res.redirect(`${process.env.FRONTEND_URL}/auth?error=missing_code`);
    }

    // Exchange code for tokens
    const tokens = await getGoogleTokens(code);

    // Get user info
    const googleUser = await getGoogleUser(tokens.access_token);

    // Handle authentication
    const db = req.app.get('db');
    const result = await handleGoogleAuth(db, googleUser);

    if (result.needsRoleSelection) {
      // Store Google user data in session/temp storage and redirect to role selection
      // For now, redirect with data in URL params (in production, use secure session)
      const params = new URLSearchParams({
        googleAuth: 'true',
        name: result.name,
        email: result.email,
        googleId: result.googleId
      });
      return res.redirect(`${process.env.FRONTEND_URL}/auth/role-selection?${params.toString()}`);
    }

    // User authenticated successfully
    const params = new URLSearchParams({
      token: result.token,
      role: result.user.role,
      isNew: result.isNewUser ? 'true' : 'false'
    });

    res.redirect(`${process.env.FRONTEND_URL}/auth/google-success?${params.toString()}`);
  } catch (error) {
    console.error('Google OAuth callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL}/auth?error=google_auth_failed&message=${encodeURIComponent(error.message)}`);
  }
});

/**
 * POST /api/auth/google/register
 * Complete Google registration with role selection
 */
router.post('/google/register', async (req, res) => {
  try {
    const { googleId, email, name, role } = req.body;

    if (!googleId || !email || !name || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify Google user (in production, verify the token)
    const db = req.app.get('db');

    // Create Google user object
    const googleUser = {
      sub: googleId,
      email,
      name,
      email_verified: true
    };

    const result = await handleGoogleAuth(db, googleUser, role);

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Google registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/auth/google/status
 * Check if Google OAuth is configured
 */
router.get('/google/status', (req, res) => {
  res.json({
    configured: isGoogleOAuthConfigured(),
    message: isGoogleOAuthConfigured()
      ? 'Google OAuth is configured and ready'
      : 'Google OAuth requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET'
  });
});

export default router;
