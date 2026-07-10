import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, User, Lock, ChevronDown, Shield, AlertCircle, LogIn, Home } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const ROLES = [
  'Kepala Desa',
  'Sekretaris Desa',
  'Kaur Tata Usaha dan Umum',
  'Kaur Keuangan',
  'Kaur Perencanaan',
  'Kasi Pemerintahan',
  'Kasi Kesejahteraan',
  'Kasi Pelayanan',
  'Kepala Dusun I',
  'Kepala Dusun II',
  'Kepala Dusun III',
]

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 1,
  dur: Math.random() * 8 + 4,
  delay: Math.random() * 5,
}))

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()

  const [form, setForm] = useState({ username: '', password: '', role: '' })
  const [showPass, setShowPass] = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)

  const from = location.state?.from?.pathname || '/portal-admin'

  // Already logged in → go to portal-admin
  if (isAuthenticated) return <Navigate to="/portal-admin" replace />

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simulate network delay for realism
    await new Promise(r => setTimeout(r, 800))

    const result = login(form.username, form.password, form.role)
    setLoading(false)

    if (result.success) {
      navigate(from, { replace: true })
    } else {
      setError(result.message)
      setShake(true)
      setTimeout(() => setShake(false), 600)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a1f0f 0%, #0d2d15 30%, #0f3d20 60%, #0a2a18 100%)' }}>

      {/* Animated background particles */}
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? '#4ade80' : p.id % 3 === 1 ? '#fcd34d' : '#86efac',
            opacity: 0.3,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(252,211,77,0.06) 0%, transparent 70%)' }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(74,222,128,1) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

      {/* Back to home button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-2 text-emerald-400 hover:text-white text-sm font-semibold transition-colors group"
      >
        <Home size={16} className="group-hover:scale-110 transition-transform" />
        <span>Kembali ke Beranda</span>
      </motion.button>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full max-w-md mx-4"
      >
        {/* Card glow */}
        <div className="absolute -inset-px rounded-3xl opacity-40 blur-sm pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #4ade80, #166534, #fcd34d)' }} />

        <motion.div
          animate={shake ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="relative rounded-3xl overflow-hidden border border-white/10"
          style={{ background: 'rgba(10, 25, 15, 0.85)', backdropFilter: 'blur(20px)' }}
        >
          {/* Top accent bar */}
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #4ade80, #166534, #fcd34d)' }} />

          <div className="px-8 pt-8 pb-10">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="flex items-center justify-center mb-4"
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl"
                    style={{ background: 'linear-gradient(135deg, #166534, #14532d)' }}>
                    <img
                      src="/assets/ecosari-logo.png"
                      alt="EcoSari Logo"
                      className="w-14 h-14 object-contain"
                      onError={e => { e.target.style.display = 'none' }}
                    />
                    <Shield className="w-10 h-10 text-emerald-400 absolute" style={{ display: 'none' }} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#0a1f0f] flex items-center justify-center">
                    <Shield size={12} className="text-white" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">
                  Sistem Informasi Pemerintah Desa
                </p>
                <h1 className="text-white text-2xl font-extrabold font-poppins leading-tight">
                  Portal Perangkat Desa
                </h1>
                <p className="text-emerald-300 font-bold text-sm mt-0.5">EcoSari Village — Desa Sarimukti</p>
              </motion.div>

              {/* Divider */}
              <div className="flex items-center gap-3 mt-5">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/30 text-[10px] font-bold uppercase tracking-wider">Masuk ke Sistem</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Username */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }}>
                <label className="block text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
                  Username
                </label>
                <div className="relative group">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    id="login-username"
                    type="text"
                    autoComplete="username"
                    value={form.username}
                    onChange={e => handleChange('username', e.target.value)}
                    placeholder="Masukkan username"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/25 font-semibold outline-none transition-all focus:ring-2 focus:ring-emerald-500/50"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = 'rgba(74,222,128,0.5)'
                      e.target.style.background = 'rgba(74,222,128,0.05)'
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.1)'
                      e.target.style.background = 'rgba(255,255,255,0.05)'
                    }}
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                <label className="block text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative group">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={form.password}
                    onChange={e => handleChange('password', e.target.value)}
                    placeholder="Masukkan password"
                    required
                    className="w-full pl-11 pr-12 py-3.5 rounded-xl text-sm text-white placeholder-white/25 font-semibold outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = 'rgba(74,222,128,0.5)'
                      e.target.style.background = 'rgba(74,222,128,0.05)'
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.1)'
                      e.target.style.background = 'rgba(255,255,255,0.05)'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </motion.div>

              {/* Role dropdown */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 }}>
                <label className="block text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
                  Jabatan / Peran
                </label>
                <div className="relative">
                  <button
                    id="login-role"
                    type="button"
                    onClick={() => setRoleOpen(v => !v)}
                    className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold outline-none transition-all text-left"
                    style={{
                      background: roleOpen ? 'rgba(74,222,128,0.05)' : 'rgba(255,255,255,0.05)',
                      border: roleOpen ? '1px solid rgba(74,222,128,0.5)' : '1px solid rgba(255,255,255,0.1)',
                      color: form.role ? 'white' : 'rgba(255,255,255,0.25)',
                    }}
                  >
                    <span>{form.role || 'Pilih jabatan...'}</span>
                    <ChevronDown size={16} className={`text-white/30 transition-transform ${roleOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {roleOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute z-50 w-full mt-2 rounded-xl overflow-hidden shadow-2xl border border-white/10"
                        style={{ background: 'rgba(10,31,15,0.97)', backdropFilter: 'blur(20px)' }}
                      >
                        {ROLES.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => { handleChange('role', r); setRoleOpen(false) }}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-emerald-500/20 hover:text-emerald-300"
                            style={{ color: form.role === r ? '#4ade80' : 'rgba(255,255,255,0.7)' }}
                          >
                            {r}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl overflow-hidden"
                    style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}
                  >
                    <AlertCircle size={16} className="text-red-400 shrink-0" />
                    <span className="text-red-300 text-sm font-semibold">{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <motion.button
                id="login-submit"
                type="submit"
                disabled={loading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-extrabold text-sm text-white transition-all relative overflow-hidden mt-2"
                style={{
                  background: loading
                    ? 'rgba(74,222,128,0.3)'
                    : 'linear-gradient(135deg, #166534, #15803d)',
                  boxShadow: loading ? 'none' : '0 8px 32px rgba(22,101,52,0.5)',
                }}
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    <span>Memverifikasi...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    <span>Masuk ke Portal</span>
                  </>
                )}
              </motion.button>
            </form>

            {/* Footer note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center text-white/20 text-[11px] font-semibold mt-6"
            >
              🔒 Portal ini khusus untuk Perangkat Desa yang berwenang
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-4"
        >
          <p className="text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
            © 2024 Desa Sarimukti — EcoSari Smart Village
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
