const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    required: true
  },
  
  questionText: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  
  // Multiple choice options
  options: [{
    optionId: {
      type: String,
      required: true,
      enum: ['A', 'B', 'C', 'D']
    },
    optionText: {
      type:  String,
      required: true,
      trim: true
    }
  }],
  
  // Correct answer
  correctAnswer: {
    type: String,
    required: true,
    enum: ['A', 'B', 'C', 'D']
  },
  
  // Points for this question
  points: {
    type: Number,
    default:  1
  },
  
  // Difficulty of this specific question
  difficulty: {
    type: String,
    enum:  ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  
  // Explanation shown after test
  explanation: {
    type: String,
    default: null
  },
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
questionSchema.index({ skillId: 1, isActive: 1 });
questionSchema.index({ skillId: 1, difficulty: 1 });

module.exports = mongoose.model('Question', questionSchema);