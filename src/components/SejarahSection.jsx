import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { History, Calendar } from 'lucide-react'

const timelineEvents = [
  {
    year: '1945',
    title: 'Berdirinya Desa Sarimukti',
    desc: 'Desa Sarimukti resmi terbentuk pasca kemerdekaan Indonesia sebagai bagian dari Kecamatan Cipatat, Kabupaten Bandung Barat, Jawa Barat.',
    side: 'left',
  },
  {
    year: '1980',
    title: 'Era Pertanian Tradisional',
    desc: 'Desa ini berkembang sebagai desa agraris tradisional dengan komoditas utama padi, palawija, dan perkebunan rakyat.',
    side: 'right',
  },
  {
    year: '2005',
    title: 'Mulai Modernisasi Infrastruktur',
    desc: 'Pembangunan infrastruktur jalan desa, balai desa, serta fasilitas umum dasar untuk mendorong konektivitas antar kampung.',
    side: 'left',
  },
  {
    year: '2015',
    title: 'Inisiasi Program Pengelolaan Sampah',
    desc: 'Berdirinya Bank Sampah pertama di Desa Sarimukti sebagai cikal bakal gerakan ekonomi sirkular berbasis lingkungan.',
    side: 'right',
  },
  {
    year: '2020',
    title: 'Lahirnya EcoSari Village',
    desc: 'Program EcoSari Village dicanangkan sebagai visi besar transformasi desa menuju Smart Village berbasis energi terbarukan dan teknologi digital.',
    side: 'left',
  },
  {
    year: '2023',
    title: 'Pembangunan PLTSa Terpadu',
    desc: 'Pembangkit Listrik Tenaga Sampah (PLTSa) Terpadu mulai beroperasi, mengubah sampah menjadi energi listrik bagi 500 kepala keluarga.',
    side: 'right',
  },
  {
    year: '2026',
    title: 'Desa Mandiri Energi',
    desc: 'Desa Sarimukti meraih status Desa Mandiri Energi dengan integrasi PLTSa, smart farming, eco-tourism, dan digitalisasi pelayanan publik.',
    side: 'left',
  },
]

export default function SejarahSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="sejarah"
      className="relative py-20 lg:py-28 bg-[#F5F5F5] overflow-hidden"
      aria-labelledby="sejarah-heading"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#E8F5E9] rounded-full blur-3xl opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[#E8F5E9] rounded-full blur-3xl opacity-40 pointer-events-none" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold uppercase tracking-wider mb-4">
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Jejak Perjalanan</span>
          </div>
          <h2
            id="sejarah-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#263238] tracking-tight mb-4"
          >
            Sejarah Desa{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Sarimukti
            </span>
          </h2>
          <p className="text-[#546E7A] text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Perjalanan panjang transformasi dari desa agraris tradisional menuju desa cerdas berkelanjutan.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-line" aria-hidden="true" />

          <ol className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.li
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className={`relative flex items-start gap-8 flex-col md:flex-row ${
                  event.side === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Card */}
                <div className={`w-full md:w-[calc(50%-2rem)] ${event.side === 'right' ? 'md:text-right' : 'md:text-left'} text-left md:pl-0 pl-10`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-[#A5D6A7] shadow-sm hover:shadow-xl hover:shadow-green-900/5 transition-all duration-500 group"
                  >
                    <div className={`flex items-center gap-2 mb-3 ${event.side === 'right' ? 'md:justify-end' : ''}`}>
                      <Calendar className="w-3.5 h-3.5 text-[#66BB6A]" aria-hidden="true" />
                      <time
                        dateTime={event.year}
                        className="text-[#2E7D32] text-xs font-extrabold uppercase tracking-wider"
                      >
                        {event.year}
                      </time>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#263238] mb-2 group-hover:text-[#2E7D32] transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#546E7A] leading-relaxed">{event.desc}</p>
                  </motion.div>
                </div>

                {/* Center dot – desktop */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center" aria-hidden="true">
                  <div className="w-5 h-5 rounded-full bg-[#2E7D32] border-4 border-white shadow-md z-10" />
                </div>

                {/* Dot – mobile */}
                <div className="absolute left-[20px] -translate-x-1/2 md:hidden flex items-center justify-center" aria-hidden="true">
                  <div className="w-4 h-4 rounded-full bg-[#2E7D32] border-2 border-white shadow-md z-10" />
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
