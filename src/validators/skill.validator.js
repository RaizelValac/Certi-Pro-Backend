const { query, param } = require('express-validator');

const skillsQueryValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  
  query('category')
    .optional()
    .isIn([
      'Programming',
      'Data Structures & Algorithms',
      'Computer Science Fundamentals',
      'Web Development',
      'Database',
      'Cloud Computing',
      'Cybersecurity',
      'Data Science',
      'Other'
    ])
    .withMessage('Invalid category'),
  
  query('difficulty')
    .optional()
    .isIn(['Beginner', 'Intermediate', 'Advanced'])
    .withMessage('Invalid difficulty level'),
  
  query('period')
    .optional()
    .isIn(['all', '2m', '6m', '1y'])
    .withMessage('Invalid period filter'),
  
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query too long'),
  
  query('sort')
    .optional()
    .isIn(['trending', 'name', 'newest', 'most_passed'])
    .withMessage('Invalid sort option')
];

const skillIdValidator = [
  param('id')
    .notEmpty().withMessage('Skill ID is required')
    .isMongoId().withMessage('Invalid skill ID')
];

module.exports = {
  skillsQueryValidator,
  skillIdValidator
};