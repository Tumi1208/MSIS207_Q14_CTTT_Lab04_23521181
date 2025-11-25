import { createContext, useContext } from 'react'
import useLocalStorage from './hooks/useLocalStorage'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(
    'lab4-authenticated',
    false,
  )
  const [user, setUser] = useLocalStorage('lab4-user', '')

  const login = (username = 'guest') => {
    setIsAuthenticated(true)
    setUser(username || 'guest')
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
