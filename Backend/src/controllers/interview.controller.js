const { PDFParse } = require("pdf-parse");
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

/**
 * @description Generate interview report
 */
async function generateInterViewReportController(req, res) {
    try {

        console.log("Received request body:", req.body);
        console.log("Received file:", req.file);

        // Validation
        if (!req.file) {
            return res.status(400).json({
                message: "Resume PDF file is required."
            });
        }

        const { selfDescription, jobDescription } = req.body;

        if (!selfDescription || !jobDescription) {
            return res.status(400).json({
             message: "Self description and Job description are required."
            });
        }

        // PDF Parsing
        let resumeText = "";

        try {

            const parser = new PDFParse({
                data: req.file.buffer
            });

            const parsedPdf = await parser.getText();

            resumeText =
                typeof parsedPdf === "string"
                    ? parsedPdf
                    : parsedPdf?.text || "";

            await parser.destroy?.();

        } catch (pdfError) {

            console.error("PDF Parse Error:", pdfError);

            return res.status(400).json({
                message: "Unable to read PDF file.",
                error: pdfError.message
            });
        }

        if (!resumeText.trim()) {
            return res.status(400).json({
                message: "PDF contains no readable text."
            });
        }

        // Gemini AI
        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        });

        // Save to DB
        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        });

        return res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        });

    } catch (error) {

        console.error("Generate Interview Report Error:", error);

        return res.status(500).json({
            message: "Failed to generate interview report.",
            error: error.message
        });
    }
}

/**
 * @description Get interview report by ID
 */
async function getInterviewReportByIdController(req, res) {

    try {

        const { interviewId } = req.params;

        const interviewReport = await interviewReportModel.findOne({
            _id: interviewId,
            user: req.user.id
        });

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            });
        }

        return res.status(200).json({
            message: "Interview report fetched successfully.",
            interviewReport
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }
}

/**
 * @description Get all reports
 */
async function getAllInterviewReportsController(req, res) {

    try {

        const interviewReports = await interviewReportModel.find({
            user: req.user.id
        })
            .sort({ createdAt: -1 })
            .select(
                "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan"
            );

        return res.status(200).json({
            message: "Interview reports fetched successfully.",
            interviewReports
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }
}

/**
 * @description Generate Resume PDF
 */
async function generateResumePdfController(req, res) {

    try {

        const { interviewReportId } = req.params;

        const interviewReport = await interviewReportModel.findById(interviewReportId);

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            });
        }

        const pdfBuffer = await generateResumePdf({
            resume: interviewReport.resume,
            selfDescription: interviewReport.selfDescription,
            jobDescription: interviewReport.jobDescription
        });

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
        });

        return res.send(pdfBuffer);

    } catch (error) {

        console.error("Generate Resume PDF Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    generateInterViewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
};