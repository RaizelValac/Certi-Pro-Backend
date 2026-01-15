const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const organizationSchema = new mongoose.Schema({
  organizationName: {
    type:  String,
    required: [true, 'Organization name is required'],
    trim: true,
    maxlength: [200, 'Organization name cannot exceed 200 characters']
  },
  organizationType: {
    type: String,
    required: [true, 'Organization type is required'],
    enum: [
      'Educational Institution',
      'Company/Corporate',
      'Non-Profit',
      'Government',
      'Other'
    ]
  },
  adminFullName: {
    type: String,
    required: [true, 'Admin full name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    default: 'organization',
    immutable: true
  },
  logo: {
    type: String,
    default: null
  },
  
  // Google OAuth
  googleId: {
    type: String,
    default: null
  },
  
  // Email Verification
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  verificationCode: {
    type: String,
    default: null
  },
  verificationCodeExpiry: {
    type:  Date,
    default: null
  },
  
  // Password Reset
  resetPasswordCode: {
    type: String,
    default: null
  },
  resetPasswordExpiry: {
    type: Date,
    default:  null
  },
  
  // Terms acceptance
  termsAccepted: {
    type:  Boolean,
    default: false
  },
  termsAcceptedAt: {
    type:  Date,
    default: null
  },
  
  // Stats (will be calculated/updated)
  totalCertificatesIssued: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Hash password before saving
organizationSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
organizationSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate 6-digit verification code
organizationSchema.methods.generateVerificationCode = function() {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  this.verificationCode = code;
  this.verificationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  return code;
};

// Generate password reset code
organizationSchema.methods.generateResetPasswordCode = function() {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  this.resetPasswordCode = code;
  this.resetPasswordExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  return code;
};

module.exports = mongoose.model('Organization', organizationSchema);