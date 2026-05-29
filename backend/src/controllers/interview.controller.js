const pdfParse = require("pdf-parse")
const {generateInterviewReport} = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReportSchema")


/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterviewReportController(req, res) {
   

    const resumeData = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()

    const { selfDescription, jobDescription } = req.body

    console.log("Resume : "+ resumeData)
    console.log("Self description :" + selfDescription)
    console.log("Job Description : "+ jobDescription)


    try {
        const interviewReportByAi = await generateInterviewReport({resume: resumeData.text,selfDescription,jobDescription})

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeData.text,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        })
        return res.status(201).json({ message: "Interview report Generate successfully",interviewReport})
    } catch (error) {
        console.error("Error generating interview report:", error)
        return res.status(500).json({ message: "Failed to generate interview report" })
    }

}


/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req,res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findById(interviewId);

    if(!interviewReport){
        return res.status(404).json({
            message:"Interview Report not found"
        })
    }

    return res.status(200).json({
        message:"Interview Report fetch successfully",
        interviewReport
    })
}

/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


module.exports = { generateInterviewReportController,getInterviewReportByIdController,getAllInterviewReportsController }