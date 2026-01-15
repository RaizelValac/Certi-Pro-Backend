const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const Organization = require('../models/Organization');

module.exports = function(passport) {
  passport.use(
    new GoogleStrategy(
      {
        clientID:  process.env.GOOGLE_CLIENT_ID,
        clientSecret:  process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: '/api/auth/google/callback',
        passReqToCallback: true
      },
      async (req, accessToken, refreshToken, profile, done) => {
        try {
          const email = profile. emails[0].value;
          const accountType = req.query.state || 'user'; // 'user' or 'organization'
          
          if (accountType === 'organization') {
            // Check if organization exists
            let organization = await Organization.findOne({ 
              $or: [{ googleId: profile.id }, { email:  email }] 
            });
            
            if (organization) {
              // Update googleId if not set
              if (!organization.googleId) {
                organization.googleId = profile.id;
                await organization.save();
              }
              return done(null, { ...organization.toObject(), role: 'organization' });
            }
            
            // Return profile data for new organization (frontend will collect additional info)
            return done(null, { 
              isNew: true, 
              role: 'organization',
              googleId: profile.id,
              email: email,
              fullName: profile.displayName,
              avatar: profile.photos[0]?.value
            });
          } else {
            // User flow
            let user = await User.findOne({ 
              $or: [{ googleId: profile.id }, { email: email }] 
            });
            
            if (user) {
              if (! user.googleId) {
                user.googleId = profile.id;
                await user.save();
              }
              return done(null, { ...user.toObject(), role: 'user' });
            }
            
            // Create new user
            user = await User.create({
              googleId: profile. id,
              email: email,
              fullName: profile.displayName,
              avatar: profile. photos[0]?.value,
              isEmailVerified: true // Google emails are verified
            });
            
            return done(null, { ... user.toObject(), role: 'user' });
          }
        } catch (error) {
          return done(error, null);
        }
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, user);
  });

  passport.deserializeUser((user, done) => {
    done(null, user);
  });
};