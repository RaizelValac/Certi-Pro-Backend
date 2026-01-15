const express = require('express');
const router = express.Router();

// Controllers
const {
  getAllSkills,
  getTrendingSkills,
  getSkillById,
  getCategories,
  canAttemptSkill,
  getSkillProgress
} = require('../controllers/skill.controller');

// Validators
const {
  skillsQueryValidator,
  skillIdValidator
} = require('../validators/skill.validator');

// Middleware
const validate = require('../middlewares/validate.middleware');
const { protect, authorize } = require('../middlewares/auth.middleware');

// ================== Public Routes ==================

// Get all skill categories
router.get('/categories', getCategories);

// Get trending skills (for dashboard)
router.get('/trending', getTrendingSkills);

// Get all skills (with filters & pagination)
router.get(
  '/',
  skillsQueryValidator,
  validate,
  getAllSkills
);

// Get single skill by ID
router.get(
  '/:id',
  skillIdValidator,
  validate,
  getSkillById
);

// ================== Protected Routes (User) ==================

// Check if user can attempt skill (cooldown check)
router.get(
  '/:id/can-attempt',
  protect,
  authorize('user', 'admin'),
  skillIdValidator,
  validate,
  canAttemptSkill
);

// Get user's progress for a skill
router.get(
  '/:id/progress',
  protect,
  authorize('user', 'admin'),
  skillIdValidator,
  validate,
  getSkillProgress
);

module.exports = router;