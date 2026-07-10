import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, BarChart2, Zap, Recycle, Map, Cpu, Globe, ArrowRight } from 'lucide-react'

const tabData = [
  {
    id: 'eco-industry',
    label: 'Eco Industry',
    icon: Leaf,
    headline: 'Mewujudkan Desa Hijau melalui Integrasi Pengelolaan Sampah dan Energi Terbarukan dan Hamparan Jagung Industri.',
    desc: 'Desa Sarimukti memadukan pemanfaatan limbah menjadi listrik melalui PLTSa Terpadu serta pengelolaan lahan luas untuk penanaman komoditas pertanian bernilai tinggi, menciptakan siklus produksi bersih yang ramah lingkungan.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'data-wilayah',
    label: 'Data Wilayah',
    icon: BarChart2,
    headline: 'Visualisasi Demografis & Wilayah Desa Sarimukti Berbasis Sistem Informasi Geografis (GIS)',
    desc: 'Mengintegrasikan peta satelit tata ruang desa dengan basis data kependudukan secara real-time. Memudahkan analisis sebaran warga, potensi pertanian, zonasi perlindungan alam, dan perolehan statistik pembangunan desa secara akurat.',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'energi-desa',
    label: 'Energi Desa',
    icon: Zap,
    headline: 'Swasembada Energi Bersih dengan Pemanfaatan Biomassa & Solar Energi',
    desc: 'Membangun ketahanan energi mandiri secara berkelanjutan di tingkat desa melalui instalasi panel surya pintar (Smart Solar Panel) pada fasilitas publik desa serta stasiun pengisian daya kendaraan listrik berbasis energi terbarukan.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bank-sampah',
    label: 'Bank Sampah',
    icon: Recycle,
    headline: 'Sistem Manajemen Sirkular Bank Sampah Digital Desa Sarimukti',
    desc: 'Mendorong warga untuk mengkonversi sampah kering rumah tangga menjadi tabungan saldo digital dan poin belanja sembako. Sistem terpadu ini terintegrasi langsung dengan unit bisnis daur ulang plastik dan logam BUMDes.',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'site-plan',
    label: 'Site Plan',
    icon: Map,
    headline: 'Site Plan Terpadu Perencanaan Tata Ruang Eco-Industrial Sarimukti',
    desc: 'Peta induk perencanaan tata ruang desa masa depan yang presisi. Memetakan wilayah industri hijau pengolahan sampah terintegrasi, klaster pertanian jagung organik, pemukiman ramah ekologi, serta zona hijau pelestarian keanekaragaman hayati.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'smart-environment',
    label: 'Smart Environment',
    icon: Cpu,
    headline: 'Jejaring IoT Pemantau Parameter Kualitas Lingkungan & Udara Real-Time',
    desc: 'Penerapan sensor nirkabel berbasis Internet of Things (IoT) untuk mendeteksi tingkat kelembaban tanah pertanian, kualitas air sungai, serta indeks kadar PM2.5 udara sekitar secara real-time demi menjamin kesehatan lingkungan warga.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sdgs-desa',
    label: "SDG's Desa",
    icon: Globe,
    headline: "Realisasi 18 Target SDG's Desa untuk Kesejahteraan Inklusif Warga",
    desc: "Komitmen penuh pencapaian target Sustainable Development Goals tingkat desa: pengentasan kemiskinan lokal, perwujudan kesetaraan gender, penyediaan akses air bersih layak konsumsi, pendidikan berkualitas, dan aksi iklim terukur.",
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
]

export default function EcoIndustry() {
  const [activeTabId, setActiveTabId] = useState('eco-industry')
  const activeTab = tabData.find(t => t.id === activeTabId) || tabData[0]

  return (
    <section
      id="eco-industry"
      className="relative py-20 lg:py-28 overflow-hidden font-inter text-left"
      style={{ background: 'rgba(243,244,246,0.5)' }}
      aria-labelledby="eco-industry-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-[#0B6B3A] text-xs font-bold uppercase tracking-wider mb-4">
            <Leaf className="w-3.5 h-3.5 text-[#4CAF50]" aria-hidden="true" />
            <span className="font-poppins">Layanan Cerdas</span>
          </div>
          <h2
            id="eco-industry-heading"
            className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight font-poppins"
          >
            Eco-Industry &amp; Smart Portal
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-xl font-medium">
            Eksplorasi berbagai layanan dan data cerdas Desa Sarimukti dalam satu portal terpadu.
          </p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Tab sidebar */}
          <div
            className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none snap-x shrink-0"
            role="tablist"
            aria-label="Pilih layanan"
          >
            {tabData.map(tab => {
              const Icon = tab.icon
              const isActive = activeTabId === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`snap-center flex items-center gap-3.5 px-6 py-4 rounded-xl text-xs font-black uppercase tracking-wider text-left transition-all duration-300 border cursor-pointer whitespace-nowrap lg:whitespace-normal w-auto lg:w-full font-poppins ${
                    isActive
                      ? 'bg-[#0B6B3A] border-[#0B6B3A] text-white shadow-md shadow-green-900/10'
                      : 'bg-white border-gray-200 text-gray-500 hover:text-[#0B6B3A] hover:border-green-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F5B800]' : 'text-gray-400'}`} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Content panel */}
          <div
            className="lg:col-span-8 w-full"
            role="tabpanel"
            id={`tabpanel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0B6B3A]/5 border border-green-100 rounded-2xl p-6 sm:p-10 overflow-hidden relative"
              >
                <div className="grid md:grid-cols-12 gap-8 items-center">

                  {/* Copy */}
                  <div className="md:col-span-7 space-y-4 order-2 md:order-1 flex flex-col justify-center h-full">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#0B6B3A] inline-block px-2.5 py-1 bg-white rounded-md border border-green-100 w-fit font-poppins">
                      Fitur Utama • {activeTab.label}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug tracking-tight font-poppins">
                      {activeTab.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {activeTab.desc}
                    </p>
                    <div className="pt-4 mt-auto">
                      <button className="group flex items-center gap-2 px-6 py-3.5 bg-[#0B6B3A] hover:bg-[#08502B] text-white text-xs font-black uppercase tracking-wider rounded-lg shadow-md shadow-green-500/10 hover:shadow-lg transition-all duration-300 cursor-pointer font-poppins">
                        <span>Mulai Jelajahi</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="md:col-span-5 order-1 md:order-2">
                    <div className="relative rounded-xl overflow-hidden aspect-[4/3] w-full border border-green-100 shadow-inner">
                      <img
                        src={activeTab.image}
                        alt={activeTab.label}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-green-950/20 to-transparent pointer-events-none" aria-hidden="true" />
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
