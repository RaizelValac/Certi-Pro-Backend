const Skill = require('../models/Skill');
const Certificate = require('../models/Certificate');
const Activity = require('../models/Activity');
const { paginate, paginationMeta } = require('../utils/helpers');

/**
 * @desc    Get all skills (sorted by trending by default)
 * @route   GET /api/skills
 * @access  Public
 */
const getAllSkills = async (req, res, next) => {
  try {
    const { 
      category, 
      difficulty, 
      period = 'all', 
      search, 
      sort = 'trending' 
    } = req.query;
    const { skip, limit, page } = paginate(req. query. page, req.query.limit);

    // Build filter
    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Period filter (for trending calculation based on recent activity)
    if (period !== 'all') {
      const periodMap = {
        '2m': 2 * 30 * 24 * 60 * 60 * 1000,  // 2 months
        '6m': 6 * 30 * 24 * 60 * 60 * 1000,  // 6 months
        '1y': 365 * 24 * 60 * 60 * 1000       // 1 year
      };
      const dateThreshold = new Date(Date.now() - periodMap[period]);
      filter.updatedAt = { $gte:  dateThreshold };
    }

    // Determine sort order
    let sortOption = {};
    switch (sort) {
      case 'trending':
        sortOption = { trendingScore: -1 };
        break;
      case 'name':
        sortOption = { name: 1 };
        break;
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      case 'most_passed':
        sortOption = { totalPasses: -1 };
        break;
      default:
        sortOption = { trendingScore: -1 };
    }

    // Get total count
    const total = await Skill.countDocuments(filter);

    // Get skills
    const skills = await Skill.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .select('name description category difficulty totalAttempts totalPasses trendingScore createdAt')
      .lean();

    // Format skills
    const formattedSkills = skills.map(skill => ({
      id: skill._id,
      name: skill. name,
      description: skill. description,
      category: skill. category,
      difficulty: skill. difficulty,
      stats: {
        totalAttempts: skill.totalAttempts,
        totalPasses: skill. totalPasses,
        passRate: skill.totalAttempts > 0 
          ? Math.round((skill.totalPasses / skill.totalAttempts) * 100) 
          : 0
      },
      trendingScore: skill.trendingScore,
      createdAt: skill. createdAt
    }));

    res.status(200).json({
      success: true,
      data: {
        skills:  formattedSkills,
        pagination: paginationMeta(total, page, limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get trending skills (limited, for dashboard)
 * @route   GET /api/skills/trending
 * @access  Public
 */
const getTrendingSkills = async (req, res, next) => {
  try {
    const { limit = 6 } = req.query;
    const limitNum = Math.min(parseInt(limit) || 6, 20);

    const skills = await Skill. find({ isActive: true })
      .sort({ trendingScore: -1 })
      .limit(limitNum)
      .select('name description category difficulty totalAttempts totalPasses')
      .lean();

    const formattedSkills = skills. map(skill => ({
      id: skill._id,
      name: skill.name,
      description: skill.description,
      category: skill.category,
      difficulty: skill.difficulty,
      stats: {
        totalAttempts: skill.totalAttempts,
        totalPasses: skill. totalPasses,
        passRate: skill.totalAttempts > 0 
          ? Math. round((skill.totalPasses / skill.totalAttempts) * 100) 
          : 0
      }
    }));

    res.status(200).json({
      success: true,
      data:  formattedSkills
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get skill by ID
 * @route   GET /api/skills/:id
 * @access  Public
 */
const getSkillById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const skill = await Skill. findOne({ _id: id, isActive: true }).lean();

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Get additional stats
    const certificatesIssued = await Certificate.countDocuments({ 
      skillId: id, 
      status: 'active' 
    });

    const formattedSkill = {
      id: skill._id,
      name: skill.name,
      description: skill.description,
      category: skill.category,
      difficulty: skill.difficulty,
      passingPercentage: skill.passingPercentage,
      cooldownWeeks: skill.cooldownWeeks,
      stats: {
        totalAttempts: skill.totalAttempts,
        totalPasses: skill. totalPasses,
        passRate: skill.totalAttempts > 0 
          ? Math. round((skill.totalPasses / skill.totalAttempts) * 100) 
          : 0,
        certificatesIssued
      },
      trendingScore: skill.trendingScore,
      createdAt: skill. createdAt
    };

    res.status(200).json({
      success: true,
      data: formattedSkill
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all skill categories
 * @route   GET /api/skills/categories
 * @access  Public
 */
const getCategories = async (req, res, next) => {
  try {
    // Get categories with count of skills in each
    const categories = await Skill.aggregate([
      { $match: { isActive: true } },
      { 
        $group: { 
          _id: '$category', 
          count: { $sum:  1 },
          totalAttempts: { $sum: '$totalAttempts' }
        } 
      },
      { $sort: { count: -1 } }
    ]);

    const formattedCategories = categories. map(cat => ({
      name: cat._id,
      skillCount: cat.count,
      totalAttempts: cat.totalAttempts
    }));

    res.status(200).json({
      success: true,
      data: formattedCategories
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Check if user can attempt a skill (cooldown check)
 * @route   GET /api/skills/: id/can-attempt
 * @access  Private (User)
 */
const canAttemptSkill = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req. params;

    const skill = await Skill. findOne({ _id: id, isActive: true });

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Check if user already has a certificate for this skill
    const existingCertificate = await Certificate.findOne({
      userId,
      skillId: id,
      status: 'active'
    });

    if (existingCertificate) {
      return res.status(200).json({
        success: true,
        data: {
          canAttempt: false,
          reason: 'already_certified',
          message: 'You already have a certificate for this skill',
          certificateId: existingCertificate._id
        }
      });
    }

    // Check for cooldown from last failed attempt
    const cooldownMs = skill.cooldownWeeks * 7 * 24 * 60 * 60 * 1000;
    const cooldownDate = new Date(Date.now() - cooldownMs);

    const lastFailedAttempt = await Activity. findOne({
      userId,
      skillId: id,
      type: 'test_attempted',
      createdAt: { $gte: cooldownDate }
    }).sort({ createdAt: -1 });

    if (lastFailedAttempt) {
      const nextAttemptDate = new Date(lastFailedAttempt.createdAt. getTime() + cooldownMs);
      const daysRemaining = Math.ceil((nextAttemptDate - Date.now()) / (24 * 60 * 60 * 1000));

      return res.status(200).json({
        success: true,
        data: {
          canAttempt: false,
          reason: 'cooldown',
          message: `You can attempt this skill again in ${daysRemaining} days`,
          nextAttemptDate,
          daysRemaining
        }
      });
    }

    res.status(200).json({
      success: true,
      data: {
        canAttempt: true,
        reason: null,
        message: 'You can attempt this skill',
        skill:  {
          id: skill._id,
          name: skill.name,
          passingPercentage: skill.passingPercentage
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's skill progress/history
 * @route   GET /api/skills/:id/progress
 * @access  Private (User)
 */
const getSkillProgress = async (req, res, next) => {
  try {
    const userId = req. user._id;
    const { id } = req.params;

    const skill = await Skill. findOne({ _id: id, isActive: true });

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Get certificate if exists
    const certificate = await Certificate.findOne({
      userId,
      skillId: id,
      status: 'active'
    }).lean();

    // Get all attempts
    const attempts = await Activity.find({
      userId,
      skillId: id,
      type: { $in: ['test_passed', 'test_attempted'] }
    })
    .sort({ createdAt: -1 })
    .lean();

    const progress = {
      skill: {
        id: skill._id,
        name: skill. name,
        passingPercentage: skill.passingPercentage
      },
      isCertified: !!certificate,
      certificate: certificate ?  {
        id: certificate._id,
        certificateCode: certificate.certificateCode,
        score: certificate.score,
        dateOfIssue: certificate.dateOfIssue
      } : null,
      attempts: attempts.map(attempt => ({
        type: attempt.type,
        score: attempt.metadata?. score || null,
        passed: attempt.type === 'test_passed',
        date: attempt.createdAt
      })),
      totalAttempts: attempts.length,
      bestScore: attempts.length > 0 
        ? Math.max(...attempts. map(a => a.metadata?. score || 0))
        : null
    };

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllSkills,
  getTrendingSkills,
  getSkillById,
  getCategories,
  canAttemptSkill,
  getSkillProgress
};