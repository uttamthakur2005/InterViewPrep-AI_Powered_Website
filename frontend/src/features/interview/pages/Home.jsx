import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../auth/auth.context.jsx'
import BackButton from '../../../components/BackButton.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ReportViewer from '../components/ReportViewer.jsx'
import { generateInterviewReport } from '../services/interview.api.js'
import './Home.scss'

const MAX_RESUME_SIZE = 3 * 1024 * 1024

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" />
  </svg>
)

const UploadIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v4A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-4" />
  </svg>
)

const Home = () => {
  const { user, isLoading: isAuthLoading } = useAuth()
  const resumeInputRef = useRef(null)
  const [resume, setResume] = useState(null)
  const [selfDescription, setSelfDescription] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [report, setReport] = useState(null)
  const [isDoneDialogOpen, setIsDoneDialogOpen] = useState(false)

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0]
    setError('')
    setReport(null)

    if (!file) {
      setResume(null)
      return
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setResume(null)
      event.target.value = ''
      setError('Please upload your resume as a PDF.')
      return
    }

    if (file.size > MAX_RESUME_SIZE) {
      setResume(null)
      event.target.value = ''
      setError('Your PDF must be 3 MB or smaller.')
      return
    }

    setResume(file)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setReport(null)

    if (!user) {
      setError('Please log in or create an account before generating your report.')
      return
    }

    if (!resume) {
      setError('Choose a PDF resume to continue.')
      return
    }

    if (!selfDescription.trim() || !jobDescription.trim()) {
      setError('Add your self-description and the full job description to continue.')
      return
    }

    const formData = new FormData()
    formData.append('resume', resume)
    formData.append('selfDescription', selfDescription)
    formData.append('jobDescription', jobDescription)

    setIsSubmitting(true)
    try {
      const generatedReport = await generateInterviewReport(formData)
      setReport(generatedReport)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDone = () => {
    setReport(null)
    setResume(null)
    setSelfDescription('')
    setJobDescription('')
    setIsDoneDialogOpen(false)
    if (resumeInputRef.current) resumeInputRef.current.value = ''
  }

  return (
    <main className="prep-home">
      <header className="prep-header">
        <div className="prep-header-start">
          <BackButton fallbackTo="/" label="Back" />
          <Link className="prep-brand" to="/" aria-label="InterviewPrep home">
            <span className="prep-brand-mark">i</span>
            <span>InterviewPrep<span className="prep-brand-dot">.</span></span>
          </Link>
        </div>
        <div className="prep-account">
          {user ? (
            <Link className="prep-account-name" to="/account">My account</Link>
          ) : (
            <>
              <Link className="prep-sign-in" to="/login">Log in</Link>
              <Link className="prep-create-account" to="/register">Create account</Link>
            </>
          )}
        </div>
      </header>

      <section className="prep-intro">
        <span className="prep-eyebrow"><span /> INTERVIEW PREPARATION</span>
        <h1>Build your interview report<span>.</span></h1>
        <p>Upload your resume, add your introduction and the full job description. Get a focused prep plan.</p>
      </section>

      <div className="prep-content">
        <form className="prep-form" onSubmit={handleSubmit}>
          <div className="prep-form-heading">
            <div>
              <h2>Your details</h2>
              <p>All three fields are required to personalize your report.</p>
            </div>
            <span className="prep-required-note">REQUIRED FIELDS</span>
          </div>

          <div className="prep-field">
            <div className="prep-label-row">
              <label htmlFor="resume">Resume</label>
              <span>PDF · Up to 3 MB</span>
            </div>
            <input
              className="prep-file-input"
              id="resume"
              name="resume"
              type="file"
              accept=".pdf,application/pdf"
              ref={resumeInputRef}
              onChange={handleResumeChange}
            />
            {resume ? (
              <div className="prep-file-selected">
                <span className="prep-file-badge">PDF</span>
                <span className="prep-file-name" title={resume.name}>{resume.name}</span>
                <button
                  className="prep-remove-file"
                  type="button"
                  aria-label="Remove resume"
                  onClick={() => {
                    setResume(null)
                    resumeInputRef.current.value = ''
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="prep-upload-box" htmlFor="resume">
                <span className="prep-upload-icon"><UploadIcon /></span>
                <span><strong>Choose a PDF to upload</strong><small>PDF only · Up to 3 MB</small></span>
                <span className="prep-browse-button">Browse</span>
              </label>
            )}
          </div>

          <div className="prep-field">
            <div className="prep-label-row">
              <label htmlFor="selfDescription">About you</label>
              <span>Your background and goals</span>
            </div>
            <textarea
              id="selfDescription"
              name="selfDescription"
              value={selfDescription}
              onChange={(event) => setSelfDescription(event.target.value)}
              placeholder="Describe your experience, strengths, projects, goals, and what you want to improve."
              rows={7}
              required
            />
          </div>

          <div className="prep-field">
            <div className="prep-label-row">
              <label htmlFor="jobDescription">Job description</label>
              <span>Paste the role you are applying for</span>
            </div>
            <textarea
              id="jobDescription"
              name="jobDescription"
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the responsibilities and requirements from the job post."
              rows={12}
              required
            />
          </div>

          {error && (
            <div className="prep-error" role="alert">
              <span>{error}</span>
              {!user && !isAuthLoading && (
                <Link to="/login">Log in</Link>
              )}
            </div>
          )}

          <button className="prep-submit" type="submit" disabled={isSubmitting || isAuthLoading}>
            {isSubmitting ? (
              <><span className="prep-spinner" /> Generating your report…</>
            ) : (
              <>Generate interview report <ArrowIcon /></>
            )}
          </button>
          <p className="prep-form-footnote">Your report will appear here after generation.</p>
        </form>

        <aside className="prep-side-panel">
          <span className="prep-side-kicker">YOUR REPORT INCLUDES</span>
          <h2>Everything to focus your prep.</h2>
          <ul>
            <li><span>01</span><div><strong>Role match score</strong><small>See how your profile aligns with the role.</small></div></li>
            <li><span>02</span><div><strong>Interview questions</strong><small>Practice technical and behavioral questions.</small></div></li>
            <li><span>03</span><div><strong>Skill gaps &amp; plan</strong><small>Get clear priorities and next steps.</small></div></li>
          </ul>
          <div className="prep-side-note">
            <span className="prep-side-note-dot" />
            <span>Use specific, honest details for the most relevant guidance.</span>
          </div>
        </aside>

        {report && (
          <section className="prep-report" aria-live="polite">
            <ReportViewer report={report} onDone={() => setIsDoneDialogOpen(true)} />
          </section>
        )}
      </div>

      <footer className="prep-footer">InterviewPrep <span>·</span> Prepare with purpose.</footer>
      <ConfirmDialog
        isOpen={isDoneDialogOpen}
        title="Done with this report?"
        message="This report is saved to your account. Confirm to clear the form and start another report, or cancel to keep reviewing it."
        confirmLabel="Start a new report"
        onCancel={() => setIsDoneDialogOpen(false)}
        onConfirm={handleDone}
      />
    </main>
  )
}

export default Home
