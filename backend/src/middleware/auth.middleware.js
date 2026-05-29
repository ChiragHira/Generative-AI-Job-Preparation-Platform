const jwt = require("jsonwebtoken")
const Blacklist = require("../models/blacklist.model")



/**
 * @name authUser
 * @description Middleware to authenticate user using JWT token from cookies
 * @access Private
 */
async function authUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "No token found"});
    }

    const blacklistedToken = await Blacklist.findOne({ token });

    if (blacklistedToken) {
        return res.status(401).json({ message: "Token is invalid" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = { authUser };