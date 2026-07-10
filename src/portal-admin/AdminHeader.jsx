import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Search, Menu, ChevronDown, LogOut, Home, Clock, Shield } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const ANNOUNCEMENTS = [
  '📢 Selamat datang di Portal Admin Perangkat Desa EcoSari',
  '📊 Data Kependudukan Semester I 2024 siap diperbarui',
  '⚡ Monitoring Energi Desa — PLTS Dusun III aktif',
  '🌿 Bank Sampah — Pendaftaran Nasabah Baru dibuka',
  '📋 Dokumen RKPDesa 2025 menunggu persetujuan',
]

export default function AdminHeader({ onMenuToggle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [tickerIdx, setTickerIdx] = useState(0)
  const [dropOpen, setDropOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [now, setNow] = useState(new Date())
  const dropRef = useRef(null)

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTickerIdx(i => (i + 1) % ANNOUNCEMENTS.length), 4500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false)
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = now.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

  const initials = user?.name
    ? user.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
    : 'A'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      {/* Ticker bar */}
      <div className="h-7 flex items-center overflow-hidden text-[11px] font-semibold text-white"
        style={{ background: 'linear-gradient(90deg, #14532d, #166534)' }}>
        <span className="shrink-0 px-3 h-full flex items-center font-black uppercase tracking-wider text-[10px] border-r border-white/20 bg-black/20">
          <Shield size={10} className="mr-1.5" />
          ADMIN
        </span>
        <div className="flex-1 px-4 overflow-hidden">
          <p
            key={tickerIdx}
            className="truncate"
            style={{ animation: 'tickerSlideAdmin 0.4s ease-out' }}
          >
            {ANNOUNCEMENTS[tickerIdx]}
          </p>
        </div>
        {user && (
          <span className="shrink-0 px-3 h-full flex items-center text-[10px] font-bold text-emerald-300 border-l border-white/20 bg-black/10">
            {user.role}
          </span>
        )}
      </div>

      {/* Main row */}
      <div className="flex items-center gap-4 px-4 lg:px-6 h-14">
        {/* Hamburger */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden text-gray-500 hover:text-emerald-700 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>

        {/* Branding */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src="/assets/ecosari-logo.png"
            alt="EcoSari"
            className="h-8 w-auto object-contain hidden sm:block"
          />
          <div className="hidden md:block">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-600 leading-none">
              Portal Administrasi Desa
            </p>
            <p className="text-sm font-extrabold text-slate-800 font-poppins leading-tight">
              DESA SARIMUKTI
            </p>
          </div>
        </div>

        <div className="flex-1" />

        {/* Clock */}
        <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2">
          <Clock size={13} className="text-emerald-600 shrink-0" />
          <div className="leading-none">
            <p className="text-xs font-black text-slate-800 font-mono tabular-nums tracking-wide">{timeStr}</p>
            <p className="text-[9px] font-semibold text-gray-400 mt-0.5">{dateStr}</p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 w-40 lg:w-52 focus-within:border-emerald-400 transition-colors">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Cari data..."
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-1" ref={dropRef}>
          {/* Notification */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(o => !o); setDropOpen(false) }}
              className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors relative"
            >
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-11 w-72 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                  <h4 className="font-black text-sm text-slate-800 font-poppins">Notifikasi</h4>
                  <span className="text-[10px] bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">3 baru</span>
                </div>
                {[
                  { icon: '📊', title: 'Data Bank Sampah menunggu validasi', time: '10 menit lalu' },
                  { icon: '📋', title: 'Dokumen RKPDesa baru diunggah', time: '2 jam lalu' },
                  { icon: '⚡', title: 'Laporan Energi bulan Juni tersedia', time: '3 jam lalu' },
                ].map((n, i) => (
                  <div key={i} className="flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                    <span className="text-lg shrink-0">{n.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{n.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User dropdown */}
          <div className="relative">
            <button
              onClick={() => { setDropOpen(o => !o); setNotifOpen(false) }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                {initials}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-700 font-poppins leading-none">{user?.name?.split(' ')[0]}</p>
                <p className="text-[9px] text-gray-400 font-semibold mt-0.5 truncate max-w-[80px]">{user?.role}</p>
              </div>
              <ChevronDown size={14} className={`text-gray-400 transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropOpen && (
              <div className="absolute right-0 top-12 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-extrabold text-slate-800 font-poppins">{user?.name}</p>
                  <p className="text-[11px] text-emerald-600 font-bold mt-0.5">{user?.role}</p>
                  <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{user?.email}</p>
                </div>
                <Link to="/" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-sm text-slate-600 font-semibold">
                  <Home size={15} className="text-gray-400" />Kembali ke Beranda
                </Link>
                <div className="border-t border-gray-100">
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-sm text-red-500 font-semibold">
                    <LogOut size={15} />Keluar dari Portal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tickerSlideAdmin {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  )
}
