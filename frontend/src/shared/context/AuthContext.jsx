import { createContext, useState } from 'react'
import { loginRequest, getStoredUser, clearStoredUser } from '@/modules/auth/models/auth.model'
import { apiClient } from '@/shared/services/apiClient'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())

  const login = async (email, password) => {
    const result = await loginRequest(email, password)
    if (result.success) {
      setUser(result.user)
    }
    return result
  }

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout')
    } catch {
      // Best-effort — the local session is cleared regardless.
    }
    clearStoredUser()
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
