import { useNavigate } from 'react-router-dom'
import { LogOut, Mail, Phone, Building2, IdCard, TreePine } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const ROLE_COLORS = {
  'Kepala Desa': { bg: 'from-yellow-500 to-amber-600', badge: 'bg-yellow-100 text-yellow-800' },
  'Sekretaris Desa': { bg: 'from-blue-500 to-blue-700', badge: 'bg-blue-100 text-blue-800' },
  'Kaur Tata Usaha dan Umum': { bg: 'from-purple-500 to-purple-700', badge: 'bg-purple-100 text-purple-800' },
  'Kaur Keuangan': { bg: 'from-green-500 to-green-700', badge: 'bg-green-100 text-green-800' },
  'Kaur Perencanaan': { bg: 'from-teal-500 to-teal-700', badge: 'bg-teal-100 text-teal-800' },
  'Kasi Pemerintahan': { bg: 'from-red-500 to-red-700', badge: 'bg-red-100 text-red-800' },
  'Kasi Kesejahteraan': { bg: 'from-pink-500 to-pink-700', badge: 'bg-pink-100 text-pink-800' },
  'Kasi Pelayanan': { bg: 'from-orange-500 to-orange-700', badge: 'bg-orange-100 text-orange-800' },
  'Kepala Dusun I': { bg: 'from-emerald-500 to-emerald-700', badge: 'bg-emerald-100 text-emerald-800' },
  'Kepala Dusun II': { bg: 'from-cyan-500 to-cyan-700', badge: 'bg-cyan-100 text-cyan-800' },
  'Kepala Dusun III': { bg: 'from-indigo-500 to-indigo-700', badge: 'bg-indigo-100 text-indigo-800' },
}

export default function ProfileSidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const roleStyle = ROLE_COLORS[user?.role] || { bg: 'from-emerald-500 to-emerald-700', badge: 'bg-emerald-100 text-emerald-800' }

  const initials = user?.name
    ? user.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
    : 'U'

  const loginDate = user?.loginAt
    ? new Date(user.loginAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '-'

  const content = (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #0f2419 0%, #0a1a0f 100%)' }}>

      {/* Brand top */}
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg">
            <TreePine className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400 leading-none">Portal Admin</p>
            <p className="text-sm font-extrabold text-white leading-tight font-poppins">Desa Sarimukti</p>
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div className="px-5 py-6 border-b border-white/10">
        {/* Avatar */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${roleStyle.bg} flex items-center justify-center shadow-xl mb-3 text-white text-2xl font-extrabold font-poppins`}>
            {initials}
          </div>
          <h2 className="text-white font-extrabold text-base font-poppins leading-tight mb-1">
            {user?.name || 'Pengguna'}
          </h2>
          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${roleStyle.badge}`}>
            {user?.role || '-'}
          </span>
        </div>

        {/* Info rows */}
        <div className="space-y-3">
          <InfoRow icon={IdCard} label="NIP" value={user?.nip || '-'} />
          <InfoRow icon={Mail} label="Email" value={user?.email || '-'} truncate />
          <InfoRow icon={Phone} label="Telepon" value={user?.phone || '-'} />
        </div>
      </div>

      {/* Office info */}
      <div className="px-5 py-5 border-b border-white/10">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 mb-3">Informasi Kantor</p>
        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
          <div className="flex items-start gap-2.5">
            <Building2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-white text-xs font-bold leading-snug">Kantor Desa Sarimukti</p>
              <p className="text-white/40 text-[10px] font-semibold mt-0.5 leading-relaxed">
                Kec. Cipatat, Kab. Bandung Barat<br />Jawa Barat 40554
              </p>
              <p className="text-white/40 text-[10px] font-semibold mt-1">
                📞 (022) 6803-XXXX
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Session info */}
      <div className="px-5 py-4 border-b border-white/10">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 mb-3">Sesi Login</p>
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-white/40 text-[10px] font-semibold">Login pada</span>
            <span className="text-white/70 text-[10px] font-bold">{loginDate}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/40 text-[10px] font-semibold">Status</span>
            <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse inline-block" />
              Aktif
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Logout */}
      <div className="px-4 pb-6 pt-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={15} />
          Keluar dari Portal
        </button>
        <p className="text-center text-white/20 text-[9px] font-bold uppercase tracking-wider mt-3">
          © 2024 EcoSari Smart Village
        </p>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] shrink-0 h-screen sticky top-0 overflow-hidden shadow-2xl">
        {content}
      </aside>

      {/* Mobile overlay + drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <aside className="relative w-[260px] h-full shadow-2xl overflow-hidden">
            {content}
          </aside>
        </div>
      )}
    </>
  )
}

function InfoRow({ icon: Icon, label, value, truncate }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={13} className="text-emerald-400 mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-white/30 text-[9px] font-bold uppercase tracking-wider leading-none mb-0.5">{label}</p>
        <p className={`text-white/80 text-[11px] font-semibold leading-snug ${truncate ? 'truncate' : ''}`}>{value}</p>
      </div>
    </div>
  )
}
