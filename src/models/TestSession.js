const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const testSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    unique: true,  // This already creates an index
    default: () => `TEST-${uuidv4().slice(0, 12).toUpperCase()}`
  },
  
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
  
  questions: [{
    questionId: {
      type: mongoose. Schema.Types.ObjectId,
      ref: 'Question'
    },
    userAnswer: {
      type: String,
      enum: ['A', 'B', 'C', 'D', null],
      default: null
    },
    isCorrect: {
      type:  Boolean,
      default: null
    }
  }],
  
  totalQuestions: {
    type:  Number,
    required: true
  },
  
  passingPercentage: {
    type:  Number,
    required: true
  },
  
  timeLimit: {
    type: Number,
    default: 30
  },
  
  startedAt: {
    type: Date,
    default: Date.now
  },
  
  expiresAt: {
    type: Date,
    required: true
  },
  
  submittedAt: {
    type: Date,
    default: null
  },
  
  score: {
    type: Number,
    default: null
  },
  
  correctAnswers: {
    type:  Number,
    default: null
  },
  
  wrongAnswers: {
    type:  Number,
    default: null
  },
  
  passed: {
    type: Boolean,
    default: null
  },
  
  certificateId: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: 'Certificate',
    default: null
  },
  
  status: {
    type: String,
    enum: ['in_progress', 'submitted', 'expired', 'abandoned'],
    default: 'in_progress'
  }
}, {
  timestamps: true
});

// Indexes - REMOVED sessionId since unique: true already creates index
testSessionSchema.index({ userId: 1, skillId: 1 });
testSessionSchema. index({ status: 1 });
testSessionSchema.index({ expiresAt: 1 });

module.exports = mongoose.model('TestSession', testSessionSchema);