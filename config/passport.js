require('dotenv').config();
const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');


//github with passport
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL
},
    async (accessToken, refreshToken, profile, done) => {
        try {
            let user = await User.findOne({ githubId: profile.id });
            if (user) {
                return done(null, user);
            }
            //saves
            user = await User.create({
                githubId: profile.id,
                username: profile.username || profile._json.login,
                email: profile.emails?.[0]?.value || `${profile.id}@github.local`,
            });

            return done(null, user);

        } catch (err) {
            console.log('OAUTH ERROR:', err.oauthError ? err.oauthError.data : err);
            return done(err, null);
        }
    }
));

module.exports = passport;


