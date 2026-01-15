const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const certificateSchema = new mongoose.Schema({
  userId: {
    type: mongoose. Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    required: true
  },
  
  // Unique certificate identifier for QR/verification
  certificateCode: {
    type: String,
    unique: true,
    default: () => `CERT-${uuidv4().slice(0, 8).toUpperCase()}`
  },
  
  // QR Code data URL
  qrCode: {
    type: String,
    default: null
  },
  
  // Certificate details
  recipientName: {
    type:  String,
    required: true
  },
  skillName: {
    type: String,
    required: true
  },
  
  dateOfIssue: {
    type: Date,
    default: Date.now
  },
  
  // Score achieved in test
  score: {
    type: Number,
    required: true
  },
  
  // Stats
  totalViews: {
    type: Number,
    default: 0
  },
  totalShares: {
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
  revokedReason: {
    type: String,
    default:  null
  },
  
  // Type identifier
  certificateType: {
    type:  String,
    default: 'platform',
    immutable: true
  }
}, {
  timestamps: true
});

// Indexes (removed duplicate certificateCode index since unique: true already creates one)
certificateSchema.index({ userId: 1 });
certificateSchema.index({ status: 1 });

module.exports = mongoose.model('Certificate', certificateSchema);