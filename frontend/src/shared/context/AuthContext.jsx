import { createContext, useState } from 'react'
import { loginRequest, getStoredUser, clearStoredUser } from '@/utils/auth'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())

  const login = (email, password) => {
    const result = loginRequest(email, password)
    if (result.success) {
      setUser(result.user)
    }
    return result
  }

  const logout = () => {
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
