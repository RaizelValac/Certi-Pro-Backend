const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const orgCertificateSchema = new mongoose.Schema({
  organizationId: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  userId: {
    type: mongoose. Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  // Unique certificate identifier for QR/verification
  certificateCode: {
    type: String,
    unique: true,
    default: () => `ORG-${uuidv4().slice(0, 8).toUpperCase()}`
  },
  
  // QR Code data URL
  qrCode:  {
    type: String,
    default: null
  },
  
  // Certificate details
  certificateName: {
    type:  String,
    required: [true, 'Certificate name is required']
  },
  recipientName: {
    type:  String,
    required: [true, 'Recipient name is required']
  },
  recipientEmail: {
    type:  String,
    required: [true, 'Recipient email is required'],
    lowercase: true,
    trim: true
  },
  
  // Optional description/achievement
  description: {
    type: String,
    default: null
  },
  
  dateOfIssue: {
    type: Date,
    default:  Date.now
  },
  
  // Level/category
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default:  'Beginner'
  },
  
  // Stats
  totalViews: {
    type: Number,
    default: 0
  },
  
  // Status
  status: {
    type: String,
    enum: ['active', 'revoked'],
    default: 'active'
  },
  revokedAt: {
    type: Date,
    default: null
  },
  revokedReason:  {
    type: String,
    default: null
  },
  
  // Claim status (user linking)
  isClaimed: {
    type:  Boolean,
    default: false
  },
  claimedAt: {
    type: Date,
    default: null
  },
  
  // Type identifier
  certificateType:  {
    type: String,
    default: 'organization',
    immutable: true
  }
}, {
  timestamps: true
});

// Indexes (removed duplicate certificateCode index since unique:true already creates one)
orgCertificateSchema.index({ organizationId: 1 });
orgCertificateSchema. index({ userId: 1 });
orgCertificateSchema.index({ recipientEmail: 1 });
orgCertificateSchema.index({ status: 1 });

module.exports = mongoose.model('OrgCertificate', orgCertificateSchema);