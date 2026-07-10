import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Users, MapPin, Zap, Sprout, Building, TreePine, GraduationCap, HeartPulse } from 'lucide-react'

const stats = [
  { icon: Users,        value: 12547,  suffix: '',     label: 'Jumlah Penduduk',       desc: 'Jiwa terdaftar aktif',      color: 'from-[#2E7D32] to-[#1B5E20]' },
  { icon: MapPin,       value: 1250,   suffix: ' Ha',  label: 'Luas Wilayah',           desc: 'Hektar area administratif', color: 'from-[#388E3C] to-[#2E7D32]' },
  { icon: Building,     value: 3200,   suffix: '+',    label: 'Kepala Keluarga',        desc: 'KK tercatat & terlayani',   color: 'from-[#43A047] to-[#2E7D32]' },
  { icon: Zap,          value: 500,    suffix: ' KK',  label: 'Terlayani PLTSa',        desc: 'Keluarga mandiri energi',   color: 'from-[#66BB6A] to-[#388E3C]' },
  { icon: Sprout,       value: 150,    suffix: ' Ha',  label: 'Lahan Jagung Industri',  desc: 'Hektar pertanian aktif',    color: 'from-[#2E7D32] to-[#66BB6A]' },
  { icon: TreePine,     value: 8,      suffix: '',     label: 'Rukun Warga (RW)',       desc: 'Unit administrasi kampung', color: 'from-[#1B5E20] to-[#2E7D32]' },
  { icon: GraduationCap,value: 4,      suffix: '',     label: 'Fasilitas Pendidikan',   desc: 'Sekolah SD, SMP, PAUD',    color: 'from-[#388E3C] to-[#1B5E20]' },
  { icon: HeartPulse,   value: 2,      suffix: '',     label: 'Fasilitas Kesehatan',    desc: 'Puskesmas & Posyandu',      color: 'from-[#43A047] to-[#1B5E20]' },
]

function AnimatedCounter({ value, suffix, duration = 2000, inView }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let startTime = null
    let animationFrame

    const animate = timestamp => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))
      if (progress < 1) animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [inView, value, duration])

  return (
    <span aria-label={`${count.toLocaleString('id-ID')}${suffix}`}>
      {count.toLocaleString('id-ID')}{suffix}
    </span>
  )
}

export default function StatisticsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="statistik"
      ref={ref}
      className="relative py-20 lg:py-28 overflow-hidden font-inter"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, rgba(241,248,233,0.6) 50%, #ffffff 100%)' }}
      aria-labelledby="statistik-heading"
    >
      <div className="absolute top-1/2 left-0 w-[30rem] h-[30rem] bg-[#E8F5E9]/20 rounded-full blur-3xl -translate-x-1/3 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#E8F5E9]/30 rounded-full blur-3xl translate-x-1/3 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm] relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
            <span>Data Desa</span>
          </div>
          <h2
            id="statistik-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#263238] tracking-tight mb-4"
          >
            Statistik{' '}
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
            Data potensi dan demografi Desa Sarimukti, Kecamatan Cipatat, Kabupaten Bandung Barat
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white rounded-3xl p-5 lg:p-6 border border-gray-100 hover:border-[#A5D6A7] hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 text-center"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E8F5E9]/50 to-[#A5D6A7]/30 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500" aria-hidden="true" />

                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-extrabold text-[#263238] tracking-tight mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={isInView} />
                  </h3>

                  <p className="text-xs font-bold text-[#37474F] uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="text-[10px] text-[#78909C] font-medium">{stat.desc}</p>
                </div>

                <div className={`absolute bottom-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} aria-hidden="true" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
