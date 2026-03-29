const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')
const dotenv = require('dotenv')
const cors = require('cors')


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

// require all routes
const authRouter = require('./routes/auth.routes')
const InterviewRouter = require('./routes/interview.routes')

// use routes
app.use('/api/auth', authRouter)
app.use('/api/interview', InterviewRouter)

module.exports = app