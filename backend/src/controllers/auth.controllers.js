const userModel = require("../models/user.model");
const blacklistModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


/**
 * @name registerUser
 * @description Register a new user , expected fields in req.body : username, email, password
 * @access Public
 */
async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ 
                message: "All fields are required" 
            });
        }

        const existingUser = await userModel.findOne({
            $or: [{ username }, { email }]
        });
        
        if (existingUser) {
            return res.status(400).json({ 
                message: "Username or email already exists" 
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({ username, email, password : hash });

        const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.cookie("token", token)

        res.status(201).json({ 
            message: "User registered successfully", 
            user : { 
                id: user._id, 
                username: user.username, 
                email: user.email
            }});


    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

/**
 * @name loginUser
 * @description Login a user , expected fields in req.body : username/email, password
 * @access Public
 */
async function loginUser(req, res) {
    try {
        const { username, email, password } = req.body;

        if ((!username && !email) || !password) {
            return res.status(400).json({ 
                message: "Username/email and password are required" 
            });
        }

        const user = await userModel.findOne({
            $or: [{ username }, { email }]
        });

        if (!user) {
            return res.status(400).json({ 
                message: "Invalid credentials" 
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ 
                message: "Invalid credentials" 
            });
        }

        const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.cookie("token", token);

        res.status(200).json({ 
            message: "User logged in successfully", 
            user : { 
                id: user._id, 
                username: user.username, 
                email: user.email
            }});


    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

/**
 * @name logoutUser
 * @description Logout a user , expected token in cookies
 * @access Public
 */
async function logoutUser(req, res) {
    const token = req.cookies.token;

    if (token) {
        await blacklistModel.create({ token });
        res.clearCookie("token");
        res.status(200).json({ message: "User logged out successfully" });
    } else {
        res.status(400).json({ message: "No token found" });
    }
}

/**
 * @name getMe
 * @description Get the logged in user's details , expected token in cookies
 * @access Private
 */
async function getMe(req, res) {
    const user = await userModel.findById(req.user.id);

    res.status(200).json({
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe,
    logoutUser
}