require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Template = require('../models/Template');
const Certificate = require('../models/Certificate');
const OrgCertificate = require('../models/OrgCertificate');
const Activity = require('../models/Activity');
const User = require('../models/User');
const Organization = require('../models/Organization');

const clearDatabase = async () => {
  try {
    await mongoose.connect(process.env. MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('\n⚠️  WARNING: This will delete ALL data from the database!');
    console.log('Starting in 5 seconds...  Press Ctrl+C to cancel.\n');
    await new Promise(resolve => setTimeout(resolve, 5000));

    console.log('🗑️  Clearing all collections...');

    await Skill.deleteMany({});
    console.log('   ✅ Skills cleared');

    await Template.deleteMany({});
    console.log('   ✅ Templates cleared');

    await Certificate.deleteMany({});
    console.log('   ✅ Certificates cleared');

    await OrgCertificate.deleteMany({});
    console.log('   ✅ Organization Certificates cleared');

    await Activity. deleteMany({});
    console.log('   ✅ Activities cleared');

    await User.deleteMany({});
    console.log('   ✅ Users cleared');

    await Organization.deleteMany({});
    console.log('   ✅ Organizations cleared');

    console.log('\n🎉 Database cleared successfully!\n');

    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

clearDatabase();