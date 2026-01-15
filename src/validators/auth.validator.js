const { body } = require('express-validator');

const registerUserValidator = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  
  body('confirmPassword')
    .notEmpty().withMessage('Confirm password is required')
    .custom((value, { req }) => {
      if (value !== req. body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  
  body('termsAccepted')
    .equals('true').withMessage('You must accept the terms and conditions')
];

const registerOrganizationValidator = [
  body('organizationName')
    .trim()
    .notEmpty().withMessage('Organization name is required')
    .isLength({ min:  2, max:  200 }).withMessage('Organization name must be between 2 and 200 characters'),
  
  body('organizationType')
    .notEmpty().withMessage('Organization type is required')
    .isIn(['Educational Institution', 'Company/Corporate', 'Non-Profit', 'Government', 'Other'])
    .withMessage('Invalid organization type'),
  
  body('adminFullName')
    .trim()
    .notEmpty().withMessage('Admin full name is required')
    .isLength({ min:  2, max:  100 }).withMessage('Admin name must be between 2 and 100 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  
  body('confirmPassword')
    .notEmpty().withMessage('Confirm password is required')
    .custom((value, { req }) => {
      if (value !== req.body. password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  
  body('termsAccepted')
    .equals('true').withMessage('You must accept the terms and conditions')
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
];

const verifyEmailValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('code')
    .trim()
    .notEmpty().withMessage('Verification code is required')
    .isLength({ min: 6, max: 6 }).withMessage('Verification code must be 6 digits')
    .isNumeric().withMessage('Verification code must contain only numbers')
];

const forgotPasswordValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail()
];

const verifyResetCodeValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('code')
    .trim()
    .notEmpty().withMessage('Reset code is required')
    .isLength({ min: 6, max: 6 }).withMessage('Reset code must be 6 digits')
    .isNumeric().withMessage('Reset code must contain only numbers')
];

const resetPasswordValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('code')
    .trim()
    .notEmpty().withMessage('Reset code is required')
    .isLength({ min: 6, max: 6 }).withMessage('Reset code must be 6 digits'),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  
  body('confirmPassword')
    .notEmpty().withMessage('Confirm password is required')
    .custom((value, { req }) => {
      if (value !== req. body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    })
];

const resendCodeValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('type')
    .optional()
    .isIn(['verification', 'reset']).withMessage('Invalid code type')
];

module.exports = {
  registerUserValidator,
  registerOrganizationValidator,
  loginValidator,
  verifyEmailValidator,
  forgotPasswordValidator,
  verifyResetCodeValidator,
  resetPasswordValidator,
  resendCodeValidator
};