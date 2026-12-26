import './ReportViewer.scss'

const formattedDate = (date) => {
  if (!date) return ''

  const parsedDate = new Date(date)
  return Number.isNaN(parsedDate.getTime())
    ? ''
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(parsedDate)
}

const ReportViewer = ({ report, onDone }) => (
  <article className="report-print-root">
    <header className="report-viewer-header">
      <div>
        <span className="report-viewer-kicker">INTERVIEW PREPARATION REPORT</span>
        <h1>Your personalized report</h1>
        {formattedDate(report.createdAt) && <p>Generated {formattedDate(report.createdAt)}</p>}
      </div>
      <div className="report-viewer-score">
        <strong>{report.matchScore}</strong>
        <span>out of 100</span>
      </div>
    </header>

    <div className="report-viewer-summary">
      <span>ROLE MATCH</span>
      <div className="report-viewer-score-track">
        <span style={{ width: `${Math.min(100, Math.max(0, report.matchScore))}%` }} />
      </div>
    </div>

    <div className="report-viewer-actions">
      <button className="report-viewer-done" type="button" onClick={onDone}>Done</button>
      <button className="report-viewer-download" type="button" onClick={() => window.print()}>
        Download PDF
      </button>
    </div>

    <div className="report-viewer-grid">
      <section className="report-viewer-section">
        <h2>Technical questions</h2>
        {report.technicalQuestions?.length ? report.technicalQuestions.map((item, index) => (
          <article className="report-viewer-question" key={`${item.question}-${index}`}>
            <h3>{item.question}</h3>
            <p className="report-viewer-intention">{item.intention}</p>
            <p>{item.answer}</p>
          </article>
        )) : <p className="report-viewer-empty">No technical questions in this report.</p>}
      </section>

      <section className="report-viewer-section">
        <h2>Behavioral questions</h2>
        {report.behavioralQuestions?.length ? report.behavioralQuestions.map((item, index) => (
          <article className="report-viewer-question" key={`${item.question}-${index}`}>
            <h3>{item.question}</h3>
            <p className="report-viewer-intention">{item.intention}</p>
            <p>{item.answer}</p>
          </article>
        )) : <p className="report-viewer-empty">No behavioral questions in this report.</p>}
      </section>

      <section className="report-viewer-section">
        <h2>Skill gaps</h2>
        {report.skillGaps?.length ? (
          <ul className="report-viewer-gaps">
            {report.skillGaps.map((gap, index) => (
              <li key={`${gap.skill}-${index}`}>
                <span>{gap.skill}</span>
                <small className={`report-viewer-severity-${gap.severity?.toLowerCase()}`}>{gap.severity}</small>
              </li>
            ))}
          </ul>
        ) : <p className="report-viewer-empty">No significant skill gaps identified.</p>}
      </section>

      <section className="report-viewer-section">
        <h2>Preparation plan</h2>
        {report.preparationPlan?.length ? report.preparationPlan.map((day, index) => (
          <article className="report-viewer-plan" key={`${day.day}-${index}`}>
            <span>{day.day}</span>
            <div>
              <h3>{day.focus}</h3>
              <ul>{day.tasks?.map((task, taskIndex) => <li key={`${task}-${taskIndex}`}>{task}</li>)}</ul>
            </div>
          </article>
        )) : <p className="report-viewer-empty">No preparation plan in this report.</p>}
      </section>
    </div>
  </article>
)

export default ReportViewer
