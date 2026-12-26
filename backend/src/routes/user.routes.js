const express = require('express')
const userController = require('../controllers/user.controller')
const authUser = require('../middlewares/auth.middleware')

const router = express.Router()

router.post('/register', userController.registerUser)

router.post('/login', userController.loginUser)

router.get('/logout',userController.logoutUser)

router.get('/get-me',authUser,userController.getMe)

module.exports = router