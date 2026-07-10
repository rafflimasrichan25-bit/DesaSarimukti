import { useState } from 'react'
import { Link } from 'react-router-dom'

const menuData = {
  'Eco Industry': {
    title: 'Mewujudkan Desa Hijau melalui Integrasi Pengelolaan Sampah dan Energi Terbarukan dan Hamparan Jagung Industri',
    description: 'Membuka Lapangan Kerja Baru Melalui Hilirisasi Pertanian Jagung dan Modernisasi Pengelolaan Limbah Berbasis Teknologi Hijau',
  },
  'Data Wilayah': {
    title: 'Visualisasi Data Wilayah & Demografis Desa Sarimukti Berbasis GIS',
    description: 'Mengintegrasikan pemetaan tata ruang desa dengan statistik kependudukan secara akurat untuk perencanaan pembangunan berkelanjutan.',
  },
  'Energi Desa': {
    title: 'Swasembada Energi Bersih dengan Pemanfaatan Biomassa & Solar',
    description: 'Mengembangkan ketahanan energi desa mandiri melalui instalasi panel surya pintar dan energi mikrohidro ramah lingkungan.',
  },
  'Bank Sampah': {
    title: 'Sistem Manajemen Sirkular Bank Sampah Digital Desa Sarimukti',
    description: 'Mendorong warga mengkonversi sampah rumah tangga menjadi tabungan saldo digital BUMDes untuk memperkuat ekonomi sirkular.',
  },
  'Site Plan': {
    title: 'Site Plan Terpadu Perencanaan Tata Ruang Eco-Industrial',
    description: 'Memetakan klaster industri hijau, zona pertanian jagung organik, pemukiman lestari, dan wilayah perlindungan alam.',
  },
  'Smart Environment': {
    title: 'Jejaring IoT Pemantau Parameter Kualitas Lingkungan & Udara',
    description: 'Penerapan sensor Internet of Things (IoT) untuk pemantauan kualitas air, kelembaban tanah, dan indeks udara secara real-time.',
  },
  "SDG's Desa": {
    title: "Realisasi Target SDG's Desa untuk Kesejahteraan Inklusif Warga",
    description: 'Komitmen penuh terhadap 18 target pembangunan berkelanjutan tingkat desa guna mewujudkan keadilan sosial dan ekologis.',
  },
}

const menuIcons = {
  'Eco Industry':      '🏭',
  'Data Wilayah':      '🗺️',
  'Energi Desa':       '⚡',
  'Bank Sampah':       '♻️',
  'Site Plan':         '📐',
  'Smart Environment': '🌿',
  "SDG's Desa":        '🌍',
}

export default function EcoIndustrySection() {
  const [activeItem, setActiveItem] = useState('Eco Industry')
  const [isAccordionOpen, setIsAccordionOpen] = useState(false)

  const activeContent = menuData[activeItem]

  return (
    <section id="publikasi" className="bg-white py-20 font-inter text-left">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm]">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

          {/* ── LEFT PANEL — Full-height Sidebar ── */}
          <div className="lg:col-span-4 flex flex-col">

            {/* Mobile Accordion Toggle */}
            <div className="lg:hidden w-full mb-2">
              <button
                onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-[#166534] text-white rounded-xl font-bold font-poppins shadow-md text-sm"
              >
                <span>{menuIcons[activeItem]} Menu: {activeItem}</span>
                <span className="text-xs transition-transform duration-200">
                  {isAccordionOpen ? '▲' : '▼'}
                </span>
              </button>
            </div>

            {/* Sidebar — Desktop always visible, mobile collapsible */}
            <div
              className={`
                bg-[#F0FDF4] rounded-2xl border border-[#DCFCE7] shadow-md
                flex-col h-full
                hidden lg:flex
                ${isAccordionOpen ? '!flex' : ''}
              `}
            >
              {/* Sidebar Header */}
              <div className="px-6 pt-6 pb-4 border-b border-[#DCFCE7]">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#166534] font-poppins">
                  <span className="w-2 h-2 rounded-full bg-[#166534] animate-pulse" />
                  Eco Industry Portal
                </span>
                <h3 className="text-lg font-extrabold text-[#14532D] mt-1 font-poppins leading-tight">
                  Pilih Modul
                </h3>
              </div>

              {/* Menu Items — flex-col justify-between fills height */}
              <ul className="flex flex-col flex-1 justify-between p-4 gap-1.5">
                {Object.keys(menuData).map((item) => {
                  const isActive = activeItem === item
                  return (
                    <li key={item} className="flex-1 flex">
                      <button
                        onClick={() => {
                          setActiveItem(item)
                          setIsAccordionOpen(false)
                        }}
                        className={`
                          w-full flex-1 text-left px-4 py-3 rounded-xl text-sm font-semibold
                          transition-all duration-300 font-poppins flex items-center gap-3
                          ${isActive
                            ? 'bg-[#166534] text-white shadow-md shadow-green-900/20'
                            : 'text-[#374151] hover:bg-[#DCFCE7] hover:text-[#166534]'
                          }
                        `}
                      >
                        <span className="text-base leading-none">{menuIcons[item]}</span>
                        <span className="leading-snug">{item}</span>
                        {isActive && (
                          <span className="ml-auto text-green-300 text-xs">›</span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Sidebar Footer */}
              <div className="px-6 py-4 border-t border-[#DCFCE7]">
                <p className="text-[10px] text-[#6B7280] font-semibold leading-relaxed">
                  Program unggulan Desa Sarimukti berbasis teknologi hijau dan ekonomi sirkular.
                </p>
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL — Interactive Content Card ── */}
          <div className="lg:col-span-8 flex flex-col gap-6">

            {/* Content Card */}
            <div className="bg-gradient-to-br from-[#DCFCE7]/60 to-[#F8FAFC] border border-[#DCFCE7] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden flex-1 flex flex-col justify-between">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#166534] to-[#4ADE80]" />

              <div>
                <span className="inline-block px-3 py-1 bg-[#DCFCE7] text-[#166534] text-xs font-bold uppercase tracking-wider rounded-md mb-4 font-poppins">
                  Sinergi Lestari — {activeItem}
                </span>

                <h3 className="text-[22px] md:text-[28px] lg:text-[34px] font-bold text-[#111827] leading-tight mb-4 font-poppins">
                  {activeContent.title}
                </h3>

                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
                  {activeContent.description}
                </p>
              </div>

              <Link
                to="/portal"
                className="bg-black hover:bg-gray-800 text-white px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:scale-[1.05] hover:shadow-lg shadow-black/10 flex items-center gap-2 font-poppins w-fit"
              >
                <span>Mulai Jelajahi</span>
                <span className="text-sm">→</span>
              </Link>
            </div>

            {/* Illustration */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-[16/7] bg-[#F8FAFC]">
              <img
                src="/assets/industry-illustration.jpg"
                alt="Modern Eco Industrial Park Illustration"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
