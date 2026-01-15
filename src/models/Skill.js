const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Programming',
      'Data Structures & Algorithms',
      'Computer Science Fundamentals',
      'Web Development',
      'Database',
      'Cloud Computing',
      'Cybersecurity',
      'Data Science',
      'Other'
    ]
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  
  // For trending calculation
  totalAttempts: {
    type:  Number,
    default: 0
  },
  totalPasses: {
    type: Number,
    default: 0
  },
  trendingScore: {
    type: Number,
    default: 0
  },
  
  // Test configuration (for future test-taking feature)
  passingPercentage: {
    type:  Number,
    default: 70,
    min: 0,
    max: 100
  },
  cooldownWeeks: {
    type: Number,
    default: 2 // Weeks before user can retake
  },
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for trending sort
skillSchema.index({ trendingScore: -1 });
skillSchema.index({ category: 1 });

module.exports = mongoose.model('Skill', skillSchema);