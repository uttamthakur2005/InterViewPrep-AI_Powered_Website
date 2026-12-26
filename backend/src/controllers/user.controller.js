const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')

async function registerUser(req, res) {
    try{

        const { username, email, password } = req.body

        if(!username || !email || !password) {
            return res.status(400).json({
                message: "please provide username, email & password"
            })
        }

        const isAlreadyExists = await userModel.findOne({
            $or: [
                {username},
                {email}
            ]
        })

        if(isAlreadyExists) {
            return res.status(400).json({
                message: 'Account Already Exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        })

        const token =  jwt.sign({
            _id: user._id
        }, process.env.JWT_SECRET, 
        {
            expiresIn: '7d'
        })

        res.cookie('token', token)

        res.status(201).json({
            message: 'User Registered Successfully', 
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            },
            token
        })

    }catch(err) {
        console.log(err);
        res.status(400).json({
            errors: err.message
        })
    }
}

async function loginUser(req, res) {
    try{

        const { email, password } = req.body

        const user = await userModel.findOne({email})

        if(!user) {
            return res.status(400).json({
                message: 'Invalid email or password'
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid) {
            return res.status(400).json({
                message: 'Invalid email or password'
            })
        }

        const token = jwt.sign({
            _id: user._id
        }, process.env.JWT_SECRET,
        {
            expiresIn: '7d'
        })
        
        res.cookie('token', token)

        res.status(200).json({
            message: 'user loggedIN successfully',
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            },
            token
        })

    }catch(err){
        console.log(err);
        res.status(400).json({
            errors: err.message
        })
    }
}

async function logoutUser(req, res) {
    try{

        const token = req.cookies.token 

        if(token) {
            await tokenBlacklistModel.create({ token })
        }

        res.clearCookie('token')

        res.status(200).json({
            message: 'user logged out successfully'
        })
        
    }catch(err){
        console.log(err);
        res.status(400).json({
            errors: err.message
        })
    }
}

async function getMe(req, res) {
    try{
        const user = await userModel.findById(req.user._id)

        res.status(200).json({
            message: 'user fetched successfully',
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        })
    }catch(err){
        console.log(err);
        res.status(400).json({
            errors: err.message
        })
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe
}