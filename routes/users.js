//everything we need

const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const { signToken, authMiddleware } = require('../utils/auth');

//router
const router = express.Router();

//post 
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }

        const exist = await User.findOne({ email });
        if (exist) {
            return res.status(409).json({ message: 'Email already in use' });
        }

        //encryption
        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({ email, password: hash });

        //signed in
        const token = signToken(user);
        res.status(201).json({ token, user: { id: user._id, email: user.email } });

        //the error is on the server    
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

//login
router.post('/login', async (req, res) => {
    try {
        //find by email
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !user.password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        //check encrypted passwords
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        //token if succesful
        const token = signToken(user);
        res.json({ token, user: { id: user._id, email: user.email } });

    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

//tested route, valid token only
router.get('/me', authMiddleware, (req, res) => {
    res.json({ message: `You are user ${req.user.id}` });

});

//start it off
const passport = require('passport');

router.get('/auth/github',
    passport.authenticate('github', { scope: ['user:email'] })
);

//callback route
router.get('/auth/github/callback',
    passport.authenticate('github', { session: false, failureRedirect: '/' }),
    (req, res) => {
        const token = signToken(req.user);
        res.redirect(`http://localhost:3000/?token=${token}`);
    }
);

module.exports = router;

