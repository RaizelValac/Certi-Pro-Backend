const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Organization = require('../models/Organization');

/**
 * Protect routes - verify JWT token
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in header
    if (req.headers. authorization && req.headers.authorization. startsWith('Bearer')) {
      token = req.headers.authorization. split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user/organization based on role
    if (decoded.role === 'organization') {
      const organization = await Organization.findById(decoded.id);
      if (!organization) {
        return res.status(401).json({
          success: false,
          message: 'Organization not found'
        });
      }
      req.user = organization;
      req.user.role = 'organization';
    } else {
      const user = await User. findById(decoded.id);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }
      req.user = user;
    }

    next();
  } catch (error) {
    console.error('Auth middleware error:', error. message);
    return res.status(401).json({
      success: false,
      message: 'Not authorized, token invalid'
    });
  }
};

/**
 * Restrict to specific roles
 * @param  {... string} roles - Allowed roles
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};

/**
 * Check if email is verified
 */
const requireVerified = (req, res, next) => {
  if (!req.user. isEmailVerified) {
    return res.status(403).json({
      success: false,
      message: 'Please verify your email first'
    });
  }
  next();
};

module.exports = {
  protect,
  authorize,
  requireVerified
};