const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')


async function authUser(req, res, next) {
    try {
        const token = req.cookies.token

        if(!token) {
            return res.status(401).json({
                message: 'Unauthorized'
            })
        }

        const isBlacklisted = await tokenBlacklistModel.findOne({token})

        if(isBlacklisted) {
            return res.status(401).json({
                message: 'Token is Invalid'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded

        next()

    }catch(err) {
        console.log(err);
        res.status(401).json({
            message: 'Unauthorized'
        })
    }
}

module.exports = authUser