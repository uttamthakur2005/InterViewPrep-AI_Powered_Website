import { useNavigate } from 'react-router'
import './BackButton.scss'

const BackButton = ({ fallbackTo = '/', label = 'Back', className = '' }) => {
  const navigate = useNavigate()

  const handleBack = () => {
    const historyIndex = window.history.state?.idx
    if (Number.isInteger(historyIndex) && historyIndex > 0) {
      navigate(-1)
      return
    }

    navigate(fallbackTo, { replace: true })
  }

  return (
    <button
      className={`site-back-button ${className}`.trim()}
      type="button"
      onClick={handleBack}
      aria-label={label}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
        <path d="M15.5 10h-11m0 0L9 5.5M4.5 10 9 14.5" />
      </svg>
      <span>{label}</span>
    </button>
  )
}

export default BackButton
