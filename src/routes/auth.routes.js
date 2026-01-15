const express = require('express');
const passport = require('passport');
const router = express.Router();

// Controllers
const {
  registerUser,
  registerOrganization,
  verifyEmail,
  login,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  resendCode,
  getMe,
  googleCallback,
  completeGoogleOrganization
} = require('../controllers/auth.controller');

// Validators
const {
  registerUserValidator,
  registerOrganizationValidator,
  loginValidator,
  verifyEmailValidator,
  forgotPasswordValidator,
  verifyResetCodeValidator,
  resetPasswordValidator,
  resendCodeValidator
} = require('../validators/auth.validator');

// Middleware
const validate = require('../middlewares/validate.middleware');
const { protect } = require('../middlewares/auth.middleware');

// ================== Registration Routes ==================

// Register user
router.post(
  '/register/user',
  registerUserValidator,
  validate,
  registerUser
);

// Register organization
router. post(
  '/register/organization',
  registerOrganizationValidator,
  validate,
  registerOrganization
);

// ================== Email Verification Routes ==================

// Verify email with code
router.post(
  '/verify-email',
  verifyEmailValidator,
  validate,
  verifyEmail
);

// Resend verification or reset code
router. post(
  '/resend-code',
  resendCodeValidator,
  validate,
  resendCode
);

// ================== Login Routes ==================

// Login (user or organization)
router.post(
  '/login',
  loginValidator,
  validate,
  login
);

// ================== Password Reset Routes ==================

// Forgot password - request reset code
router.post(
  '/forgot-password',
  forgotPasswordValidator,
  validate,
  forgotPassword
);

// Verify reset code (optional step)
router.post(
  '/verify-reset-code',
  verifyResetCodeValidator,
  validate,
  verifyResetCode
);

// Reset password with code
router.post(
  '/reset-password',
  resetPasswordValidator,
  validate,
  resetPassword
);

// ================== Google OAuth Routes ==================

// Initiate Google OAuth for users
router.get(
  '/google',
  (req, res, next) => {
    const accountType = req.query.type || 'user';
    passport.authenticate('google', {
      scope: ['profile', 'email'],
      state: accountType
    })(req, res, next);
  }
);

// Google OAuth callback
router. get(
  '/google/callback',
  passport.authenticate('google', { 
    session: false,
    failureRedirect: `${process.env. FRONTEND_URL}/login? error=oauth_failed`
  }),
  googleCallback
);

// Complete organization registration after Google OAuth
router. post(
  '/google/complete-organization',
  completeGoogleOrganization
);

// ================== Protected Routes ==================

// Get current user
router.get('/me', protect, getMe);

module.exports = router;