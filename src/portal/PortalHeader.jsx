import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Bell, Search, Menu, ChevronDown, User, LogOut, Settings, Home, Clock } from 'lucide-react'

const announcements = [
  '📢 Musyawarah Desa RKPDesa 2025 — Balai Desa, 15 Juni 2024',
  '🌿 Penerimaan Nasabah Bank Sampah Baru — Setiap Senin & Rabu',
  '⚡ Program Subsidi Panel Surya Tahap II — Daftarkan Rumah Anda',
  '🎯 Peluncuran Portal Smart Village Desa Sarimukti',
  '📊 Laporan APBDes Semester I 2024 telah dipublikasikan',
]

export default function PortalHeader({ onMenuToggle }) {
  const [tickerIndex, setTickerIndex] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [now, setNow] = useState(new Date())
  const dropRef = useRef(null)

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = now.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

  // Ticker cycling
  useEffect(() => {
    const t = setInterval(() => setTickerIndex(i => (i + 1) % announcements.length), 4000)
    return () => clearInterval(t)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropdownOpen(false)
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      {/* Top bar — ticker */}
      <div className="bg-[#166534] text-white text-[11px] font-semibold overflow-hidden h-7 flex items-center">
        <span className="shrink-0 px-3 bg-emerald-800 h-full flex items-center font-black uppercase tracking-wider text-[10px] border-r border-emerald-700">
          INFO
        </span>
        <div className="flex-1 px-4 overflow-hidden">
          <p
            key={tickerIndex}
            className="truncate"
            style={{ animation: 'tickerSlide 0.4s ease-out' }}
          >
            {announcements[tickerIndex]}
          </p>
        </div>
      </div>

      {/* Main header row */}
      <div className="flex items-center gap-4 px-4 lg:px-6 h-14">
        {/* Hamburger (mobile) */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden text-gray-500 hover:text-[#166534] transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={22} />
        </button>

        {/* Portal name */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src="/assets/ecosari-logo.png"
            alt="EcoSari"
            className="h-8 w-auto object-contain hidden sm:block"
          />
          <div className="hidden md:block">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-600 leading-none">
              Sistem Informasi Desa
            </p>
            <p className="text-sm font-extrabold text-[#1a1a2e] font-poppins leading-tight">
              PORTAL DESA SARIMUKTI
            </p>
          </div>
        </div>

        <div className="flex-1" />

        {/* Live Clock */}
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
            placeholder="Cari informasi..."
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full font-inter"
          />
        </div>

        <div className="flex items-center gap-1" ref={dropRef}>
          {/* Notification */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(o => !o); setDropdownOpen(false) }}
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
                  { icon: '📊', title: 'Data Bank Sampah diperbarui', time: '5 menit lalu' },
                  { icon: '⚡', title: 'Laporan Energi bulan Juni tersedia', time: '1 jam lalu' },
                  { icon: '🌿', title: 'Sensor AQI Dusun I kembali aktif', time: '3 jam lalu' },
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

          {/* Admin profile */}
          <div className="relative">
            <button
              onClick={() => { setDropdownOpen(o => !o); setNotifOpen(false) }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                A
              </div>
              <span className="hidden sm:block text-sm font-bold text-slate-700 font-poppins">Admin</span>
              <ChevronDown size={14} className={`text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 top-11 w-52 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-xs font-black text-slate-800 font-poppins">Admin Desa</p>
                  <p className="text-[11px] text-gray-400 font-semibold">admin@sarimukti.desa.id</p>
                </div>
                {[
                  { icon: User, label: 'Profil Saya' },
                  { icon: Settings, label: 'Pengaturan' },
                  { icon: Home, label: 'Kembali ke Beranda', to: '/' },
                ].map(({ icon: Icon, label, to }) =>
                  to ? (
                    <Link key={label} to={to} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-sm text-slate-600 font-semibold">
                      <Icon size={15} className="text-gray-400" />{label}
                    </Link>
                  ) : (
                    <button key={label} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-sm text-slate-600 font-semibold">
                      <Icon size={15} className="text-gray-400" />{label}
                    </button>
                  )
                )}
                <div className="border-t border-gray-100">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-sm text-red-500 font-semibold">
                    <LogOut size={15} />Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tickerSlide {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  )
}
