const interviewReportModel = require('../models/interviewReport.model')
const pdfParse = require('pdf-parse')
const { generateInterviewReport , generateResumePdf} = require('../services/ai.service')



async function generateInterviewReportController(req, res){
  const resumeFile = req.file
  
  const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
  const { jobDescription, selfDescription} = req.body
  
  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent.text,
    jobDescription,
    selfDescription
  })

  console.log('backend',interviewReportByAi)
  console.log(req.userId, resumeContent.text, selfDescription, jobDescription)
     
const interviewReport = await interviewReportModel.create({
  user: req.userId,
  resume: resumeContent.text,
  selfDescription,
  jobDescription,
  ...interviewReportByAi
});

  console.log('Saved Interview Report:', interviewReport)

  res.status(200).json({ message : "Interview report generated successfully", 
    interviewReport })
}



async function getInterviewReportController(req, res){
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id : interviewId , user : req.userId})

    if (!interviewReport) {
        return res.status(404).json({ message : "Interview report not found" })
    }

    res.status(200).json({ message : "Interview report retrieved successfully", interviewReport })
}




async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.userId }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
    if (!interviewReports) {
        return res.status(404).json({ message: "No interview reports found for the user" , success : false })
    }
    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


async function generateResumePdfController(req, res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id : interviewId , user : req.userId})
    if (!interviewReport) {
        return res.status(404).json({ message : "Interview report not found" })
    }

    const resumePdf = await generateResumePdf({
        resume: interviewReport.resume,
        selfDescription: interviewReport.selfDescription,
        jobDescription: interviewReport.jobDescription
    })

    res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=resume_${interviewId}.pdf`
    })  
    res.send(resumePdf)
}



module.exports = {
    generateInterviewReportController,
    getInterviewReportController,
    getAllInterviewReportsController,
    generateResumePdfController
}