const express = require('express')
const authUser = require('../middlewares/auth.middleware')
const interviewController = require('../controllers/interview.controller')
const upload = require('../middlewares/file.middleware')

const router = express.Router()

router.get('/reports', authUser, interviewController.getMyInterviewReports)
router.get('/reports/:reportId', authUser, interviewController.getInterviewReport)
router.post('/generate', authUser, upload.single('resume'), interviewController.createInterviewReport)

module.exports = router
