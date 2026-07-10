import { motion } from 'framer-motion'
import {
  User, Users, Map, BarChart2, Newspaper,
  Trash2, Zap, Layers, FileText, Settings
} from 'lucide-react'

const TABS = [
  { id: 'data-pribadi',       label: 'Data Pribadi',        icon: User,      color: 'text-blue-500' },
  { id: 'data-kependudukan',  label: 'Data Kependudukan',   icon: Users,     color: 'text-green-500' },
  { id: 'data-wilayah',       label: 'Data Wilayah',        icon: Map,       color: 'text-teal-500' },
  { id: 'data-statistik',     label: 'Data Statistik',      icon: BarChart2, color: 'text-purple-500' },
  { id: 'publikasi-desa',     label: 'Publikasi Desa',      icon: Newspaper, color: 'text-orange-500' },
  { id: 'bank-sampah',        label: 'Bank Sampah',         icon: Trash2,    color: 'text-emerald-500' },
  { id: 'energi-desa',        label: 'Energi Desa',         icon: Zap,       color: 'text-yellow-500' },
  { id: 'site-plan',          label: 'Site Plan',           icon: Layers,    color: 'text-cyan-500' },
  { id: 'dokumen-desa',       label: 'Dokumen Desa',        icon: FileText,  color: 'text-rose-500' },
  { id: 'pengaturan',         label: 'Pengaturan',          icon: Settings,  color: 'text-gray-500' },
]

export { TABS }

export default function TabNav({ activeTab, onChange }) {
  return (
    <div className="bg-white border-b border-gray-100 sticky top-[81px] z-30 shadow-sm">
      <div className="flex overflow-x-auto scrollbar-hide px-4 lg:px-6 gap-1 py-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {TABS.map(({ id, label, icon: Icon, color }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 shrink-0 ${
                active
                  ? 'text-white shadow-lg'
                  : 'text-gray-500 hover:text-slate-800 hover:bg-gray-100'
              }`}
              style={active ? { background: 'linear-gradient(135deg, #166534, #15803d)' } : {}}
            >
              <Icon size={14} className={active ? 'text-white' : color} />
              {label}
              {active && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-xl -z-10"
                  style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  )
}
