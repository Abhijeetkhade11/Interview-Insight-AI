import axios from 'axios'

const api = axios.create({
    baseURL : 'http://localhost:3000',
    withCredentials : true
})

export async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
     const formData = new FormData()
     formData.append('resume', resume)
     formData.append('selfDescription', selfDescription)
     formData.append('jobDescription', jobDescription)

     const response = await api.post('/api/interview', formData)
     return response.data
}


export async function getInterviewReport(interviewId) {
    const response = await api.get(`/api/interview/report/${interviewId}`)
    return response.data
}

export async function getAllInterviewReports() {
    const response = await api.get('/api/interview')
    return response.data
}


export const generateResumePdf = async ({interviewReportId}) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
        responseType: 'blob'
    })
    return response.data
}