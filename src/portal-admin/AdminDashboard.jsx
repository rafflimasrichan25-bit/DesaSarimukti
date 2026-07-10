import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AdminHeader from './AdminHeader'
import ProfileSidebar from './ProfileSidebar'
import TabNav from './TabNav'

// Panels
import DataPribadiPanel from './panels/DataPribadiPanel'
import DataKependudukanPanel from './panels/DataKependudukanPanel'
import DataWilayahPanel from './panels/DataWilayahPanel'
import DataStatistikPanel from './panels/DataStatistikPanel'
import PublikasiDesaPanel from './panels/PublikasiDesaPanel'
import BankSampahPanel from './panels/BankSampahPanel'
import EnergiDesaPanel from './panels/EnergiDesaPanel'
import SitePlanPanel from './panels/SitePlanPanel'
import DokumenDesaPanel from './panels/DokumenDesaPanel'
import PengaturanPanel from './panels/PengaturanPanel'

const PANEL_MAP = {
  'data-pribadi':       DataPribadiPanel,
  'data-kependudukan':  DataKependudukanPanel,
  'data-wilayah':       DataWilayahPanel,
  'data-statistik':     DataStatistikPanel,
  'publikasi-desa':     PublikasiDesaPanel,
  'bank-sampah':        BankSampahPanel,
  'energi-desa':        EnergiDesaPanel,
  'site-plan':          SitePlanPanel,
  'dokumen-desa':       DokumenDesaPanel,
  'pengaturan':         PengaturanPanel,
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('data-pribadi')

  const ActivePanel = PANEL_MAP[activeTab] || DataPribadiPanel

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-inter overflow-hidden">
      {/* Left profile sidebar */}
      <ProfileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Right content column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <AdminHeader onMenuToggle={() => setSidebarOpen(o => !o)} />

        {/* Tab navigation */}
        <TabNav activeTab={activeTab} onChange={(tab) => setActiveTab(tab)} />

        {/* Panel content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="min-h-full"
            >
              <ActivePanel />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
