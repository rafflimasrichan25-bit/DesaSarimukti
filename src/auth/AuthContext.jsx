import { createContext, useContext, useState, useEffect } from 'react'

// ── Mock credentials ──────────────────────────────────────────────────────────
const MOCK_USERS = [
  {
    username: 'ciandra',
    password: 'r2345678',
    name: 'Ciandra Ramadhani',
    nip: '199203152015031001',
    email: 'ciandra@sarimukti.desa.id',
    phone: '0812-3456-7890',
  },
]

const STORAGE_KEY = 'ecosari_auth_user'

// ── Context ───────────────────────────────────────────────────────────────────
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  // Persist to localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  /**
   * login(username, password, role)
   * Returns { success: true } or { success: false, message: '...' }
   */
  const login = (username, password, role) => {
    const found = MOCK_USERS.find(
      (u) =>
        u.username.toLowerCase() === username.trim().toLowerCase() &&
        u.password === password
    )

    if (!found) {
      return { success: false, message: 'Username atau Password tidak valid' }
    }

    if (!role) {
      return { success: false, message: 'Pilih jabatan / peran terlebih dahulu' }
    }

    const sessionUser = {
      ...found,
      role,
      loginAt: new Date().toISOString(),
    }

    setUser(sessionUser)
    return { success: true }
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
