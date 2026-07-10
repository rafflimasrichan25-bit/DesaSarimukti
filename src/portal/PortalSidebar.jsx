import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Factory, Zap, Trash2, Map,
  Leaf, Target, ChevronRight, X, TreePine, Home, ArrowLeft,
  Users2, Landmark
} from 'lucide-react'

const navItems = [
  { to: '/portal',                   icon: LayoutDashboard, label: 'Dashboard Utama',    exact: true },
  { to: '/portal/eco-industry',      icon: Factory,         label: 'Eco Industry' },
  { to: '/portal/energi-desa',       icon: Zap,             label: 'Energi Terbarukan' },
  { to: '/portal/bank-sampah',       icon: Trash2,          label: 'Bank Sampah' },
  { to: '/portal/site-plan',         icon: Map,             label: 'Site Plan Desa' },
  { to: '/portal/smart-environment', icon: Leaf,            label: 'Smart Environment' },
  { to: '/portal/sdgs-desa',         icon: Target,          label: 'SDGs Desa' },
  { to: '/portal/sotk-desa',         icon: Users2,          label: 'SOTK Desa' },
  { to: '/portal/keuangan-desa',     icon: Landmark,        label: 'Keuangan Desa' },
]

export default function PortalSidebar({ isOpen, onClose }) {
  const location = useLocation()

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0F2419] text-white">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg">
            <TreePine className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-400 leading-none">Portal Desa</p>
            <p className="text-sm font-extrabold text-white leading-tight font-poppins">Desa Sarimukti</p>
          </div>
        </div>
        <button onClick={onClose} className="lg:hidden text-white/50 hover:text-white transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 px-3 mb-3">Menu Utama</p>
        {navItems.map(({ to, icon: Icon, label, exact }) => {
          const isActive = exact
            ? location.pathname === to
            : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                isActive
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/40'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
              }`}
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-white' : 'text-white/50 group-hover:text-emerald-400'}`} size={18} />
              <span className="flex-1 font-poppins">{label}</span>
              {isActive && <ChevronRight size={14} className="opacity-70" />}
            </NavLink>
          )
        })}
      </nav>

      {/* Back to Landing Page */}
      <div className="px-3 pb-2">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-white/50 hover:text-white hover:bg-emerald-900/40 transition-all duration-200 group"
        >
          <ArrowLeft className="w-4 h-4 shrink-0 text-white/40 group-hover:text-emerald-400 transition-colors" />
          <span className="flex-1 font-poppins">Kembali ke Beranda</span>
          <Home size={14} className="opacity-40 group-hover:opacity-80 transition-opacity" />
        </Link>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10 shrink-0">
        <div className="bg-emerald-900/50 rounded-xl p-3 border border-emerald-700/30">
          <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider mb-1">Versi Sistem</p>
          <p className="text-white text-xs font-semibold">Smart Village v1.0</p>
          <p className="text-white/40 text-[10px] mt-0.5">© 2024 Desa Sarimukti</p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] shrink-0 h-screen sticky top-0 overflow-hidden shadow-2xl">
        {sidebarContent}
      </aside>

      {/* Mobile overlay + drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <aside className="relative w-[260px] h-full shadow-2xl overflow-hidden">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
