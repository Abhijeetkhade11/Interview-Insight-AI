const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')


async function authMiddleware(req, res, next){
   const { token } = req.cookies

   if(!token){
    return res.status(401).json({ message : 'Unauthorized' })
   }

   const blacklistedToken = await tokenBlacklistModel.findOne({ token })
   if(blacklistedToken){
    return res.status(401).json({ message : 'Unauthorized' })
   }


try{
    const decoded  =  jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId
    next()
}
catch(e){
    return res.status(401).json({ message : 'Unauthorized' })   
}
}

module.exports = authMiddleware