import { motion } from 'framer-motion'
import { Zap, Wheat, Compass, Factory } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'PLTSA Terpadu',
    desc: 'Pembangkit Listrik Tenaga Sampah sebagai solusi energi bersih dan ramah lingkungan untuk seluruh warga Desa Sarimukti.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    color: 'bg-[#4CAF50]',
    gradient: 'from-[#4CAF50] to-[#2E7D32]',
  },
  {
    num: '02',
    title: 'Jagung Industri',
    desc: 'Optimalisasi 150 hektar lahan untuk komoditas pertanian jagung skala industri nasional yang memperkuat ekonomi desa.',
    icon: Wheat,
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80',
    color: 'bg-[#F5B800]',
    gradient: 'from-[#F5B800] to-[#F57C00]',
  },
  {
    num: '03',
    title: 'Eco Tourism',
    desc: 'Pengembangan wisata edukasi berbasis lingkungan dan energi yang menarik ribuan pengunjung dan pelajar setiap tahunnya.',
    icon: Compass,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80',
    color: 'bg-[#2BC4A9]',
    gradient: 'from-[#2BC4A9] to-[#0288D1]',
  },
  {
    num: '04',
    title: 'BUMDes Inovatif',
    desc: 'Sistem permintaan terpadu untuk meminimalkan kebutuhan pangan lokal dan memperkuat ekosistem UMKM desa berbasis digital.',
    icon: Factory,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    color: 'bg-[#0B6B3A]',
    gradient: 'from-[#0B6B3A] to-[#1B5E20]',
  },
]

export default function Programs() {
  return (
    <section
      id="roadmap"
      className="relative py-20 lg:py-28 bg-white overflow-hidden font-inter text-left"
      aria-labelledby="programs-heading"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-72 h-72 bg-green-50/60 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-50/40 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-[#0B6B3A] text-xs font-bold uppercase tracking-wider mb-4">
            <Compass className="w-3.5 h-3.5 text-[#4CAF50]" aria-hidden="true" />
            <span className="font-poppins">Alur Strategis</span>
          </div>
          <h2
            id="programs-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4 font-poppins max-w-3xl mx-auto leading-tight"
          >
            Sinergi Inovasi untuk Masa Depan Sarimukti yang Lebih Hijau
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto font-medium">
            Tahapan pembangunan ekologi lestari dan ekonomi sirkular terpadu secara bertahap demi kemandirian masyarakat.
          </p>
        </div>

        {/* Timeline steps */}
        <div className="relative">
          {/* Vertical connector */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#A5D6A7] via-[#2E7D32] to-[#A5D6A7] -translate-x-1/2 hidden md:block" aria-hidden="true" />

          <ol className="space-y-12 md:space-y-20">
            {steps.map((step, idx) => {
              const Icon = step.icon
              const isEven = idx % 2 === 1
              return (
                <motion.li
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-12 relative w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step badge (center, desktop) */}
                  <div
                    className="absolute left-6 md:left-1/2 top-0 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
                    aria-hidden="true"
                  >
                    <div className={`w-11 h-11 rounded-full ${step.color} border-4 border-white text-white font-black flex items-center justify-center shadow-lg text-xs font-poppins`}>
                      {step.num}
                    </div>
                  </div>

                  {/* Thumbnail */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0">
                    <motion.div
                      whileHover={{ scale: 1.03, y: -4 }}
                      transition={{ duration: 0.3 }}
                      className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-gray-100 border border-gray-100 shadow-md"
                    >
                      <img
                        src={step.image}
                        alt={`Ilustrasi ${step.title}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Gradient overlay with icon */}
                      <div className={`absolute inset-0 bg-gradient-to-tr ${step.gradient} opacity-20`} aria-hidden="true" />
                      <div className={`absolute top-3 right-3 p-2 rounded-lg ${step.color} text-white shadow-md`} aria-hidden="true">
                        <Icon className="w-4 h-4" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0 space-y-3 md:text-left">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#0B6B3A] font-poppins">
                      Langkah {step.num}
                    </span>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight font-poppins">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{step.desc}</p>

                    {/* Progress indicator */}
                    <div className="pt-2">
                      <div className="flex items-center gap-2">
                        <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${step.gradient}`} aria-hidden="true" />
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Aktif 2026</span>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
