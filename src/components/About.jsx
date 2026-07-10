import { motion } from 'framer-motion'
import { Leaf, Play, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react'
import EcosariLogo from '../assets/Ecosari.png'

const highlights = [
  'Pengelolaan sampah jadi energi listrik',
  'Pertanian jagung industri 150 hektar',
  'Eco-tourism berbasis lingkungan',
  'Smart Village & digitalisasi pelayanan',
]

export default function About() {
  return (
    <section
      id="ecosari-intro"
      className="relative py-20 lg:py-28 bg-white overflow-hidden font-inter text-left"
      aria-labelledby="about-heading"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-green-50 rounded-full blur-3xl opacity-60 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-50/50 rounded-full blur-3xl opacity-40 translate-x-1/3 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-[#0B6B3A] text-xs font-bold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-[#4CAF50]" aria-hidden="true" />
              <span className="font-poppins">EcoSari Village</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight font-poppins"
            >
              Menyeimbangkan{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #0B6B3A, #4CAF50)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Harmoni Alam
              </span>{' '}
              dan Keberlanjutan Teknologi
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
              <p>
                Desa Sarimukti yang terletak di Kecamatan Cipatat memiliki kekayaan luar biasa berupa potensi hutan lindung dan bentang alam yang subur. Di sisi lain, wilayah ini sempat menghadapi tantangan lahan kritis dan penumpukan limbah di sekitar kawasan pembuangan akhir.
              </p>
              <p>
                Melalui inisiatif <strong className="text-[#0B6B3A]">EcoSari Village</strong>, kami mengintegrasikan tata kelola lingkungan dengan teknologi energi bersih. Upaya ini memadukan pengelolaan sampah berkelanjutan menjadi pasokan listrik ramah lingkungan melalui sistem PLTSa Terpadu, berdampingan dengan pengembangan komoditas jagung industri berskala nasional.
              </p>
            </div>

            {/* Highlight points */}
            <ul className="space-y-2.5">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0B6B3A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-sm text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <span className="text-xs text-[#6B7280] font-bold uppercase tracking-widest bg-gray-100 px-3 py-1.5 rounded-md">
                Proyek EcoSari sejak 2022
              </span>
              <span className="text-xs text-[#0B6B3A] font-bold uppercase tracking-widest bg-green-50 px-3 py-1.5 rounded-md border border-green-100">
                Desa Mandiri Energi 2026
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            {/* Logo emblem */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 h-64 rounded-full bg-gradient-to-br from-[#0B6B3A]/8 to-[#4CAF50]/15 flex items-center justify-center p-8 border border-green-100 shadow-inner"
            >
              <div className="absolute inset-0 bg-[#4CAF50]/5 rounded-full blur-2xl animate-pulse pointer-events-none" aria-hidden="true" />
              <img
                src={EcosariLogo}
                alt="Lambang resmi EcoSari Village Desa Sarimukti"
                className="w-full h-full object-contain relative z-10"
              />
            </motion.div>

            {/* Photo thumbnails */}
            <div className="grid grid-cols-3 gap-3 w-full">
              {[
                { img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=300&q=80', caption: 'Lahan Pertanian' },
                { img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=300&q=80', caption: 'Pengolahan Kompos' },
                { img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=300&q=80', caption: 'Pembibitan Pohon' },
              ].map((item, i) => (
                <figure key={i} className="flex flex-col gap-1.5">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-gray-100 bg-gray-100 shadow-sm">
                    <img
                      src={item.img}
                      alt={item.caption}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="text-[10px] text-gray-500 font-bold text-center leading-tight">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Featured News Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="w-full"
        >
          <div className="bg-gradient-to-br from-white to-gray-50/50 border border-gray-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="grid md:grid-cols-12">

              {/* Thumbnail */}
              <div className="md:col-span-5 relative aspect-video md:aspect-auto w-full min-h-[220px] bg-gray-200 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
                  alt="KDM Bakal Ubah Sarimukti Jadi PLTS"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 rounded-full bg-[#F5B800] text-gray-900 flex items-center justify-center shadow-lg shadow-yellow-500/30 cursor-pointer"
                    aria-label="Putar video"
                  >
                    <Play className="w-6 h-6 fill-current translate-x-0.5" aria-hidden="true" />
                  </motion.button>
                </div>
              </div>

              {/* Text */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center text-left">
                <div className="flex items-center gap-2 mb-3 text-xs text-gray-400 font-bold">
                  <Calendar className="w-4 h-4 text-[#0B6B3A]" aria-hidden="true" />
                  <span>Selasa, 11 April 2026</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300" aria-hidden="true" />
                  <span className="text-[#0B6B3A] uppercase tracking-wide">Liputan Utama</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-gray-900 leading-snug mb-3 tracking-tight font-poppins">
                  KDM Bakal Ubah Sarimukti Jadi PLTS, Pemkab Bandung Barat Semringah
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-6 font-medium">
                  Rencana besar konversi kawasan pembuangan terintegrasi menjadi Pembangkit Listrik Tenaga Surya pintar mendapat dukungan penuh dari pemerintah daerah. Transformasi ini siap memasok jaringan listrik ramah lingkungan untuk ribuan kepala keluarga.
                </p>
                <a
                  href="#publikasi"
                  onClick={e => { e.preventDefault(); document.querySelector('#publikasi')?.scrollIntoView({ behavior: 'smooth' }) }}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0B6B3A] hover:text-[#4CAF50] transition-colors"
                >
                  <span>Baca Selengkapnya…</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
