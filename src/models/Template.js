const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required:  [true, 'Template name is required'],
    trim: true
  },
  description: {
    type: String,
    default: null
  },
  
  // Preview image URL
  previewImage: {
    type: String,
    required: [true, 'Preview image is required']
  },
  
  // Template configuration (colors, layout, etc.)
  config: {
    primaryColor: {
      type: String,
      default: '#1a56db'
    },
    secondaryColor: {
      type:  String,
      default: '#ffffff'
    },
    fontFamily: {
      type: String,
      default: 'serif'
    },
    layout: {
      type: String,
      enum: ['classic', 'modern', 'elegant', 'minimal'],
      default: 'classic'
    }
  },
  
  // For both platform and org certificates or specific
  applicableTo: {
    type: String,
    enum: ['all', 'platform', 'organization'],
    default: 'all'
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Order for display
  sortOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

templateSchema.index({ isActive: 1, sortOrder: 1 });

module.exports = mongoose.model('Template', templateSchema);