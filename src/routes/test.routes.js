const express = require('express');
const router = express.Router();

// Controllers
const {
  getTestStatus,
  startTest,
  getTestSession,
  saveAnswer,
  submitTest,
  getTestHistory
} = require('../controllers/test.controller');

// Middleware
const { protect, authorize } = require('../middlewares/auth.middleware');

// All routes require authentication
router.use(protect);
router.use(authorize('user', 'admin'));

// ================== Test Status & Eligibility ==================

// Check if user can take test (cooldown check, already certified, etc.)
router.get('/:skillId/status', getTestStatus);

// Get user's test history for a skill
router.get('/: skillId/history', getTestHistory);

// ================== Test Flow ==================

// Start a new test
router.post('/:skillId/start', startTest);

// Get ongoing test session
router.get('/session/:sessionId', getTestSession);

// Save answer for a question (auto-save)
router.post('/session/:sessionId/answer', saveAnswer);

// Submit test and get results
router.post('/session/:sessionId/submit', submitTest);

module.exports = router;