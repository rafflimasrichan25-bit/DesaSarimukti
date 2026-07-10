import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Eye, Target, Recycle, Zap, TrendingUp, Wifi, TreePine, ShoppingBag } from 'lucide-react'

const misiItems = [
  { icon: Recycle,    title: 'Pengelolaan Sampah Berkelanjutan', desc: 'Mengolah sampah menjadi energi dan produk bernilai melalui PLTSa Terpadu.',              color: 'from-[#2E7D32] to-[#1B5E20]' },
  { icon: Zap,        title: 'Pengembangan Energi Terbarukan',   desc: 'Memanfaatkan potensi energi surya, biomassa, dan sampah untuk kemandirian desa.',     color: 'from-[#388E3C] to-[#2E7D32]' },
  { icon: TrendingUp, title: 'Peningkatan Ekonomi Masyarakat',   desc: 'Mendorong pertumbuhan ekonomi lokal melalui UMKM dan industri kreatif desa.',          color: 'from-[#43A047] to-[#1B5E20]' },
  { icon: Wifi,       title: 'Smart Village & Digitalisasi',     desc: 'Transformasi digital pelayanan publik dan sistem informasi desa terintegrasi.',          color: 'from-[#1B5E20] to-[#2E7D32]' },
  { icon: TreePine,   title: 'Wisata Edukasi Lingkungan',        desc: 'Mengembangkan eco-tourism sebagai destinasi edukasi lingkungan dan energi hijau.',      color: 'from-[#66BB6A] to-[#2E7D32]' },
  { icon: ShoppingBag,title: 'Pemberdayaan UMKM Desa',          desc: 'Meningkatkan kapasitas UMKM lokal melalui pelatihan dan akses pasar digital.',          color: 'from-[#388E3C] to-[#66BB6A]' },
]

export default function VisionMission() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="visi-misi"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, rgba(232,245,233,0.35) 50%, #ffffff 100%)' }}
      aria-labelledby="visi-misi-heading"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#E8F5E9]/50 rounded-full blur-3xl opacity-35 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[#E8F5E9]/40 rounded-full blur-3xl opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F5E9] text-[#1B5E20] text-sm font-bold uppercase tracking-wider mb-4">
            <Target className="w-4 h-4 text-[#2E7D32]" aria-hidden="true" />
            Arah Pembangunan
          </div>
          <h2
            id="visi-misi-heading"
            className="text-4xl lg:text-5xl font-extrabold text-[#263238] mb-4 tracking-tight"
          >
            Visi &amp; Misi{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Desa Sarimukti
            </span>
          </h2>
          <p className="text-[#546E7A] text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Membangun desa yang mandiri, sejahtera, dan berwawasan lingkungan untuk generasi masa depan.
          </p>
        </motion.div>

        {/* Visi Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div
            className="relative rounded-3xl p-8 lg:p-12 overflow-hidden group hover:shadow-2xl hover:shadow-[#2E7D32]/20 transition-all duration-500"
            style={{ background: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 50%, #2E7D32 100%)' }}
          >
            {/* Dot pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
              aria-hidden="true"
            />
            <div className="absolute -right-10 -top-10 w-60 h-60 bg-white/5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" aria-hidden="true" />

            <div className="relative flex flex-col lg:flex-row items-center gap-8 text-center lg:text-left">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
                <Eye className="w-10 h-10 text-white animate-pulse" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-extrabold text-[#A5D6A7] uppercase tracking-wider mb-3">Visi Utama</h3>
                <blockquote className="text-2xl lg:text-3xl font-extrabold text-white leading-snug tracking-tight">
                  "Mewujudkan Desa Sarimukti sebagai Desa Hijau, Mandiri Energi, dan Berbasis Teknologi Berkelanjutan."
                </blockquote>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Misi header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-3 mb-8 justify-center lg:justify-start"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] rounded-xl flex items-center justify-center">
            <Target className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-extrabold text-[#263238] tracking-tight">Misi Strategis Desa</h3>
        </motion.div>

        {/* Misi grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {misiItems.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#A5D6A7] hover:shadow-xl hover:shadow-[#E8F5E9]/50 hover:-translate-y-2 transition-all duration-500 text-left"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-extrabold text-[#263238] mb-2 tracking-tight group-hover:text-[#2E7D32] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-[#546E7A] leading-relaxed font-medium">{item.desc}</p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} aria-hidden="true" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
