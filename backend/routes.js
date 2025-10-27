// import the express
const express = require('express');
// create the router
const router = express.Router();

// import user controller
const userController = require('./controllers/userController');

// import jwt middleware
const jwtMiddleware = require('./middlewares/jwtMiddleware');
const jwtAdminMiddleware = require('./middlewares/jwtAdminMiddleware');

// user routes ---------------------------------------------------
// path for register
router.post('/register',userController.registerController)
 
// path for login
router.post('/login',userController.loginController)

// path for googlelogin
router.post('/google-login',userController.googleLoginController)

// path for edit user profile
router.put('/edit-user-profile',jwtMiddleware,userController.editUserProfileController)

// admin routes ---------------------------------------------------
// path for get all users
router.get('/all-users',jwtAdminMiddleware,userController.getAllUserController)

// export routes
module.exports = router;