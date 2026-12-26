import { createContext, useContext } from 'react'
import { useAuthState } from './hooks/useAuthState.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const authState = useAuthState()

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}