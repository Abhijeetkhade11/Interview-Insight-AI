import { useContext } from 'react'
import { InterviewContext } from '../interview.context'
import { generateInterviewReport,getAllInterviewReports, getInterviewReport } from '../services/interview.api'


const useInterview = () => {
const context = useContext(InterviewContext)

if(!context) {
    throw new Error('useInterview must be used within an InterviewProvider')
}

const { loading, setLoading, report, setReport, reports, setReports } = context

const generateReport = async ({ resume, selfDescription, jobDescription }) => {
    setLoading(true)
    let data = null
    try {
        data = await generateInterviewReport({ resume, selfDescription, jobDescription })
        setReport(data.interviewReport)
    } catch (error) {
        console.error('Error generating interview report:', error)
    } finally {
        setLoading(false)
    }
    return data
}


const getReportById = async (interviewId)=>{
    setLoading(true)
    let data = null
    try {
        data = await getInterviewReport(interviewId)
        setReport(data.interviewReport)
    } catch (error) {
        console.error('Error fetching interview report:', error)
    } finally {
        setLoading(false)
    }
    return data

}

const getReports = async () => {
    setLoading(true)
    let data = null
    try {
        data = await getAllInterviewReports()
        setReports(data.interviewReports)
    } catch (error) {
        console.error('Error fetching interview reports:', error)
    } finally {
        setLoading(false)
    }
    return data
}

 return { loading, report, reports, generateReport, getReports, getReportById }
}