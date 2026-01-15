const express = require('express');
const router = express.Router();

// Controllers
const {
  verifyCertificate,
  getCertificateDisplay,
  quickVerify
} = require('../controllers/verify.controller');

// ================== Public Verification Routes ==================

// Quick verify (just check validity)
router.get('/:certificateCode/quick', quickVerify);

// Get certificate for styled display
router.get('/:certificateCode/display', getCertificateDisplay);

// Full certificate verification (QR scan result)
router.get('/:certificateCode', verifyCertificate);

module.exports = router;