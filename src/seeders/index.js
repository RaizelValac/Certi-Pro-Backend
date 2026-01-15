require('dotenv').config();
const mongoose = require('mongoose');

// Models
const Skill = require('../models/Skill');
const Template = require('../models/Template');
const Question = require('../models/Question');
const User = require('../models/User');
const Certificate = require('../models/Certificate');
const OrgCertificate = require('../models/OrgCertificate');
const Activity = require('../models/Activity');
const TestSession = require('../models/TestSession');

// Seed Data
const skillsData = require('./skills.seed');
const templatesData = require('./templates.seed');
const questionsBySkill = require('./questions.seed');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process. env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    console.log('⚠️  WARNING: This will clear existing data!');
    console.log('Starting seed in 3 seconds...\n');
    await new Promise(resolve => setTimeout(resolve, 3000));

    // ==================== CLEAR EXISTING DATA ====================
    console.log('🗑️  Clearing existing data.. .');
    
    await Skill.deleteMany({});
    console.log('   ✓ Skills cleared');
    
    await Template.deleteMany({});
    console.log('   ✓ Templates cleared');
    
    await Question.deleteMany({});
    console.log('   ✓ Questions cleared');
    
    await Certificate.deleteMany({});
    console.log('   ✓ Certificates cleared');
    
    await OrgCertificate. deleteMany({});
    console.log('   ✓ Organization Certificates cleared');
    
    await Activity.deleteMany({});
    console.log('   ✓ Activities cleared');
    
    await TestSession.deleteMany({});
    console.log('   ✓ Test Sessions cleared');
    
    console.log('✅ All data cleared\n');

    // ==================== SEED SKILLS ====================
    console.log('🌱 Seeding skills...');
    const skills = await Skill.insertMany(skillsData);
    console.log(`   ✓ ${skills.length} skills seeded`);

    // Create a map of skill name to skill ID for questions
    const skillMap = {};
    skills.forEach(skill => {
      skillMap[skill. name] = skill._id;
    });

    // ==================== SEED TEMPLATES ====================
    console.log('🌱 Seeding templates.. .');
    const templates = await Template.insertMany(templatesData);
    console.log(`   ✓ ${templates.length} templates seeded`);

    // ==================== SEED QUESTIONS ====================
    console.log('🌱 Seeding questions...');
    let totalQuestions = 0;

    for (const [skillName, questions] of Object.entries(questionsBySkill)) {
      const skillId = skillMap[skillName];
      
      if (!skillId) {
        console.log(`   ⚠️  Skill "${skillName}" not found, skipping questions`);
        continue;
      }

      // Add skillId to each question
      const questionsWithSkillId = questions. map(q => ({
        ... q,
        skillId:  skillId
      }));

      await Question.insertMany(questionsWithSkillId);
      totalQuestions += questions.length;
      console.log(`   ✓ ${questions.length} questions added for "${skillName}"`);
    }
    
    console.log(`   ✓ Total:  ${totalQuestions} questions seeded`);

    // ==================== SEED ADMIN USER ====================
    console.log('🌱 Checking admin user...');
    const adminExists = await User.findOne({ role: 'admin' });

    if (!adminExists) {
      const adminUser = await User.create({
        fullName: 'Admin User',
        email: 'admin@certipro.com',
        password: 'Admin@123456',
        role: 'admin',
        isEmailVerified: true,
        termsAccepted: true,
        termsAcceptedAt: new Date()
      });
      console.log('   ✓ Admin user created');
      console.log('     Email: admin@certipro.com');
      console.log('     Password: Admin@123456');
      console.log('     ⚠️  Change this password in production!');
    } else {
      console.log('   ℹ️  Admin user already exists');
    }

    // ==================== SUMMARY ====================
    console.log('\n' + '='.repeat(50));
    console.log('🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(50));
    console.log(`   Skills:      ${skills.length}`);
    console.log(`   Templates:  ${templates.length}`);
    console.log(`   Questions:  ${totalQuestions}`);
    console.log(`   Admin:       ${adminExists ? 'Already exists' : 'Created'}`);
    console.log('='.repeat(50) + '\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ SEEDING ERROR:', error. message);
    console.error(error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();