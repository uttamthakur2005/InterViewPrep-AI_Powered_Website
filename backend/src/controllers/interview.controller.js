const pdfParse = require('pdf-parse')
const mongoose = require('mongoose')
const generateInterviewReport = require('../services/ai.service')
const interViewReportModel = require('../models/interviewReport.model')


async function createInterviewReport(req, res) {
    
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()

    const { selfDescription, jobDescription } = req.body

    const interViewReportByAI = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interViewReport = await interViewReportModel.create({
        user: req.user._id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAI
    })

    res.status(201).json({
        message: 'Interview Report Generated Successfully',
        interViewReport
    })
}

async function getMyInterviewReports(req, res) {
    const page = Number(req.query.page ?? 1)
    const limit = Number(req.query.limit ?? 10)

    if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 50) {
        return res.status(400).json({
            message: 'Page must be a positive integer and limit must be between 1 and 50.'
        })
    }

    try {
        const filter = { user: req.user._id }
        const [reports, total] = await Promise.all([
            interViewReportModel.find(filter)
                .select('_id jobDescription matchScore createdAt')
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            interViewReportModel.countDocuments(filter)
        ])

        return res.status(200).json({
            reports,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        })
    } catch (error) {
        console.error('Failed to fetch interview reports:', error)
        return res.status(500).json({ message: 'Could not load saved interview reports.' })
    }
}

async function getInterviewReport(req, res) {
    if (!mongoose.isValidObjectId(req.params.reportId)) {
        return res.status(400).json({ message: 'Invalid interview report ID.' })
    }

    try {
        const report = await interViewReportModel.findOne({
            _id: req.params.reportId,
            user: req.user._id
        }).lean()

        if (!report) {
            return res.status(404).json({ message: 'Interview report not found.' })
        }

        return res.status(200).json({ report })
    } catch (error) {
        console.error('Failed to fetch interview report:', error)
        return res.status(500).json({ message: 'Could not load this interview report.' })
    }
}

module.exports = {
    createInterviewReport,
    getMyInterviewReports,
    getInterviewReport
}
