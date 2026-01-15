const User = require('../models/User');
const Certificate = require('../models/Certificate');
const OrgCertificate = require('../models/OrgCertificate');
const Activity = require('../models/Activity');
const Template = require('../models/Template');
const { paginate, paginationMeta, timeAgo } = require('../utils/helpers');

/**
 * @desc    Get user dashboard stats
 * @route   GET /api/user/dashboard/stats
 * @access  Private (User)
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Get platform certificates count
    const platformCertsCount = await Certificate.countDocuments({ 
      userId, 
      status: 'active' 
    });

    // Get organization certificates count (claimed by user)
    const orgCertsCount = await OrgCertificate.countDocuments({ 
      userId, 
      status: 'active' 
    });

    // Total certificates earned
    const certificatesEarned = platformCertsCount + orgCertsCount;

    // Get cleared tests count (from activities)
    const clearedTests = await Activity.countDocuments({
      userId,
      type: 'test_passed'
    });

    // Get total QR views across all certificates
    const platformCertsViews = await Certificate. aggregate([
      { $match:  { userId:  userId, status: 'active' } },
      { $group:  { _id: null, totalViews: { $sum: '$totalViews' } } }
    ]);

    const orgCertsViews = await OrgCertificate.aggregate([
      { $match: { userId: userId, status: 'active' } },
      { $group: { _id: null, totalViews: { $sum: '$totalViews' } } }
    ]);

    const totalQRViews = 
      (platformCertsViews[0]?.totalViews || 0) + 
      (orgCertsViews[0]?.totalViews || 0);

    res.status(200).json({
      success: true,
      data: {
        certificatesEarned,
        clearedTests,
        totalQRViews
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get certificate QR views (top viewed certificates)
 * @route   GET /api/user/certificates/qr-views
 * @access  Private (User)
 */
