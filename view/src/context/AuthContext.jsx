import { createContext, useContext, useState } from 'react'
import { authService } from '../services/apiServices.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('sora_token'))
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sora_user')) } catch { return null }
  })

  const login = async (credentials) => {
    const { data } = await authService.login(credentials)
    localStorage.setItem('sora_token', data.tokenUser)
    localStorage.setItem('sora_user', JSON.stringify(data.UserData))
    setToken(data.tokenUser)
    setUser(data.UserData)
    return data.UserData
  }

  const register = async (details) => {
    await authService.register(details)
  }

  const logout = () => {
    localStorage.removeItem('sora_token')
    localStorage.removeItem('sora_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: Boolean(token), isAdmin: user?.role === 'admin', login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
