import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import BackButton from '../../../components/BackButton.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ReportViewer from '../components/ReportViewer.jsx'
import { getInterviewReport } from '../services/interview.api.js'
import './ReportDetail.scss'

const ReportDetail = () => {
  const { reportId } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [loadedReportId, setLoadedReportId] = useState(null)
  const [error, setError] = useState('')
  const [isDoneDialogOpen, setIsDoneDialogOpen] = useState(false)
  const isLoading = loadedReportId !== reportId

  useEffect(() => {
    let active = true

    getInterviewReport(reportId)
      .then((savedReport) => {
        if (active) {
          setReport(savedReport)
          setLoadedReportId(reportId)
          setError('')
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message)
          setLoadedReportId(reportId)
        }
      })

    return () => {
      active = false
    }
  }, [reportId])

  return (
    <main className="report-detail-page">
      <header className="report-detail-header">
        <div className="report-detail-header-start">
          <BackButton fallbackTo="/account" label="Back" />
          <Link className="report-detail-brand" to="/app">InterviewPrep<span>.</span></Link>
        </div>
        <nav><Link to="/account">My account</Link><Link to="/app">New report</Link></nav>
      </header>

      <div className="report-detail-content">
        {isLoading && <p className="report-detail-state">Loading saved report…</p>}
        {!isLoading && error && (
          <div className="report-detail-error" role="alert">
            <p>{error}</p>
            <Link to="/account">Back to my reports</Link>
          </div>
        )}
        {!isLoading && report && (
          <ReportViewer report={report} onDone={() => setIsDoneDialogOpen(true)} />
        )}
      </div>

      <ConfirmDialog
        isOpen={isDoneDialogOpen}
        title="Finished with this report?"
        message="This report is saved in your account. You can reopen it anytime from your report history."
        confirmLabel="Back to my reports"
        onCancel={() => setIsDoneDialogOpen(false)}
        onConfirm={() => navigate('/account')}
      />
    </main>
  )
}

export default ReportDetail
