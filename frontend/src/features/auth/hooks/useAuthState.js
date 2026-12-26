import { useEffect, useState } from 'react'
import { getMe, loginUser, logoutUser, registerUser } from '../services/auth.api.js'

export function useAuthState() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    let isMounted = true

    getMe()
      .then(({ user: currentUser }) => {
        if (isMounted) setUser(currentUser)
      })
      .catch((error) => {
        if (isMounted && error.message !== 'Unauthorized') {
          setAuthError(error.message)
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const login = async (formData) => {
    setIsLoading(true)
    try {
      const data = await loginUser(formData)
      setUser(data.user)
      return data
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (formData) => {
    setIsLoading(true)
    try {
      const data = await registerUser(formData)
      setUser(data.user)
      return data
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setIsLoading(true)
    try {
      await logoutUser()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  return { user, isLoading, authError, login, register, logout }
}
