const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const upload = require('../middleware/file.middleware')
const { generateInterviewReportController , getAllInterviewReportsController , getInterviewReportController} = require('../controllers/interview.controller')
const InterviewRouter = express.Router()


InterviewRouter.post('/', authMiddleware, upload.single('resume'), generateInterviewReportController)
InterviewRouter.get('/report/:interviewId', authMiddleware, getInterviewReportController)
InterviewRouter.get('/', authMiddleware, getAllInterviewReportsController)

module.exports = InterviewRouter