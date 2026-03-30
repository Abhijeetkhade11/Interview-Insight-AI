const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
})


const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("A technical question that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, including approach and key points")
    })),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("A behavioral question that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, including approach and key points")
    })),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("Importance of this skill gap")
    })),
    preparationPlan: z.array(z.object({
        day: z.number().describe("Day number starting from 1"),
        focus: z.string().describe("Main focus of the day"),
        tasks: z.array(z.string()).describe("Tasks to complete")
    })),
    title: z.string().describe("Job title")
})

function fixArray(arr) {
    if (!Array.isArray(arr)) return [];

    return arr.map(item => {
        if (typeof item === "string") {
            try {
                return JSON.parse(item);
            } catch {
                return null;
            }
        }
        return item;
    }).filter(Boolean);
}

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `
You must generate a JSON response STRICTLY following this schema.

IMPORTANT:
- Do NOT return JSON as strings
- Do NOT wrap objects in quotes
- Arrays must contain actual objects

Rules:
- Do NOT add extra fields
- Follow exact structure

Required fields:
- matchScore (number 0-100)
- technicalQuestions (array of objects)
- behavioralQuestions (array of objects)
- skillGaps (array of objects)
- preparationPlan (array of objects)
- title (string)

Candidate Data:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}
`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            temperature: 0.2,
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        }
    });

    let data;

    try {
        data = JSON.parse(response.text);
    } catch {
        throw new Error("Invalid JSON from AI");
    }

    // 🔧 FIX: convert stringified objects → real objects
    data.technicalQuestions = fixArray(data.technicalQuestions);
    data.behavioralQuestions = fixArray(data.behavioralQuestions);
    data.skillGaps = fixArray(data.skillGaps);
    data.preparationPlan = fixArray(data.preparationPlan);

    // 🔧 FIX: ensure tasks is always array (required by mongoose)
    data.preparationPlan = data.preparationPlan.map(item => ({
        ...item,
        tasks: Array.isArray(item.tasks)
            ? item.tasks
            : typeof item.tasks === "string"
                ? [item.tasks]
                : []
    }));

    // ✅ FINAL VALIDATION (matches your mongoose schema)
    const parsed = interviewReportSchema.parse(data);

    return parsed;
}


async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}

module.exports = { generateInterviewReport, generateResumePdf }

// module.exports = invokeAI