import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, BookOpen, Shield, User, ClipboardList, Landmark, Heart, HelpCircle, Users } from 'lucide-react'

const officials = {
  kepalaDesa: {
    name: 'H. Ahmad Supriatna',
    position: 'Kepala Desa',
    desc: 'Memimpin penyelenggaraan pemerintahan, pembangunan, pembinaan kemasyarakatan, dan pemberdayaan masyarakat desa.',
    icon: Award,
    color: 'from-[#2E7D32] to-[#1B5E20]',
  },
  bpd: {
    name: 'Drs. Eman Sulaeman',
    position: 'Ketua BPD',
    desc: 'Badan Permusyawaratan Desa yang menampung dan menyalurkan aspirasi masyarakat serta mengawasi kinerja kepala desa.',
    icon: BookOpen,
    color: 'from-[#388E3C] to-[#2E7D32]',
  },
  sekretaris: {
    name: 'Asep Hidayat, S.Sos',
    position: 'Sekretaris Desa',
    desc: 'Mengoordinasikan pelayanan kesekretariatan administrasi desa dan pembinaan terhadap seluruh perangkat staf desa.',
    icon: Shield,
    color: 'from-[#43A047] to-[#1B5E20]',
  },
  departments: [
    { name: 'Yanti Mulyani', position: 'Kaur Tata Usaha & Umum', desc: 'Mengelola urusan administrasi persuratan, tata naskah, arsip, inventaris, dan sarana umum desa.', icon: User, color: 'from-[#2E7D32] to-[#1B5E20]' },
    { name: 'Rudi Hartono', position: 'Kaur Keuangan', desc: 'Mengelola penatausahaan keuangan desa, penyusunan anggaran APBDes, pembukuan dan pertanggungjawaban.', icon: Landmark, color: 'from-[#388E3C] to-[#2E7D32]' },
    { name: 'Siti Nurjanah', position: 'Kaur Perencanaan', desc: 'Menyusun rencana kerja pembangunan, memantau pelaksanaan program dan mengevaluasi hasil tahunan.', icon: ClipboardList, color: 'from-[#43A047] to-[#1B5E20]' },
    { name: 'Dedi Supriadi', position: 'Kasi Pemerintahan', desc: 'Mengelola administrasi kependudukan, pertanahan, ketertiban umum, penanganan bencana, dan pembinaan politik desa.', icon: Shield, color: 'from-[#1B5E20] to-[#2E7D32]' },
    { name: 'Neng Sri Wahyuni', position: 'Kasi Kesejahteraan', desc: 'Melaksanakan pembangunan infrastruktur fisik desa, pembinaan keagamaan, kepemudaan, dan pemberdayaan ekonomi.', icon: Heart, color: 'from-[#66BB6A] to-[#2E7D32]' },
    { name: 'Ujang Suherman', position: 'Kasi Pelayanan', desc: 'Melaksanakan pembinaan kesehatan masyarakat, pendidikan, kebudayaan, kebersihan lingkungan, dan pelayanan sosial dasar.', icon: HelpCircle, color: 'from-[#2E7D32] to-[#66BB6A]' },
  ],
}

function OrgCard({ name, position, desc, icon: Icon, color, delay = 0, size = 'normal' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className={`group relative bg-white rounded-3xl border border-gray-100 hover:border-[#2E7D32] hover:shadow-2xl hover:shadow-[#2E7D32]/10 transition-all duration-500 ${size === 'large' ? 'p-6 lg:p-8' : 'p-5'
        }`}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8F5E9] to-[#A5D6A7]/50 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500 z-0" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Avatar */}
        <div className={`relative mb-4 ${size === 'large' ? 'w-24 h-24' : 'w-20 h-20'}`}>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] opacity-20 blur-sm group-hover:opacity-40 transition-opacity" aria-hidden="true" />
          <div className={`w-full h-full rounded-full bg-gradient-to-br ${color} p-1 flex items-center justify-center border-4 border-white group-hover:scale-105 transition-transform duration-300 shadow-md`}>
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <Icon className="w-8 h-8 text-[#2E7D32] group-hover:text-[#1B5E20] transition-colors" aria-hidden="true" />
            </div>
          </div>
          {/* Online dot */}
          <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#2E7D32] rounded-full border-2 border-white animate-pulse" aria-hidden="true" />
        </div>

        <h4 className={`font-extrabold text-[#263238] leading-tight group-hover:text-[#1B5E20] transition-colors ${size === 'large' ? 'text-xl' : 'text-base'
          }`}>
          {name}
        </h4>

        <span className={`inline-block mt-2 px-3 py-1 rounded-full bg-[#E8F5E9] text-[#1B5E20] font-extrabold uppercase tracking-wider border border-[#A5D6A7]/50 ${size === 'large' ? 'text-[11px]' : 'text-[10px]'
          }`}>
          {position}
        </span>

        <p className="text-xs text-[#546E7A] mt-3 leading-relaxed max-w-[240px] font-medium opacity-75 group-hover:opacity-100 transition-opacity">
          {desc}
        </p>
      </div>
    </motion.div>
  )
}

export default function OrganizationStructure() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="struktur"
      ref={ref}
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(249,250,251,0.5) 0%, #ffffff 100%)' }}
      aria-labelledby="struktur-heading"
    >
      {/* Background blobs */}
      <div className="absolute top-10 right-0 w-[40rem] h-[40rem] bg-[#E8F5E9]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-0 w-[30rem] h-[30rem] bg-[#E8F5E9]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-inter">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pemerintahan Desa</span>
          </div>
          <h2
            id="struktur-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#263238] mb-4 tracking-tight"
          >
            Kepengurusan Kantor Desa{' '}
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
            Struktur Organisasi Pemerintah Desa Sarimukti, Kecamatan Cipatat, Kabupaten Bandung Barat
          </p>
        </div>

        <div className="max-w-6xl mx-auto">

          {/* Level 1 — Kepala Desa */}
          <div className="flex justify-center mb-10 relative">
            {/* Connector down */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-gradient-to-b from-[#A5D6A7] to-[#2E7D32] translate-y-full hidden lg:block"
              aria-hidden="true"
            />
            <div className="w-full max-w-xs">
              <OrgCard {...officials.kepalaDesa} size="large" delay={0.1} />
            </div>
          </div>

          {/* Level 2 — BPD & Sekretaris */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-3xl mx-auto mb-10 px-4 md:px-16 lg:px-0 relative">
            {/* Horizontal connector */}
            <div
              className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#A5D6A7] via-[#2E7D32] to-[#A5D6A7] -translate-y-1/2 hidden lg:block"
              aria-hidden="true"
            />
            {/* Connectors down */}
            <div className="absolute bottom-0 left-1/4 w-0.5 h-10 bg-[#A5D6A7] translate-y-full hidden lg:block" aria-hidden="true" />
            <div className="absolute bottom-0 right-1/4 w-0.5 h-10 bg-[#A5D6A7] translate-y-full hidden lg:block" aria-hidden="true" />

            <div className="flex justify-center">
              <div className="w-full max-w-xs relative z-10">
                <OrgCard {...officials.bpd} delay={0.2} />
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-xs relative z-10">
                <OrgCard {...officials.sekretaris} delay={0.3} />
              </div>
            </div>
          </div>

          {/* Level 3 — Departments */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
            {officials.departments.map((dept, i) => (
              <div key={dept.position} className="flex justify-center">
                <div className="w-full max-w-xs lg:max-w-none">
                  <OrgCard {...dept} delay={0.4 + i * 0.1} />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
