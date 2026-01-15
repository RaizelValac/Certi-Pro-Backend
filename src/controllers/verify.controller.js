const Certificate = require('../models/Certificate');
const OrgCertificate = require('../models/OrgCertificate');
const User = require('../models/User');
const Organization = require('../models/Organization');

/**
 * @desc    Verify certificate by code (QR scan result)
 * @route   GET /api/verify/: certificateCode
 * @access  Public
 */
const verifyCertificate = async (req, res, next) => {
  try {
    const { certificateCode } = req.params;

    // Determine certificate type from code prefix
    const isOrgCertificate = certificateCode.startsWith('ORG-');

    let certificate;
    let certificateData;

    if (isOrgCertificate) {
      // Find organization certificate
      certificate = await OrgCertificate.findOne({ certificateCode })
        .populate('organizationId', 'organizationName logo organizationType email')
        .populate('userId', 'fullName email avatar')
        .lean();

      if (!certificate) {
        return res.status(404).json({
          success: false,
          message: 'Certificate not found',
          data: {
            isValid: false,
            reason: 'not_found'
          }
        });
      }

      // Increment view count
      await OrgCertificate.findByIdAndUpdate(certificate._id, {
        $inc: { totalViews: 1 }
      });

      // Format response
      certificateData = {
        isValid: certificate.status === 'active',
        certificateType: 'organization',
        certificateCode: certificate.certificateCode,
        status: certificate.status,
        
        // Certificate details
        certificate: {
          name: certificate.certificateName,
          description: certificate.description || null,
          level: certificate.level,
          dateOfIssue: certificate.dateOfIssue,
          totalViews: certificate.totalViews + 1
        },
        
        // Recipient details
        recipient: {
          name: certificate. recipientName,
          email:  certificate.recipientEmail,
          avatar: certificate.userId?. avatar || null,
          isClaimed: certificate.isClaimed,
          claimedAt: certificate.claimedAt
        },
        
        // Issuer details
        issuer:  {
          type: 'organization',
          name: certificate.organizationId?.organizationName || 'Unknown Organization',
          logo: certificate.organizationId?.logo || null,
          organizationType: certificate.organizationId?.organizationType || null,
          email: certificate.organizationId?.email || null
        },
        
        // Revocation info (if revoked)
        revocation: certificate.status === 'revoked' ? {
          revokedAt: certificate.revokedAt,
          reason: certificate.revokedReason || 'No reason provided'
        } : null
      };

    } else {
      // Find platform certificate
      certificate = await Certificate. findOne({ certificateCode })
        .populate('skillId', 'name category description difficulty')
        .populate('userId', 'fullName email avatar')
        .lean();

      if (!certificate) {
        return res. status(404).json({
          success: false,
          message:  'Certificate not found',
          data: {
            isValid:  false,
            reason: 'not_found'
          }
        });
      }

      // Increment view count
      await Certificate.findByIdAndUpdate(certificate._id, {
        $inc: { totalViews: 1 }
      });

      // Format response
      certificateData = {
        isValid: certificate. status === 'active',
        certificateType: 'platform',
        certificateCode: certificate. certificateCode,
        status:  certificate.status,
        
        // Certificate details
        certificate: {
          name: certificate.skillName,
          skill: {
            name: certificate.skillId?.name || certificate.skillName,
            category: certificate.skillId?.category || 'General',
            description: certificate.skillId?.description || null,
            difficulty: certificate.skillId?.difficulty || null
          },
          score: certificate.score,
          dateOfIssue: certificate.dateOfIssue,
          totalViews: certificate.totalViews + 1
        },
        
        // Recipient details
        recipient: {
          name: certificate.recipientName,
          avatar: certificate.userId?.avatar || null
        },
        
        // Issuer details
        issuer:  {
          type: 'platform',
          name: 'Certi-Pro',
          logo: null,
          description: 'Official Certi-Pro Skill Certification'
        },
        
        // Revocation info (if revoked)
        revocation: certificate. status === 'revoked' ?  {
          revokedAt:  certificate.revokedAt,
          reason: certificate.revokedReason || 'No reason provided'
        } : null
      };
    }

    res.status(200).json({
      success: true,
      message: certificateData. isValid 
        ? 'Certificate is valid and verified' 
        : 'Certificate has been revoked',
      data: certificateData
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get certificate for display (styled view)
 * @route   GET /api/verify/: certificateCode/display
 * @access  Public
 */
const getCertificateDisplay = async (req, res, next) => {
  try {
    const { certificateCode } = req.params;
    const { templateId } = req.query;

    const isOrgCertificate = certificateCode.startsWith('ORG-');

    let certificate;
    let displayData;

    if (isOrgCertificate) {
      certificate = await OrgCertificate.findOne({ certificateCode })
        .populate('organizationId', 'organizationName logo')
        .lean();

      if (!certificate) {
        return res.status(404).json({
          success: false,
          message: 'Certificate not found'
        });
      }

      displayData = {
        certificateCode: certificate.certificateCode,
        type: 'organization',
        status: certificate.status,
        recipientName: certificate.recipientName,
        certificateName: certificate.certificateName,
        description: certificate.description,
        level: certificate.level,
        dateOfIssue: certificate.dateOfIssue,
        qrCode: certificate.qrCode,
        issuer: {
          name: certificate. organizationId?.organizationName || 'Unknown',
          logo: certificate.organizationId?.logo || null
        }
      };

    } else {
      certificate = await Certificate.findOne({ certificateCode })
        .populate('skillId', 'name category')
        .lean();

      if (!certificate) {
        return res.status(404).json({
          success: false,
          message: 'Certificate not found'
        });
      }

      displayData = {
        certificateCode: certificate.certificateCode,
        type: 'platform',
        status: certificate.status,
        recipientName: certificate.recipientName,
        certificateName: certificate.skillName,
        category: certificate.skillId?.category || 'General',
        score: certificate.score,
        dateOfIssue: certificate.dateOfIssue,
        qrCode: certificate.qrCode,
        issuer: {
          name: 'Certi-Pro',
          logo: null
        }
      };
    }

    // Get template if specified
    let template = null;
    if (templateId) {
      const Template = require('../models/Template');
      template = await Template.findById(templateId).lean();
    }

    res.status(200).json({
      success: true,
      data: {
        certificate: displayData,
        template: template ? {
          id: template._id,
          name: template.name,
          config: template.config
        } : null
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Quick verify (just check validity)
 * @route   GET /api/verify/: certificateCode/quick
 * @access  Public
 */
const quickVerify = async (req, res, next) => {
  try {
    const { certificateCode } = req.params;

    const isOrgCertificate = certificateCode.startsWith('ORG-');

    let certificate;

    if (isOrgCertificate) {
      certificate = await OrgCertificate. findOne({ certificateCode })
        .select('status certificateName recipientName')
        .lean();
    } else {
      certificate = await Certificate.findOne({ certificateCode })
        .select('status skillName recipientName')
        .lean();
    }

    if (!certificate) {
      return res.status(404).json({
        success: false,
        data: {
          isValid: false,
          exists: false
        }
      });
    }

    res.status(200).json({
      success: true,
      data: {
        isValid: certificate.status === 'active',
        exists: true,
        status: certificate.status,
        certificateName: certificate.certificateName || certificate.skillName,
        recipientName: certificate.recipientName
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  verifyCertificate,
  getCertificateDisplay,
  quickVerify
};