import { useContext } from 'react'
import { InterviewContext } from '../interview.context'
import { generateInterviewReport,getAllInterviewReports, getInterviewReport , generateResumePdf } from '../services/interview.api'
import { useEffect } from 'react'
import { useParams } from 'react-router'

export const useInterview = () => {
const context = useContext(InterviewContext)
const {interviewId} = useParams()

if(!context) {
    throw new Error('useInterview must be used within an InterviewProvider')
}

const { loading, setLoading, report, setReport, reports, setReports } = context

const generateReport = async ({ resume, selfDescription, jobDescription }) => {
    setLoading(true)
    let data = null
    try {
        data = await generateInterviewReport({ resume, selfDescription, jobDescription })
        console.log(data.message)
        setReport(data?.interviewReport)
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
        setReport(data?.interviewReport)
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


const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        console.log('Generating PDF for interview report ID:', interviewReportId)
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
            console.log('No interview ID provided, fetching all reports')
        }
    }, [ interviewId ])


 return { loading, report, reports, generateReport, getReports, getReportById, getResumePdf }
}