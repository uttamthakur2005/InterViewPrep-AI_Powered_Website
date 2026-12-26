import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../auth/auth.context.jsx'
import BackButton from '../../../components/BackButton.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { getMyInterviewReports } from '../services/interview.api.js'
import './Account.scss'

const PAGE_SIZE = 10

const getReportTitle = (jobDescription) => {
  const firstLine = jobDescription?.split(/\r?\n/).map((line) => line.trim()).find(Boolean)
  return firstLine?.replace(/^(job title|role|position)\s*:\s*/i, '') || 'Interview preparation report'
}

const formatDate = (date) => new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short'
}).format(new Date(date))

const Account = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  useEffect(() => {
    let active = true

    getMyInterviewReports(page, PAGE_SIZE)
      .then((data) => {
        if (active) setResult(data)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [page])

  const handleLogout = async () => {
    setLogoutError('')
    try {
      await logout()
      navigate('/', { replace: true })
    } catch (requestError) {
      setLogoutError(requestError.message)
    }
  }

  const goToPage = (nextPage) => {
    setIsLoading(true)
    setError('')
    setPage(nextPage)
  }

  const pagination = result?.pagination

  return (
    <main className="account-page">
      <header className="account-header">
        <div className="account-header-start">
          <BackButton fallbackTo="/app" label="Back" />
          <Link className="account-brand" to="/app">
            <span className="account-brand-mark">i</span>
            <span>InterviewPrep<span>.</span></span>
          </Link>
        </div>
        <nav>
          <Link to="/app">Workspace</Link>
          <button type="button" onClick={() => setIsLogoutDialogOpen(true)}>Log out</button>
        </nav>
      </header>

      <section className="account-content">
        <div className="account-title-row">
          <div>
            <span className="account-kicker">ACCOUNT &amp; HISTORY</span>
            <h1>My account</h1>
            <p>Manage your profile and revisit every report you have generated.</p>
          </div>
          <Link className="account-new-report" to="/app">Create a report <span aria-hidden="true">↗</span></Link>
        </div>

        <section className="account-profile">
          <div className="account-avatar" aria-hidden="true">
            {(user?.username || user?.email || 'U').slice(0, 1).toUpperCase()}
          </div>
          <div className="account-profile-info">
            <span>PROFILE</span>
            <h2>{user?.username || 'Your account'}</h2>
            <p>{user?.email}</p>
          </div>
          <span className="account-profile-status"><i /> Active</span>
        </section>

        <section className="account-history">
          <div className="account-history-heading">
            <div>
              <span className="account-kicker">SAVED TO YOUR ACCOUNT</span>
              <h2>Interview reports</h2>
            </div>
            {pagination && <span className="account-report-count">{pagination.total} total</span>}
          </div>

          {isLoading && <p className="account-state">Loading your saved reports…</p>}
          {!isLoading && error && <p className="account-error" role="alert">{error}</p>}

          {!isLoading && !error && result?.reports?.length === 0 && (
            <div className="account-empty">
              <span className="account-empty-mark">01</span>
              <h3>No reports yet</h3>
              <p>Your generated interview reports will be saved here so you can return to them later.</p>
              <Link to="/app">Create your first report <span aria-hidden="true">→</span></Link>
            </div>
          )}

          {!isLoading && !error && result?.reports?.length > 0 && (
            <>
              <div className="account-report-list">
                {result.reports.map((report) => (
                  <article className="account-report-card" key={report._id}>
                    <div className="account-report-icon" aria-hidden="true">R</div>
                    <div className="account-report-copy">
                      <h3>{getReportTitle(report.jobDescription)}</h3>
                      <p>Created {formatDate(report.createdAt)}</p>
                    </div>
                    <div className="account-report-score">
                      <strong>{report.matchScore}</strong><span>/100</span>
                    </div>
                    <Link to={`/reports/${report._id}`} aria-label={`Open report: ${getReportTitle(report.jobDescription)}`}>
                      View report <span aria-hidden="true">↗</span>
                    </Link>
                  </article>
                ))}
              </div>

              {pagination?.totalPages > 1 && (
                <div className="account-pagination">
                  <button type="button" disabled={page <= 1 || isLoading} onClick={() => goToPage(page - 1)}>
                    Previous
                  </button>
                  <span>Page {page} of {pagination.totalPages}</span>
                  <button type="button" disabled={page >= pagination.totalPages || isLoading} onClick={() => goToPage(page + 1)}>
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </section>

      <footer className="account-footer">InterviewPrep <span>·</span> Your reports stay organized in one place.</footer>

      {logoutError && <p className="account-logout-error" role="alert">{logoutError}</p>}
      <ConfirmDialog
        isOpen={isLogoutDialogOpen}
        title="Log out of InterviewPrep?"
        message="You can log back in anytime to access your saved reports."
        confirmLabel="Log out"
        isDestructive
        onCancel={() => setIsLogoutDialogOpen(false)}
        onConfirm={handleLogout}
      />
    </main>
  )
}

export default Account
