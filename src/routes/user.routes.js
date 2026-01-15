const express = require('express');
const router = express.Router();

// Controllers
const {
  getDashboardStats,
  getCertificateQRViews,
  getRecentActivities,
  getEarnedCertificates,
  getCertificateById,
  getTemplates,
  downloadCertificate,
  shareCertificate
} = require('../controllers/user.controller');

// Validators
const {
  certificatesQueryValidator,
  activitiesQueryValidator,
  certificateIdValidator
} = require('../validators/user.validator');

// Middleware
const validate = require('../middlewares/validate.middleware');
const { protect, authorize, requireVerified } = require('../middlewares/auth.middleware');

// All routes require authentication as a user
router.use(protect);
router.use(authorize('user', 'admin'));

// ================== Dashboard Routes ==================

// Get dashboard stats
router.get('/dashboard/stats', getDashboardStats);

// ================== Certificate Routes ==================

// Get certificate QR views
router.get(
  '/certificates/qr-views',
  certificatesQueryValidator,
  validate,
  getCertificateQRViews
);

// Get all earned certificates
router.get(
  '/certificates',
  certificatesQueryValidator,
  validate,
  getEarnedCertificates
);

// Get available templates
router.get('/templates', getTemplates);

// Get single certificate
router.get(
  '/certificates/:id',
  certificateIdValidator,
  validate,
  getCertificateById
);

// Download certificate with template
router.get(
  '/certificates/:id/download',
  certificateIdValidator,
  validate,
  downloadCertificate
);

// Share certificate
router. post(
  '/certificates/:id/share',
  certificateIdValidator,
  validate,
  shareCertificate
);

// ================== Activity Routes ==================

// Get recent activities
router. get(
  '/activities',
  activitiesQueryValidator,
  validate,
  getRecentActivities
);

module.exports = router;