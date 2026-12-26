import { Link } from 'react-router'
import { useAuth } from '../../auth/auth.context.jsx'
import './Landing.scss'

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" />
  </svg>
)

const SparkIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z" />
    <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
  </svg>
)

const features = [
  {
    number: '01',
    title: 'See your role match',
    description: 'Get a score that compares your resume and background with the job requirements.'
  },
  {
    number: '02',
    title: 'Know what to practice',
    description: 'Review tailored technical and behavioral questions, with guidance for answering.'
  },
  {
    number: '03',
    title: 'Build a prep plan',
    description: 'Identify skill gaps and get practical next steps based on the role you want.'
  }
]

const steps = [
  'Upload your resume as a PDF.',
  'Add your self-description and the full job description.',
  'Review your generated report and preparation plan.'
]

const Landing = () => {
  const { user } = useAuth()
  const startPath = user ? '/app' : '/register'

  return (
    <main className="public-landing">
      <header className="public-header">
        <Link className="public-brand" to="/" aria-label="InterviewPrep home">
          <span className="public-brand-mark"><SparkIcon /></span>
          <span>InterviewPrep<span>.</span></span>
        </Link>

        <nav className="public-nav" aria-label="Main navigation">
          <a href="#what-you-get">What you get</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <div className="public-header-actions">
          {user ? (
            <Link className="public-login-link" to="/app">My workspace</Link>
          ) : (
            <>
              <Link className="public-login-link" to="/login">Log in</Link>
              <Link className="public-header-cta" to="/register">Create account <ArrowIcon /></Link>
            </>
          )}
        </div>
      </header>

      <section className="public-hero">
        <div className="public-hero-copy">
          <span className="public-eyebrow"><span /> YOUR INTERVIEW PREP, IN ONE PLACE</span>
          <h1>Know what to expect.<br /><span>Know how to prepare.</span></h1>
          <p>
            Turn your resume and a job posting into a personal interview report:
            role match, practice questions, skill gaps, and a preparation plan.
          </p>
          <div className="public-hero-actions">
            <Link className="public-primary-cta" to={startPath}>
              {user ? 'Open my workspace' : 'Create my free account'} <ArrowIcon />
            </Link>
            {!user && <Link className="public-secondary-cta" to="/login">I already have an account</Link>}
          </div>
          <div className="public-input-note">
            <span className="public-note-check">✓</span>
            <span>Start with a PDF resume, your introduction, and the job description.</span>
          </div>
        </div>

        <div className="public-preview" aria-label="Preview of the interview report">
          <div className="public-preview-top">
            <span><i /> REPORT PREVIEW</span>
            <SparkIcon />
          </div>
          <div className="public-preview-title">
            <span>YOUR INTERVIEW BRIEF</span>
            <h2>Preparation, focused on your next role.</h2>
          </div>
          <div className="public-preview-score">
            <div className="public-score-ring"><span>↗</span></div>
            <div><strong>Role match</strong><small>See where your experience aligns.</small></div>
            <span className="public-preview-arrow">01</span>
          </div>
          <div className="public-preview-score">
            <div className="public-score-ring"><span>Q</span></div>
            <div><strong>Interview questions</strong><small>Technical and behavioral practice.</small></div>
            <span className="public-preview-arrow">02</span>
          </div>
          <div className="public-preview-score">
            <div className="public-score-ring"><span>✓</span></div>
            <div><strong>Skill gaps &amp; prep plan</strong><small>Clear priorities and practical next steps.</small></div>
            <span className="public-preview-arrow">03</span>
          </div>
          <div className="public-preview-footer"><span /> Personalized to your resume and the role</div>
        </div>
      </section>

      <section className="public-features" id="what-you-get">
        <div className="public-section-heading">
          <span className="public-section-kicker">WHAT YOUR REPORT COVERS</span>
          <h2>Everything you need to prepare <span>with direction.</span></h2>
        </div>
        <div className="public-feature-grid">
          {features.map((feature) => (
            <article className="public-feature-card" key={feature.number}>
              <span className="public-feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="public-how" id="how-it-works">
        <div>
          <span className="public-section-kicker">HOW IT WORKS</span>
          <h2>Three steps.<br /><span>One tailored report.</span></h2>
        </div>
        <ol>
          {steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="public-bottom-cta">
        <div>
          <span className="public-section-kicker">READY WHEN YOU ARE</span>
          <h2>Start preparing for the role you want.</h2>
        </div>
        <Link className="public-primary-cta" to={startPath}>
          {user ? 'Go to my workspace' : 'Get started'} <ArrowIcon />
        </Link>
      </section>

      <footer className="public-footer">
        <Link className="public-brand" to="/">
          <span className="public-brand-mark"><SparkIcon /></span>
          <span>InterviewPrep<span>.</span></span>
        </Link>
        <span>Explore first. Prepare when you are ready.</span>
        <div>
          {!user && <Link to="/login">Log in</Link>}
          {!user && <Link to="/register">Create account</Link>}
          {user && <Link to="/app">My workspace</Link>}
        </div>
      </footer>
    </main>
  )
}

export default Landing
