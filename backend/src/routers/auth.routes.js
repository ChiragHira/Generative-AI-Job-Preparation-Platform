const {Router} = require("express")
const authController = require("../controllers/auth.controllers")
const authMiddleware = require("../middleware/auth.middleware")

const authRouter = Router()

/** 
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUser)

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @access Public
 */
authRouter.post("/login", authController.loginUser)

/**
 * @route GET /api/auth/logout
 * @description clear the token cookie and blacklist the token
 * @access Public
 */
authRouter.get("/logout", authController.logoutUser)

/**
 * @route GET /api/auth/get-me
 * @description Get the logged in user's details
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMe)


module.exports = authRouter