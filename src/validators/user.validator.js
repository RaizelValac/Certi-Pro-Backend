const { query, param } = require('express-validator');

const paginationValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
];

const certificatesQueryValidator = [
  ... paginationValidator,
  
  query('sort')
    .optional()
    .isIn(['earliest', 'latest', 'most_views', 'least_views'])
    .withMessage('Invalid sort option'),
  
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query too long')
];

const activitiesQueryValidator = [
  ...paginationValidator,
  
  query('filter')
    .optional()
    .isIn(['all', 'test_passed', 'test_attempted', 'certificate_earned', 'org_certificate_received'])
    .withMessage('Invalid filter option'),
  
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query too long')
];

const certificateIdValidator = [
  param('id')
    .notEmpty().withMessage('Certificate ID is required')
    .isMongoId().withMessage('Invalid certificate ID')
];

const templateIdValidator = [
  param('templateId')
    .notEmpty().withMessage('Template ID is required')
    .isMongoId().withMessage('Invalid template ID')
];

module.exports = {
  paginationValidator,
  certificatesQueryValidator,
  activitiesQueryValidator,
  certificateIdValidator,
  templateIdValidator
};