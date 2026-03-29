const express = require('express')
const authRouter = express.Router()
const { registerUserController , loginUserController, logoutUserController, getMeController } = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/auth.middleware')

authRouter.post('/register', registerUserController)
authRouter.post('/login', loginUserController)
authRouter.get('/logout', logoutUserController)
authRouter.get('/get-me', authMiddleware , getMeController )

module.exports = authRouter