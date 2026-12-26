import { Navigate } from 'react-router'
import { useAuth } from './auth.context.jsx'

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <main className="route-loading">Loading your workspace...</main>
  }

  return user ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
