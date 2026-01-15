const templates = [
  {
    name: 'Classic Blue',
    description: 'A traditional certificate design with elegant blue borders and classic typography.',
    previewImage: '/templates/classic-blue-preview.png',
    config: {
      primaryColor: '#1a56db',
      secondaryColor:  '#ffffff',
      accentColor: '#dbeafe',
      fontFamily: 'serif',
      layout: 'classic',
      borderStyle: 'double',
      borderWidth: '8px'
    },
    applicableTo: 'all',
    isActive: true,
    sortOrder: 1
  },
  {
    name: 'Modern Minimal',
    description: 'Clean and contemporary design with minimalist aesthetics and bold typography.',
    previewImage: '/templates/modern-minimal-preview.png',
    config: {
      primaryColor: '#111827',
      secondaryColor:  '#ffffff',
      accentColor: '#f3f4f6',
      fontFamily: 'sans-serif',
      layout: 'minimal',
      borderStyle: 'none',
      borderWidth: '0'
    },
    applicableTo: 'all',
    isActive: true,
    sortOrder: 2
  },
  {
    name: 'Elegant Gold',
    description: 'Luxurious design featuring gold accents and sophisticated ornamental elements.',
    previewImage: '/templates/elegant-gold-preview.png',
    config: {
      primaryColor: '#92400e',
      secondaryColor: '#fffbeb',
      accentColor: '#fbbf24',
      fontFamily:  'serif',
      layout:  'elegant',
      borderStyle: 'ornamental',
      borderWidth: '12px'
    },
    applicableTo: 'all',
    isActive: true,
    sortOrder: 3
  },
  {
    name: 'Tech Dark',
    description: 'Modern dark-themed design perfect for technology and programming certifications.',
    previewImage: '/templates/tech-dark-preview.png',
    config: {
      primaryColor: '#10b981',
      secondaryColor: '#111827',
      accentColor:  '#1f2937',
      fontFamily:  'monospace',
      layout: 'modern',
      borderStyle: 'solid',
      borderWidth: '2px'
    },
    applicableTo: 'platform',
    isActive: true,
    sortOrder: 4
  },
  {
    name: 'Professional Gray',
    description: 'Corporate-style design suitable for professional and business certifications.',
    previewImage: '/templates/professional-gray-preview.png',
    config: {
      primaryColor: '#374151',
      secondaryColor:  '#ffffff',
      accentColor: '#e5e7eb',
      fontFamily: 'sans-serif',
      layout: 'classic',
      borderStyle: 'solid',
      borderWidth: '4px'
    },
    applicableTo: 'all',
    isActive: true,
    sortOrder: 5
  },
  {
    name: 'Vibrant Gradient',
    description: 'Eye-catching design with modern gradient backgrounds and vibrant colors.',
    previewImage: '/templates/vibrant-gradient-preview.png',
    config: {
      primaryColor: '#7c3aed',
      secondaryColor: '#ffffff',
      accentColor: '#8b5cf6',
      gradientStart: '#7c3aed',
      gradientEnd: '#2563eb',
      fontFamily:  'sans-serif',
      layout: 'modern',
      borderStyle: 'none',
      borderWidth: '0'
    },
    applicableTo: 'all',
    isActive: true,
    sortOrder: 6
  }
];

module.exports = templates;