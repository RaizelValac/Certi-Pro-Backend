const mongoose = require('mongoose');

const activitySchema = new mongoose. Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required:  true
  },
  
  type: {
    type: String,
    required: true,
    enum: [
      'test_passed',
      'test_attempted',
      'certificate_earned',
      'org_certificate_received',
      'certificate_shared',
      'certificate_viewed'
    ]
  },
  
  // Reference to related entity
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    default: null
  },
  certificateId: {
    type:  mongoose.Schema.Types.ObjectId,
    refPath: 'certificateModel',
    default: null
  },
  certificateModel: {
    type: String,
    enum: ['Certificate', 'OrgCertificate'],
    default: 'Certificate'
  },
  
  // Activity details
  title: {
    type: String,
    required:  true
  },
  description:  {
    type: String,
    default: null
  },
  
  // Additional data (score, etc.)
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Index for efficient queries
activitySchema.index({ userId: 1, createdAt: -1 });
activitySchema.index({ type: 1 });

module.exports = mongoose. model('Activity', activitySchema);