const getCertificateQRViews = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { sort = 'most_views', search } = req.query;
    const { skip, limit, page } = paginate(req. query. page, req.query.limit);

    // Build search filter
    const searchFilter = search 
      ? { $or: [
          { skillName: { $regex: search, $options: 'i' } },
          { certificateName: { $regex: search, $options: 'i' } }
        ]}
      : {};

    // Determine sort order
    const sortOrder = sort === 'least_views' ? 1 : -1;

    // Get platform certificates
    const platformCerts = await Certificate.find({
      userId,
      status: 'active',
      ...searchFilter
    })
    .select('skillName certificateCode qrCode dateOfIssue totalViews certificateType')
    .lean();

    // Get org certificates
    const orgCerts = await OrgCertificate. find({
      userId,
      status: 'active',
      ...(search ?  { certificateName: { $regex: search, $options: 'i' } } : {})
    })
    .populate('organizationId', 'organizationName')
    .select('certificateName certificateCode qrCode dateOfIssue totalViews certificateType organizationId')
    .lean();

    // Combine and format
    const allCertificates = [
      ...platformCerts. map(cert => ({
        id: cert._id,
        name: cert.skillName,
        certificateCode: cert.certificateCode,
        qrCode: cert.qrCode,
        dateOfIssue: cert.dateOfIssue,
        totalViews: cert.totalViews,
        type: 'platform',
        issuer: 'Certi-Pro'
      })),
      ...orgCerts.map(cert => ({
        id: cert._id,
        name: cert.certificateName,
        certificateCode: cert.certificateCode,
        qrCode: cert.qrCode,
        dateOfIssue: cert.dateOfIssue,
        totalViews: cert.totalViews,
        type: 'organization',
        issuer: cert.organizationId?. organizationName || 'Unknown'
      }))
    ];

    // Sort
    allCertificates.sort((a, b) => (b.totalViews - a.totalViews) * sortOrder);

    // Paginate
    const total = allCertificates.length;
    const paginatedCerts = allCertificates.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      data: {
        certificates: paginatedCerts,
        pagination: paginationMeta(total, page, limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's recent activities
 * @route   GET /api/user/activities
 * @access  Private (User)
 */
const getRecentActivities = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { filter = 'all', search } = req.query;
    const { skip, limit, page } = paginate(req.query. page, req.query.limit);

    // Build filter
    const matchFilter = { userId };
    
    if (filter !== 'all') {
      matchFilter.type = filter;
    }

    if (search) {
      matchFilter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Get total count
    const total = await Activity.countDocuments(matchFilter);

    // Get activities
    const activities = await Activity. find(matchFilter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('skillId', 'name')
      .lean();

    // Format activities
    const formattedActivities = activities.map(activity => ({
      id: activity._id,
      type: activity.type,
      title: activity.title,
      description: activity.description,
      skillName: activity.skillId?.name || null,
      metadata: activity.metadata,
      timeAgo: timeAgo(activity.createdAt),
      createdAt: activity.createdAt
    }));

    res.status(200).json({
      success: true,
      data:  {
        activities: formattedActivities,
        pagination: paginationMeta(total, page, limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's earned certificates
 * @route   GET /api/user/certificates
 * @access  Private (User)
 */
const getEarnedCertificates = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { sort = 'latest', search } = req.query;
    const { skip, limit, page } = paginate(req. query.page, req.query. limit);

    // Determine sort order
    const sortOrder = sort === 'earliest' ? 1 : -1;

    // Build search filter
    const searchFilter = search 
      ? { skillName: { $regex: search, $options: 'i' } }
      : {};

    // Get platform certificates
    const platformCerts = await Certificate.find({
      userId,
      status: 'active',
      ...searchFilter
    })
    .populate('skillId', 'name category')
    .select('skillName certificateCode qrCode dateOfIssue totalViews score certificateType')
    .lean();

    // Get org certificates
    const orgCerts = await OrgCertificate.find({
      userId,
      status: 'active',
      ...(search ? { certificateName: { $regex: search, $options: 'i' } } : {})
    })
    .populate('organizationId', 'organizationName logo')
    .select('certificateName certificateCode qrCode dateOfIssue totalViews level certificateType organizationId')
    .lean();

    // Combine and format
    const allCertificates = [
      ...platformCerts.map(cert => ({
        id: cert._id,
        name: cert.skillName,
        certificateCode: cert.certificateCode,
        qrCode: cert.qrCode,
        dateOfIssue: cert.dateOfIssue,
        totalViews: cert.totalViews,
        score: cert.score,
        type: 'platform',
        issuer: 'Certi-Pro',
        issuerLogo: null,
        category: cert.skillId?.category || 'General',
        level: null
      })),
      ...orgCerts.map(cert => ({
        id: cert._id,
        name: cert.certificateName,
        certificateCode: cert.certificateCode,
        qrCode: cert.qrCode,
        dateOfIssue: cert.dateOfIssue,
        totalViews: cert.totalViews,
        score: null,
        type: 'organization',
        issuer: cert. organizationId?.organizationName || 'Unknown',
        issuerLogo: cert.organizationId?.logo || null,
        category: null,
        level: cert.level
      }))
    ];

    // Sort by date
    allCertificates.sort((a, b) => 
      (new Date(b.dateOfIssue) - new Date(a.dateOfIssue)) * sortOrder
    );

    // Paginate
    const total = allCertificates.length;
    const paginatedCerts = allCertificates.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      data: {
        certificates: paginatedCerts,
        pagination: paginationMeta(total, page, limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single certificate details
 * @route   GET /api/user/certificates/:id
 * @access  Private (User)
 */
const getCertificateById = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { type = 'platform' } = req. query;

    let certificate;

    if (type === 'organization') {
      certificate = await OrgCertificate.findOne({ _id: id, userId })
        .populate('organizationId', 'organizationName logo email')
        .lean();

      if (!certificate) {
        return res.status(404).json({
          success: false,
          message: 'Certificate not found'
        });
      }

      certificate = {
        id: certificate._id,
        name: certificate.certificateName,
        recipientName: certificate.recipientName,
        certificateCode: certificate.certificateCode,
        qrCode: certificate.qrCode,
        dateOfIssue: certificate.dateOfIssue,
        totalViews: certificate.totalViews,
        level: certificate.level,
        description: certificate.description,
        type: 'organization',
        status: certificate.status,
        issuer: {
          name: certificate.organizationId?.organizationName,
          logo: certificate.organizationId?.logo,
          email: certificate.organizationId?.email
        }
      };
    } else {
      certificate = await Certificate.findOne({ _id: id, userId })
        .populate('skillId', 'name category description')
        .lean();

      if (!certificate) {
        return res.status(404).json({
          success: false,
          message: 'Certificate not found'
        });
      }

      certificate = {
        id: certificate._id,
        name: certificate.skillName,
        recipientName: certificate.recipientName,
        certificateCode: certificate.certificateCode,
        qrCode: certificate.qrCode,
        dateOfIssue: certificate.dateOfIssue,
        totalViews: certificate.totalViews,
        score: certificate.score,
        type: 'platform',
        status: certificate.status,
        skill: {
          name: certificate. skillId?.name,
          category: certificate.skillId?.category,
          description: certificate.skillId?.description
        },
        issuer: {
          name: 'Certi-Pro',
          logo: null
        }
      };
    }

    res.status(200).json({
      success: true,
      data: certificate
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get available templates for certificate download
 * @route   GET /api/user/templates
 * @access  Private (User)
 */
const getTemplates = async (req, res, next) => {
  try {
    const templates = await Template.find({ 
      isActive: true,
      applicableTo: { $in: ['all', 'platform'] }
    })
    .sort({ sortOrder: 1 })
    .select('name description previewImage config')
    .lean();

    res.status(200).json({
      success: true,
      data: templates
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Download certificate with selected template
 * @route   GET /api/user/certificates/: id/download
 * @access  Private (User)
 */
const downloadCertificate = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { templateId, type = 'platform' } = req. query;

    // Get template
    let template = null;
    if (templateId) {
      template = await Template. findById(templateId).lean();
    }

    // Get certificate
    let certificate;

    if (type === 'organization') {
      certificate = await OrgCertificate.findOne({ _id: id, userId })
        .populate('organizationId', 'organizationName logo')
        .lean();
    } else {
      certificate = await Certificate.findOne({ _id: id, userId })
        .populate('skillId', 'name category')
        .lean();
    }

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found'
      });
    }

    // Return certificate data with template config for frontend to render
    const downloadData = {
      certificate:  {
        id: certificate._id,
        name: type === 'organization' ? certificate. certificateName : certificate.skillName,
        recipientName: certificate. recipientName,
        certificateCode: certificate.certificateCode,
        qrCode: certificate. qrCode,
        dateOfIssue: certificate.dateOfIssue,
        score: certificate.score || null,
        level: certificate.level || null,
        type,
        issuer: type === 'organization' 
          ? {
              name:  certificate.organizationId?.organizationName,
              logo: certificate. organizationId?.logo
            }
          : {
              name: 'Certi-Pro',
              logo: null
            }
      },
      template: template ?  {
        id: template._id,
        name: template.name,
        config: template.config
      } :  null
    };

    res. status(200).json({
      success: true,
      data:  downloadData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Share certificate (increment share count)
 * @route   POST /api/user/certificates/: id/share
 * @access  Private (User)
 */
const shareCertificate = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { type = 'platform' } = req.body;

    let certificate;

    if (type === 'organization') {
      certificate = await OrgCertificate.findOneAndUpdate(
        { _id: id, userId },
        { $inc: { totalShares: 1 } },
        { new: true }
      );
    } else {
      certificate = await Certificate.findOneAndUpdate(
        { _id: id, userId },
        { $inc: { totalShares: 1 } },
        { new:  true }
      );
    }

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found'
      });
    }

    // Create activity
    await Activity.create({
      userId,
      type:  'certificate_shared',
      title: 'Certificate Shared',
      description: `Shared ${type === 'organization' ? certificate.certificateName : certificate.skillName} certificate`,
      certificateId: certificate._id,
      certificateModel: type === 'organization' ?  'OrgCertificate' : 'Certificate'
    });

    res.status(200).json({
      success: true,
      message: 'Certificate shared successfully',
      data: {
        totalShares: certificate.totalShares
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getCertificateQRViews,
  getRecentActivities,
  getEarnedCertificates,
  getCertificateById,
  getTemplates,
  downloadCertificate,
  shareCertificate
};