const TestSession = require('../models/TestSession');
const Question = require('../models/Question');
const Skill = require('../models/Skill');
const Certificate = require('../models/Certificate');
const Activity = require('../models/Activity');
const { generateQRCode } = require('../utils/generateQR');

/**
 * @desc    Check test eligibility and get status
 * @route   GET /api/tests/: skillId/status
 * @access  Private (User)
 */
const getTestStatus = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { skillId } = req.params;

    // Check skill exists
    const skill = await Skill.findOne({ _id: skillId, isActive: true });
    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Check if user already has certificate
    const existingCertificate = await Certificate.findOne({
      userId,
      skillId,
      status: 'active'
    });

    if (existingCertificate) {
      return res.status(200).json({
        success: true,
        data: {
          canTakeTest: false,
          reason: 'already_certified',
          message: 'You already have a certificate for this skill',
          certificate: {
            id: existingCertificate._id,
            certificateCode:  existingCertificate.certificateCode,
            score: existingCertificate. score,
            dateOfIssue: existingCertificate.dateOfIssue
          }
        }
      });
    }

    // Check for active test session
    const activeSession = await TestSession.findOne({
      userId,
      skillId,
      status: 'in_progress',
      expiresAt: { $gt: new Date() }
    });

    if (activeSession) {
      const timeRemaining = Math.max(0, Math.floor((activeSession.expiresAt - new Date()) / 1000));
      
      return res.status(200).json({
        success: true,
        data: {
          canTakeTest: false,
          reason: 'test_in_progress',
          message: 'You have an ongoing test',
          session: {
            sessionId: activeSession. sessionId,
            timeRemaining,
            totalQuestions: activeSession.totalQuestions
          }
        }
      });
    }

    // Check cooldown from last failed attempt
    const cooldownMs = skill.cooldownWeeks * 7 * 24 * 60 * 60 * 1000;
    const cooldownDate = new Date(Date.now() - cooldownMs);

    const lastFailedAttempt = await TestSession.findOne({
      userId,
      skillId,
      status: 'submitted',
      passed: false,
      submittedAt: { $gte: cooldownDate }
    }).sort({ submittedAt: -1 });

    if (lastFailedAttempt) {
      const nextAttemptDate = new Date(lastFailedAttempt.submittedAt. getTime() + cooldownMs);
      const timeRemaining = Math.max(0, nextAttemptDate - Date.now());
      const daysRemaining = Math.ceil(timeRemaining / (24 * 60 * 60 * 1000));
      const hoursRemaining = Math.ceil(timeRemaining / (60 * 60 * 1000));

      return res.status(200).json({
        success: true,
        data: {
          canTakeTest: false,
          reason: 'cooldown',
          message: `You can retake this test in ${daysRemaining} days`,
          cooldown: {
            lastAttemptDate: lastFailedAttempt. submittedAt,
            lastScore: lastFailedAttempt. score,
            nextAttemptDate,
            daysRemaining,
            hoursRemaining,
            timeRemainingMs: timeRemaining
          }
        }
      });
    }

    // Check if enough questions exist
    const questionCount = await Question.countDocuments({
      skillId,
      isActive: true
    });

    if (questionCount < 5) {
      return res. status(200).json({
        success: true,
        data:  {
          canTakeTest:  false,
          reason: 'no_questions',
          message: 'Test is not available yet.  Please try again later.'
        }
      });
    }

    // User can take the test
    res.status(200).json({
      success: true,
      data: {
        canTakeTest: true,
        reason: null,
        message: 'You are eligible to take this test',
        skill: {
          id: skill._id,
          name: skill.name,
          description: skill.description,
          difficulty: skill.difficulty,
          passingPercentage: skill.passingPercentage,
          timeLimit: 30, // minutes
          totalQuestions: Math.min(questionCount, 20)
        }
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Start a new test
 * @route   POST /api/tests/: skillId/start
 * @access  Private (User)
 */
const startTest = async (req, res, next) => {
  try {
    const userId = req. user._id;
    const { skillId } = req.params;

    // Get skill
    const skill = await Skill.findOne({ _id: skillId, isActive: true });
    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    // Check eligibility (same checks as status)
    const existingCertificate = await Certificate.findOne({
      userId,
      skillId,
      status: 'active'
    });

    if (existingCertificate) {
      return res.status(400).json({
        success: false,
        message: 'You already have a certificate for this skill'
      });
    }

    // Check for active session
    const activeSession = await TestSession.findOne({
      userId,
      skillId,
      status: 'in_progress',
      expiresAt: { $gt: new Date() }
    });

    if (activeSession) {
      return res.status(400).json({
        success: false,
        message: 'You already have an ongoing test for this skill',
        data: { sessionId: activeSession.sessionId }
      });
    }

    // Check cooldown
    const cooldownMs = skill.cooldownWeeks * 7 * 24 * 60 * 60 * 1000;
    const cooldownDate = new Date(Date.now() - cooldownMs);

    const lastFailedAttempt = await TestSession. findOne({
      userId,
      skillId,
      status:  'submitted',
      passed:  false,
      submittedAt: { $gte: cooldownDate }
    });

    if (lastFailedAttempt) {
      return res.status(400).json({
        success: false,
        message: 'You are on cooldown. Please wait before retaking the test.'
      });
    }

    // Get random questions for this skill
    const totalQuestions = 20;
    const questions = await Question.aggregate([
      { $match: { skillId:  skill._id, isActive: true } },
      { $sample: { size: totalQuestions } }
    ]);

    if (questions.length < 5) {
      return res. status(400).json({
        success: false,
        message:  'Not enough questions available for this test'
      });
    }

    // Set time limit (30 minutes)
    const timeLimit = 30;
    const expiresAt = new Date(Date.now() + timeLimit * 60 * 1000);

    // Create test session
    const testSession = await TestSession.create({
      userId,
      skillId,
      questions:  questions.map(q => ({
        questionId: q._id,
        userAnswer: null,
        isCorrect: null
      })),
      totalQuestions:  questions.length,
      passingPercentage: skill.passingPercentage,
      timeLimit,
      expiresAt
    });

    // Format questions for response (without correct answers!)
    const formattedQuestions = questions.map((q, index) => ({
      questionNumber: index + 1,
      questionId: q._id,
      questionText: q.questionText,
      options: q.options.map(opt => ({
        optionId: opt.optionId,
        optionText: opt. optionText
      })),
      points: q.points
    }));

    res.status(201).json({
      success: true,
      message: 'Test started successfully',
      data: {
        sessionId: testSession. sessionId,
        skill: {
          id: skill._id,
          name: skill. name
        },
        test: {
          totalQuestions:  questions.length,
          timeLimit,
          passingPercentage: skill.passingPercentage,
          startedAt: testSession.startedAt,
          expiresAt: testSession.expiresAt
        },
        questions: formattedQuestions
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get ongoing test session
 * @route   GET /api/tests/session/:sessionId
 * @access  Private (User)
 */
const getTestSession = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { sessionId } = req.params;

    const testSession = await TestSession.findOne({
      sessionId,
      userId
    }).populate('skillId', 'name');

    if (!testSession) {
      return res.status(404).json({
        success: false,
        message: 'Test session not found'
      });
    }

    // If already submitted, return results
    if (testSession.status === 'submitted') {
      return res.status(200).json({
        success: true,
        data: {
          status: 'submitted',
          sessionId: testSession.sessionId,
          skill: {
            id: testSession.skillId._id,
            name: testSession.skillId.name
          },
          results: {
            score: testSession.score,
            correctAnswers: testSession.correctAnswers,
            wrongAnswers: testSession.wrongAnswers,
            totalQuestions: testSession.totalQuestions,
            passingPercentage: testSession. passingPercentage,
            passed: testSession.passed,
            submittedAt: testSession.submittedAt,
            certificateId: testSession.certificateId
          }
        }
      });
    }

    // Check if expired
    if (testSession.expiresAt < new Date()) {
      testSession.status = 'expired';
      await testSession.save();

      return res.status(200).json({
        success: true,
        data: {
          status: 'expired',
          message: 'Test session has expired'
        }
      });
    }

    // Get questions with current answers
    const questions = await Question. find({
      _id: { $in: testSession.questions. map(q => q.questionId) }
    }).select('-correctAnswer -explanation');

    const formattedQuestions = questions. map((q, index) => {
      const sessionQuestion = testSession.questions.find(
        sq => sq.questionId.toString() === q._id.toString()
      );

      return {
        questionNumber: index + 1,
        questionId: q._id,
        questionText: q.questionText,
        options: q.options,
        points: q.points,
        userAnswer: sessionQuestion?.userAnswer || null
      };
    });

    const timeRemaining = Math.max(0, Math.floor((testSession.expiresAt - new Date()) / 1000));

    res.status(200).json({
      success: true,
      data: {
        status:  'in_progress',
        sessionId: testSession.sessionId,
        skill: {
          id: testSession.skillId._id,
          name: testSession.skillId.name
        },
        test: {
          totalQuestions: testSession.totalQuestions,
          passingPercentage: testSession. passingPercentage,
          startedAt: testSession.startedAt,
          expiresAt: testSession.expiresAt,
          timeRemaining
        },
        questions: formattedQuestions
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Save answer for a question (auto-save)
 * @route   POST /api/tests/session/:sessionId/answer
 * @access  Private (User)
 */
const saveAnswer = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { sessionId } = req.params;
    const { questionId, answer } = req.body;

    // Validate answer
    if (!['A', 'B', 'C', 'D'].includes(answer)) {
      return res. status(400).json({
        success: false,
        message:  'Invalid answer.  Must be A, B, C, or D'
      });
    }

    const testSession = await TestSession.findOne({
      sessionId,
      userId,
      status: 'in_progress'
    });

    if (!testSession) {
      return res.status(404).json({
        success: false,
        message: 'Active test session not found'
      });
    }

    // Check if expired
    if (testSession.expiresAt < new Date()) {
      testSession.status = 'expired';
      await testSession.save();

      return res. status(400).json({
        success: false,
        message: 'Test session has expired'
      });
    }

    // Find and update the question answer
    const questionIndex = testSession.questions.findIndex(
      q => q. questionId.toString() === questionId
    );

    if (questionIndex === -1) {
      return res.status(400).json({
        success: false,
        message: 'Question not found in this test session'
      });
    }

    testSession.questions[questionIndex].userAnswer = answer;
    await testSession.save();

    res.status(200).json({
      success: true,
      message: 'Answer saved',
      data: {
        questionId,
        answer,
        answeredQuestions: testSession.questions.filter(q => q.userAnswer !== null).length,
        totalQuestions: testSession.totalQuestions
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Submit test and get results
 * @route   POST /api/tests/session/: sessionId/submit
 * @access  Private (User)
 */
const submitTest = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { sessionId } = req.params;
    const { answers } = req.body; // Optional: can submit all answers at once

    const testSession = await TestSession.findOne({
      sessionId,
      userId
    }).populate('skillId', 'name');

    if (!testSession) {
      return res.status(404).json({
        success: false,
        message: 'Test session not found'
      });
    }

    if (testSession.status === 'submitted') {
      return res.status(400).json({
        success: false,
        message: 'Test has already been submitted',
        data: {
          score: testSession.score,
          passed: testSession.passed
        }
      });
    }

    // If answers provided in submit request, save them
    if (answers && Array.isArray(answers)) {
      for (const ans of answers) {
        const questionIndex = testSession.questions.findIndex(
          q => q. questionId.toString() === ans.questionId
        );
        if (questionIndex !== -1 && ['A', 'B', 'C', 'D'].includes(ans.answer)) {
          testSession.questions[questionIndex].userAnswer = ans.answer;
        }
      }
    }

    // Get correct answers from questions
    const questionIds = testSession.questions.map(q => q.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    // Create a map for quick lookup
    const correctAnswersMap = {};
    questions.forEach(q => {
      correctAnswersMap[q._id. toString()] = q.correctAnswer;
    });

    // Calculate score
    let correctCount = 0;
    let wrongCount = 0;

    testSession.questions.forEach(q => {
      const correctAnswer = correctAnswersMap[q.questionId.toString()];
      if (q.userAnswer === correctAnswer) {
        q.isCorrect = true;
        correctCount++;
      } else {
        q.isCorrect = false;
        if (q.userAnswer !== null) {
          wrongCount++;
        }
      }
    });

    const score = Math.round((correctCount / testSession.totalQuestions) * 100);
    const passed = score >= testSession.passingPercentage;

    // Update test session
    testSession.score = score;
    testSession.correctAnswers = correctCount;
    testSession.wrongAnswers = wrongCount;
    testSession.passed = passed;
    testSession. status = 'submitted';
    testSession. submittedAt = new Date();

    // Update skill stats
    await Skill.findByIdAndUpdate(testSession.skillId._id, {
      $inc: {
        totalAttempts: 1,
        totalPasses: passed ? 1 : 0
      }
    });

    // Create activity log
    await Activity.create({
      userId,
      type: passed ? 'test_passed' : 'test_attempted',
      title: passed ? 'Test Passed' :  'Test Attempted',
      description: passed
        ? `You passed the ${testSession.skillId.name} test with ${score}%`
        : `You scored ${score}% on the ${testSession.skillId. name} test.  Required: ${testSession.passingPercentage}%`,
      skillId: testSession.skillId._id,
      metadata: { score, passed }
    });

    let certificate = null;

    // If passed, create certificate
    if (passed) {
      // Create certificate
      const newCertificate = new Certificate({
        userId,
        skillId: testSession.skillId._id,
        recipientName: req.user.fullName,
        skillName: testSession.skillId. name,
        score,
        dateOfIssue: new Date()
      });

      // Generate QR Code
      const qrCode = await generateQRCode(newCertificate.certificateCode);
      newCertificate.qrCode = qrCode;

      await newCertificate.save();

      testSession.certificateId = newCertificate._id;

      // Create certificate activity
      await Activity.create({
        userId,
        type:  'certificate_earned',
        title: 'Certificate Earned',
        description: `You earned a certificate for ${testSession.skillId.name}`,
        skillId: testSession.skillId._id,
        certificateId: newCertificate._id,
        certificateModel: 'Certificate',
        metadata: { score }
      });

      certificate = {
        id: newCertificate._id,
        certificateCode: newCertificate.certificateCode,
        qrCode:  newCertificate.qrCode,
        verificationUrl: `${process.env. FRONTEND_URL}/verify/${newCertificate. certificateCode}`
      };
    }

    await testSession.save();

    // Prepare result with question review
    const questionReview = testSession.questions.map((q, index) => {
      const question = questions.find(
        ques => ques._id.toString() === q.questionId.toString()
      );

      return {
        questionNumber:  index + 1,
        questionText: question?. questionText,
        options: question?.options,
        userAnswer: q.userAnswer,
        correctAnswer: question?.correctAnswer,
        isCorrect: q.isCorrect,
        explanation: question?.explanation
      };
    });

    res.status(200).json({
      success: true,
      message: passed ? 'Congratulations! You passed the test!' : 'Test completed.  Keep practicing!',
      data: {
        sessionId: testSession. sessionId,
        skill: {
          id: testSession.skillId._id,
          name: testSession.skillId.name
        },
        results: {
          score,
          correctAnswers: correctCount,
          wrongAnswers: wrongCount,
          unanswered: testSession.totalQuestions - correctCount - wrongCount,
          totalQuestions: testSession.totalQuestions,
          passingPercentage: testSession.passingPercentage,
          passed,
          submittedAt: testSession.submittedAt
        },
        certificate,
        questionReview
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's test history for a skill
 * @route   GET /api/tests/: skillId/history
 * @access  Private (User)
 */
const getTestHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { skillId } = req.params;

    const testSessions = await TestSession.find({
      userId,
      skillId,
      status: 'submitted'
    })
    .sort({ submittedAt: -1 })
    .select('sessionId score correctAnswers wrongAnswers totalQuestions passed submittedAt')
    .lean();

    // Get best score
    const bestScore = testSessions.length > 0
      ? Math.max(...testSessions.map(t => t.score))
      : null;

    // Check if certified
    const certificate = await Certificate.findOne({
      userId,
      skillId,
      status: 'active'
    }).select('certificateCode score dateOfIssue');

    res.status(200).json({
      success: true,
      data: {
        isCertified: !!certificate,
        certificate:  certificate ? {
          certificateCode: certificate.certificateCode,
          score: certificate.score,
          dateOfIssue: certificate.dateOfIssue
        } : null,
        stats: {
          totalAttempts: testSessions.length,
          bestScore,
          lastAttempt: testSessions[0]?.submittedAt || null
        },
        history: testSessions. map(session => ({
          sessionId: session.sessionId,
          score: session.score,
          correctAnswers: session.correctAnswers,
          wrongAnswers: session. wrongAnswers,
          totalQuestions: session.totalQuestions,
          passed: session.passed,
          submittedAt: session.submittedAt
        }))
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTestStatus,
  startTest,
  getTestSession,
  saveAnswer,
  submitTest,
  getTestHistory
};