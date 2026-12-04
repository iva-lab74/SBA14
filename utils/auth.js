const jwt = require('jsonwebtoken');

//function for our tokens
const signToken = (user) => {
    return jwt.sign(
        { id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }
    );
};

const authMiddleware = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' });
    }
    //token
    const token = header.split(' ')[1]; 
    try {
        //verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //connected
        req.user = { id: decoded.id };

        next();
        //invalid
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};
     
//export 
module.exports = { signToken, authMiddleware };