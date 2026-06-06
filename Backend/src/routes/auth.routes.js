const {Router} = require('express')

const authRouter =Router()

const  authController = require("../controllers/auth.controllers")
const authMiddleware =require("../middleware/auth.middleware")


/**
 * @route Post /api/auth/register
 * @description  register a new user
 * @access public
 */
authRouter.post("/register",authController.registerUserController)

/**
 * @routes Post /api/auth/login
 * @description login a user
 * @access public
 */
authRouter.post("/login",authController.loginUserController)

/**
 * @route Get /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access publick
 */

authRouter.get("/logout", authController.logoutUserController)

/**
 * @route Get /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

 
 


module.exports =authRouter