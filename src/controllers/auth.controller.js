const User = require('../models/User');
const Organization = require('../models/Organization');
const { generateToken } = require('../utils/helpers');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../utils/sendEmail');

/**
 * @desc    Register new user
 * @route   POST /api/auth/register/user
 * @access  Public
 */
const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password, termsAccepted } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Check if email exists in organizations
    const existingOrg = await Organization.findOne({ email });
    if (existingOrg) {
      return res.status(400).json({
        success: false,
        message: 'This email is already registered as an organization'
      });
    }

    // Create user
    const user = new User({
      fullName,
      email,
      password,
      termsAccepted:  termsAccepted === 'true' || termsAccepted === true,
      termsAcceptedAt: new Date()
    });

    // Generate verification code
    const verificationCode = user.generateVerificationCode();
    await user.save();

    // Send verification email
    try {
      await sendVerificationEmail(email, fullName, verificationCode);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail registration if email fails, user can resend
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful!  Please check your email for verification code.',
      data: {
        email:  user.email,
        requiresVerification: true
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Register new organization
 * @route   POST /api/auth/register/organization
 * @access  Public
 */
const registerOrganization = async (req, res, next) => {
  try {
    const { 
      organizationName, 
      organizationType, 
      adminFullName, 
      email, 
      password, 
      termsAccepted 
    } = req.body;

    // Check if organization already exists
    const existingOrg = await Organization.findOne({ email });
    if (existingOrg) {
      return res.status(400).json({
        success: false,
        message: 'Organization with this email already exists'
      });
    }

    // Check if email exists in users
    const existingUser = await User. findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message:  'This email is already registered as a user'
      });
    }

    // Create organization
    const organization = new Organization({
      organizationName,
      organizationType,
      adminFullName,
      email,
      password,
      termsAccepted:  termsAccepted === 'true' || termsAccepted === true,
      termsAcceptedAt: new Date()
    });

    // Generate verification code
    const verificationCode = organization.generateVerificationCode();
    await organization.save();

    // Send verification email
    try {
      await sendVerificationEmail(email, adminFullName, verificationCode);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    res. status(201).json({
      success:  true,
      message: 'Organization registration successful! Please check your email for verification code.',
      data: {
        email: organization.email,
        requiresVerification:  true
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify email with code
 * @route   POST /api/auth/verify-email
 * @access  Public
 */
const verifyEmail = async (req, res, next) => {
  try {
    const { email, code } = req.body;

    // Check in users first
    let account = await User.findOne({ email });
    let accountType = 'user';

    // If not found in users, check organizations
    if (!account) {
      account = await Organization.findOne({ email });
      accountType = 'organization';
    }

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    // Check if already verified
    if (account.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: 'Email is already verified'
      });
    }

    // Check verification code
    if (account.verificationCode !== code) {
      return res.status(400).json({
        success: false,
        message:  'Invalid verification code'
      });
    }

    // Check if code expired
    if (new Date() > account.verificationCodeExpiry) {
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired.  Please request a new one.'
      });
    }

    // Verify the account
    account. isEmailVerified = true;
    account.verificationCode = null;
    account.verificationCodeExpiry = null;
    await account.save();

    // Generate token
    const token = generateToken({ 
      id: account._id, 
      role: accountType 
    }, true);

    res.status(200).json({
      success: true,
      message:  'Email verified successfully! ',
      data:  {
        token,
        accountType,
        user: {
          id: account._id,
          email: account.email,
          name: accountType === 'user' ? account.fullName : account.adminFullName,
          role: accountType
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login user or organization
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;

    // Check in users first
    let account = await User. findOne({ email }).select('+password');
    let accountType = 'user';

    // If not found in users, check organizations
    if (!account) {
      account = await Organization.findOne({ email }).select('+password');
      accountType = 'organization';
    }

    if (!account) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if account has password (might be Google OAuth only)
    if (!account.password) {
      return res. status(401).json({
        success:  false,
        message: 'Please login with Google'
      });
    }

    // Check password
    const isMatch = await account.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message:  'Invalid email or password'
      });
    }

    // Check if email is verified
    if (!account.isEmailVerified) {
      // Generate new verification code
      const verificationCode = account. generateVerificationCode();
      await account. save();

      // Send verification email
      try {
        const name = accountType === 'user' ? account.fullName : account.adminFullName;
        await sendVerificationEmail(email, name, verificationCode);
      } catch (emailError) {
        console. error('Email sending failed:', emailError);
      }

      return res.status(403).json({
        success: false,
        message: 'Email not verified. A new verification code has been sent to your email.',
        data: {
          requiresVerification: true,
          email: account.email
        }
      });
    }

    // Generate token
    const token = generateToken(
      { id:  account._id, role: accountType },
      rememberMe === true || rememberMe === 'true'
    );

    res.status(200).json({
      success:  true,
      message: 'Login successful!',
      data: {
        token,
        accountType,
        user:  {
          id:  account._id,
          email: account. email,
          name: accountType === 'user' ? account.fullName : account.adminFullName,
          organizationName: accountType === 'organization' ? account.organizationName : undefined,
          role:  accountType,
          avatar: account.avatar || account.logo
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Forgot password - send reset code
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    // Check in users first
    let account = await User. findOne({ email });
    let accountType = 'user';

    // If not found in users, check organizations
    if (!account) {
      account = await Organization.findOne({ email });
      accountType = 'organization';
    }

    if (!account) {
      // Don't reveal if account exists or not for security
      return res. status(200).json({
        success: true,
        message:  'If an account with this email exists, a reset code has been sent.'
      });
    }

    // Generate reset code
    const resetCode = account. generateResetPasswordCode();
    await account.save();

    // Send reset email
    try {
      const name = accountType === 'user' ?  account.fullName :  account.adminFullName;
      await sendPasswordResetEmail(email, name, resetCode);
    } catch (emailError) {
      console. error('Email sending failed:', emailError);
      return res.status(500).json({
        success: false,
        message: 'Failed to send reset email. Please try again.'
      });
    }

    res. status(200).json({
      success:  true,
      message: 'Password reset code has been sent to your email.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify reset code (optional step to check code before reset)
 * @route   POST /api/auth/verify-reset-code
 * @access  Public
 */
const verifyResetCode = async (req, res, next) => {
  try {
    const { email, code } = req.body;

    // Check in users first
    let account = await User.findOne({ email });

    // If not found in users, check organizations
    if (!account) {
      account = await Organization.findOne({ email });
    }

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    // Check reset code
    if (account.resetPasswordCode !== code) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reset code'
      });
    }

    // Check if code expired
    if (new Date() > account.resetPasswordExpiry) {
      return res.status(400).json({
        success: false,
        message: 'Reset code has expired. Please request a new one.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Reset code verified successfully.  You can now reset your password.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reset password with code
 * @route   POST /api/auth/reset-password
 * @access  Public
 */
const resetPassword = async (req, res, next) => {
  try {
    const { email, code, password } = req.body;

    // Check in users first
    let account = await User.findOne({ email });
    let accountType = 'user';

    // If not found in users, check organizations
    if (!account) {
      account = await Organization.findOne({ email });
      accountType = 'organization';
    }

    if (! account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    // Check reset code
    if (account.resetPasswordCode !== code) {
      return res.status(400).json({
        success: false,
        message:  'Invalid reset code'
      });
    }

    // Check if code expired
    if (new Date() > account.resetPasswordExpiry) {
      return res. status(400).json({
        success:  false,
        message: 'Reset code has expired. Please request a new one.'
      });
    }

    // Update password
    account. password = password;
    account.resetPasswordCode = null;
    account.resetPasswordExpiry = null;
    await account. save();

    res.status(200).json({
      success: true,
      message: 'Password reset successful!  You can now login with your new password.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Resend verification or reset code
 * @route   POST /api/auth/resend-code
 * @access  Public
 */
const resendCode = async (req, res, next) => {
  try {
    const { email, type = 'verification' } = req.body;

    // Check in users first
    let account = await User. findOne({ email });
    let accountType = 'user';

    // If not found in users, check organizations
    if (! account) {
      account = await Organization. findOne({ email });
      accountType = 'organization';
    }

    if (!account) {
      return res.status(404).json({
        success: false,
        message:  'Account not found'
      });
    }

    const name = accountType === 'user' ? account.fullName : account.adminFullName;

    if (type === 'verification') {
      // Check if already verified
      if (account.isEmailVerified) {
        return res.status(400).json({
          success: false,
          message: 'Email is already verified'
        });
      }

      // Generate new verification code
      const verificationCode = account.generateVerificationCode();
      await account.save();

      // Send email
      await sendVerificationEmail(email, name, verificationCode);

      res.status(200).json({
        success: true,
        message: 'Verification code has been resent to your email.'
      });
    } else if (type === 'reset') {
      // Generate new reset code
      const resetCode = account. generateResetPasswordCode();
      await account.save();

      // Send email
      await sendPasswordResetEmail(email, name, resetCode);

      res.status(200).json({
        success:  true,
        message: 'Password reset code has been resent to your email.'
      });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid code type'
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const accountType = req.user.role;

    res.status(200).json({
      success: true,
      data: {
        accountType,
        user: {
          id: req.user._id,
          email: req.user. email,
          name: accountType === 'user' ? req.user.fullName : req.user.adminFullName,
          organizationName: accountType === 'organization' ? req.user. organizationName : undefined,
          role:  accountType,
          avatar: req.user.avatar || req. user.logo,
          isEmailVerified: req.user.isEmailVerified
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Google OAuth callback handler
 * @route   GET /api/auth/google/callback
 * @access  Public
 */
const googleCallback = async (req, res, next) => {
  try {
    const userData = req.user;

    // If new organization, redirect to complete registration
    if (userData.isNew && userData.role === 'organization') {
      // Encode user data to pass to frontend
      const encodedData = Buffer.from(JSON. stringify({
        googleId: userData.googleId,
        email: userData.email,
        fullName: userData.fullName,
        avatar: userData.avatar
      })).toString('base64');

      return res.redirect(
        `${process.env. FRONTEND_URL}/register/organization?google=${encodedData}`
      );
    }

    // Generate token for existing user/org
    const token = generateToken(
      { id: userData._id, role: userData.role },
      true // Remember me for OAuth
    );

    // Redirect to frontend with token
    res.redirect(`${process.env. FRONTEND_URL}/auth/callback?token=${token}&role=${userData.role}`);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Complete Google OAuth registration for organization
 * @route   POST /api/auth/google/complete-organization
 * @access  Public
 */
const completeGoogleOrganization = async (req, res, next) => {
  try {
    const {
      googleId,
      email,
      fullName,
      avatar,
      organizationName,
      organizationType,
      termsAccepted
    } = req. body;

    // Check if organization already exists
    const existingOrg = await Organization.findOne({ 
      $or:  [{ email }, { googleId }] 
    });
    
    if (existingOrg) {
      return res. status(400).json({
        success:  false,
        message: 'Organization already exists'
      });
    }

    // Create organization
    const organization = await Organization.create({
      organizationName,
      organizationType,
      adminFullName: fullName,
      email,
      googleId,
      logo: avatar,
      isEmailVerified: true, // Google emails are verified
      termsAccepted: termsAccepted === 'true' || termsAccepted === true,
      termsAcceptedAt: new Date()
    });

    // Generate token
    const token = generateToken(
      { id: organization._id, role: 'organization' },
      true
    );

    res.status(201).json({
      success: true,
      message: 'Organization registration complete! ',
      data:  {
        token,
        accountType: 'organization',
        user: {
          id: organization._id,
          email:  organization.email,
          name: organization.adminFullName,
          organizationName: organization.organizationName,
          role: 'organization',
          avatar: organization.logo
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};