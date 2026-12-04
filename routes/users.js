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

    