import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Users,
  FileText,
  TrendingUp,
  Briefcase,
  Map,
  Activity,
  Home,
  Shield,
  Info,
  ChevronDown,
  ChevronUp,
  Scale
} from 'lucide-react'

// 1. Roles Definition with Custom Visual Styles and Core Duties
const rolesData = {
  kepalaDesa: {
    id: 'kepalaDesa',
    title: 'KEPALA DESA',
    subtitle: 'Pimpinan Pemerintahan Desa',
    name: 'H. Ahmad Supriatna',
    desc: 'Pemegang kekuasaan pengelolaan keuangan desa dan pimpinan tertinggi penyelenggaraan pemerintahan Desa Sarimukti.',
    icon: User,
    colorStyle: 'bg-slate-900 border-slate-950 text-white shadow-slate-900/10',
    duties: [
      'Memimpin penyelenggaraan pemerintahan desa.',
      'Melaksanakan pembangunan desa secara merata.',
      'Membina kemasyarakatan dan menjaga ketertiban wilayah.',
      'Memberdayakan masyarakat desa untuk kemandirian ekonomi.'
    ]
  },
  bpd: {
    id: 'bpd',
    title: 'BPD (Badan Permusyawaratan Desa)',
    subtitle: 'Lembaga Pembahasan & Pengawasan',
    name: 'Drs. Eman Sulaeman',
    desc: 'Badan legislatif desa yang bermitra sejajar dengan Kepala Desa untuk menyerap aspirasi masyarakat.',
    icon: Users,
    colorStyle: 'bg-emerald-700 border-emerald-800 text-white shadow-emerald-700/10',
    duties: [
      'Membahas dan menyepakati Rancangan Peraturan Desa bersama Kepala Desa.',
      'Menampung dan menyalurkan aspirasi masyarakat desa.',
      'Melakukan pengawasan terhadap kinerja Kepala Desa.'
    ]
  },
  sekretaris: {
    id: 'sekretaris',
    title: 'SEKRETARIS DESA',
    subtitle: 'Koordinator Pelaksana Pemerintahan',
    name: 'Asep Hidayat, S.Sos',
    desc: 'Pimpinan kesekretariatan desa yang bertugas mengoordinasikan seluruh administrasi perangkat desa.',
    icon: Shield,
    colorStyle: 'bg-amber-500 border-amber-600 text-white shadow-amber-500/10',
    duties: [
      'Mengkoordinasikan seluruh urusan di lingkungan pemerintahan desa.',
      'Membantu Kepala Desa dalam penyelenggaraan pemerintahan.',
      'Mengurus administrasi persuratan, pengarsipan, pelayanan umum, dan keuangan.'
    ]
  },
  kaurTU: {
    id: 'kaurTU',
    title: 'KAUR TATA USAHA DAN UMUM',
    subtitle: 'Urusan Administrasi Perkantoran',
    name: 'Yanti Mulyani',
    desc: 'Melaksanakan urusan ketatausahaan, kearsipan, surat-menyurat, aset, kerumahtanggaan, dan pelayanan umum.',
    icon: FileText,
    colorStyle: 'bg-slate-900 border-slate-950 text-white shadow-slate-900/10',
    duties: [
      'Melaksanakan urusan administrasi perkantoran desa.',
      'Mengelola tata kearsipan, persuratan, dan penataan aset desa.',
      'Mendukung kelancaran tugas pelayanan umum dan kerumahtanggaan.'
    ]
  },
  kaurKeuangan: {
    id: 'kaurKeuangan',
    title: 'KAUR KEUANGAN',
    subtitle: 'Urusan Pengelolaan Anggaran',
    name: 'Rudi Hartono',
    desc: 'Melaksanakan urusan pengelolaan keuangan desa, penyusunan APBDes, penatausahaan, dan pelaporan keuangan.',
    icon: Briefcase,
    colorStyle: 'bg-blue-600 border-blue-700 text-white shadow-blue-600/10',
    duties: [
      'Melaksanakan urusan pengelolaan keuangan desa.',
      'Menyusun APBDes, melakukan penatausahaan pembukuan keuangan.',
      'Menyiapkan laporan pertanggungjawaban realisasi anggaran.'
    ]
  },
  kaurPerencanaan: {
    id: 'kaurPerencanaan',
    title: 'KAUR PERENCANAAN',
    subtitle: 'Urusan Pembangunan & Program',
    name: 'Siti Nurjanah',
    desc: 'Melaksanakan urusan perencanaan pembangunan desa, penyusunan RPJMDes, RKPDes, dan pendataan desa.',
    icon: TrendingUp,
    colorStyle: 'bg-purple-600 border-purple-700 text-white shadow-purple-600/10',
    duties: [
      'Menyusun dokumen perencanaan strategis desa (RPJMDes & RKPDes).',
      'Menginventarisir data pembangunan dan potensi wilayah.',
      'Memantau serta mengevaluasi pelaksanaan program pembangunan.'
    ]
  },
  kasiPemerintahan: {
    id: 'kasiPemerintahan',
    title: 'KASI PEMERINTAHAN',
    subtitle: 'Urusan Wilayah & Kependudukan',
    name: 'Dedi Supriadi',
    desc: 'Melaksanakan urusan pemerintahan desa, pembinaan wilayah, kependudukan, pertanahan, dan ketertiban umum.',
    icon: Shield,
    colorStyle: 'bg-orange-600 border-orange-700 text-white shadow-orange-600/10',
    duties: [
      'Melaksanakan tugas di bidang tata pemerintahan dan administrasi pertanahan.',
      'Membantu pembinaan ketertiban umum dan perlindungan masyarakat.',
      'Mengurus administrasi kependudukan dan pembinaan kelembagaan desa.'
    ]
  },
  kasiKesejahteraan: {
    id: 'kasiKesejahteraan',
    title: 'KASI KESEJAHTERAAN',
    subtitle: 'Urusan Sosial & Kebudayaan',
    name: 'Neng Sri Wahyuni',
    desc: 'Melaksanakan urusan kesejahteraan sosial, pendidikan, kesehatan, kebudayaan, dan keagamaan.',
    icon: Home,
    colorStyle: 'bg-emerald-700 border-emerald-800 text-white shadow-emerald-700/10',
    duties: [
      'Melaksanakan tugas di bidang pembangunan sosial dan fisik desa.',
      'Mengurus program pelayanan pendidikan, kesehatan, dan keagamaan.',
      'Melestarikan kebudayaan lokal dan memberdayakan pemuda.'
    ]
  },
  kasiPelayanan: {
    id: 'kasiPelayanan',
    title: 'KASI PELAYANAN',
    subtitle: 'Urusan Pelayanan Masyarakat',
    name: 'Ujang Suherman',
    desc: 'Melaksanakan urusan pelayanan masyarakat, administrasi kependudukan, perizinan, dan informasi desa.',
    icon: Activity,
    colorStyle: 'bg-slate-900 border-slate-950 text-white shadow-slate-900/10',
    duties: [
      'Melaksanakan pelayanan administrasi kemasyarakatan dan perizinan.',
      'Mengelola portal sistem informasi dan komunikasi digital desa.',
      'Menyebarluaskan informasi pembangunan desa kepada publik.'
    ]
  },
  dusun: {
    id: 'dusun',
    title: 'KEPALA DUSUN / RW / RT',
    subtitle: 'Pelaksana Kewilayahan & Lingkungan',
    name: 'M. Yusuf, Ahmad Rian, Cecep Kamal',
    desc: 'Pelaksana tugas Kepala Desa di tingkat wilayah dusun, didukung oleh RW dan RT untuk pembinaan lingkungan terkecil.',
    icon: Map,
    colorStyle: 'bg-emerald-700 border-emerald-800 text-white shadow-emerald-700/10',
    duties: [
      'Kepala Dusun membantu Kepala Desa dalam pelaksanaan kegiatan di wilayah dusun.',
      'RW membantu Kepala Dusun dalam pembinaan kerukunan dan pemeliharaan lingkungan.',
      'RT melaksanakan pelayanan administratif dan pembinaan gotong-royong warga tingkat terkecil.'
    ]
  }
}

// 2. Dusun Data Structure representing Nested RW and RT layers
const dusunData = [
  {
    id: 'dusun1',
    name: 'DUSUN I (KADUS I)',
    head: 'M. Yusuf',
    rws: [
      { id: 'd1-rw1', name: 'RW 01', rts: ['RT 01', 'RT 02', 'RT 03'] },
      { id: 'd1-rw2', name: 'RW 02', rts: ['RT 01', 'RT 02'] },
    ]
  },
  {
    id: 'dusun2',
    name: 'DUSUN II (KADUS II)',
    head: 'Ahmad Rian',
    rws: [
      { id: 'd2-rw1', name: 'RW 03', rts: ['RT 01', 'RT 02', 'RT 03'] },
      { id: 'd2-rw2', name: 'RW 04', rts: ['RT 01', 'RT 02'] },
    ]
  },
  {
    id: 'dusun3',
    name: 'DUSUN III (KADUS III)',
    head: 'Cecep Kamal',
    rws: [
      { id: 'd3-rw1', name: 'RW 05', rts: ['RT 01', 'RT 02', 'RT 03'] },
      { id: 'd3-rw2', name: 'RW 06', rts: ['RT 01', 'RT 02', 'RT 03', 'RT 04'] },
    ]
  }
]

export default function OrganizationChart() {
  const [selectedRole, setSelectedRole] = useState('kepalaDesa')
  const [expandedDusun, setExpandedDusun] = useState(null)
  const [expandedRw, setExpandedRw] = useState(null)

  const activeRoleData = rolesData[selectedRole]

  return (
    <main className="bg-[#F8FAFC] py-20 font-inter text-left relative overflow-hidden">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-20 right-0 w-[40rem] h-[40rem] bg-blue-50/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-0 w-[30rem] h-[30rem] bg-[#DCFCE7]/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm] relative z-10">
        
        {/* ==================== A. HEADER / HERO SECTION ==================== */}
        <header className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-black uppercase tracking-wider mb-4 shadow-sm border border-[#DCFCE7] font-poppins">
            <Scale className="w-4 h-4 text-[#166534]" />
            <span>Permendagri No. 84 Tahun 2015</span>
          </div>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-black text-slate-900 tracking-tight leading-none mb-3 font-poppins">
            STRUKTUR KEPENGURUAN KANTOR DESA
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-semibold max-w-2xl mx-auto">
            Bagan Hierarki Tata Kepengurusan, Lembaga Musyawarah, Pelaksana Teknis, dan Pelaksana Kewilayahan Desa Sarimukti
          </p>
        </header>

        {/* ==================== B. INTERACTIVE ORGANIZATIONAL CHART ==================== */}
        <section className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-xl mb-16 relative overflow-hidden">
          {/* Card Top Border Indicator */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-900 via-amber-500 to-emerald-700" />
          
          <div className="mb-6 flex justify-between items-center flex-wrap gap-4 border-b border-gray-150 pb-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 font-poppins">🎯 Bagan Hubungan Struktur</h3>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">Klik salah satu kartu untuk menampilkan Tugas Pokok & Fungsi secara otomatis.</p>
            </div>
            <div className="flex gap-4 text-xs font-bold text-gray-500 flex-wrap">
              <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-slate-900 inline-block" /> Utama / Teknis</span>
              <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-emerald-700 inline-block" /> Musyawarah / Wilayah</span>
              <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" /> Koordinatif</span>
            </div>
          </div>

          {/* Flowchart Tree Container */}
          <div className="w-full flex flex-col items-center gap-10 py-6">
            
            {/* Level 1: Kepala Desa & BPD */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-3xl relative">
              {/* Connector line between Kepala Desa and BPD */}
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 w-[180px] h-0.5 border-t-2 border-dashed border-emerald-500 -translate-x-1/2 -z-10" />

              {/* BPD (Left) */}
              <button
                onClick={() => setSelectedRole('bpd')}
                className={`w-full md:w-72 text-left p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none flex gap-4 ${
                  selectedRole === 'bpd' ? 'ring-4 ring-emerald-300 ring-offset-2 scale-102 ' : ''
                } ${rolesData.bpd.colorStyle}`}
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 border border-white/10"><Users className="w-5 h-5 text-white" /></div>
                <div>
                  <span className="block text-[9px] font-black tracking-wider opacity-85 font-poppins">ADVISORY / PENGAWAS</span>
                  <h4 className="font-bold text-base font-poppins">{rolesData.bpd.title}</h4>
                  <p className="text-[11px] font-semibold opacity-90 mt-1">{rolesData.bpd.name}</p>
                </div>
              </button>

              {/* KEPALA DESA (Right/Center) */}
              <button
                onClick={() => setSelectedRole('kepalaDesa')}
                className={`w-full md:w-72 text-left p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none flex gap-4 ${
                  selectedRole === 'kepalaDesa' ? 'ring-4 ring-slate-400 ring-offset-2 scale-102 ' : ''
                } ${rolesData.kepalaDesa.colorStyle}`}
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 border border-white/10"><User className="w-5 h-5 text-white" /></div>
                <div>
                  <span className="block text-[9px] font-black tracking-wider opacity-85 font-poppins">PIMPINAN UTAMA</span>
                  <h4 className="font-bold text-base font-poppins">{rolesData.kepalaDesa.title}</h4>
                  <p className="text-[11px] font-semibold opacity-90 mt-1">{rolesData.kepalaDesa.name}</p>
                </div>
              </button>
            </div>

            {/* Vertical connector down from Kepala Desa to Sekdes */}
            <div className="w-0.5 h-10 bg-slate-400 -my-4" />

            {/* Level 2: Sekretaris Desa */}
            <div className="w-full flex justify-center">
              <button
                onClick={() => setSelectedRole('sekretaris')}
                className={`w-full md:w-72 text-left p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none flex gap-4 ${
                  selectedRole === 'sekretaris' ? 'ring-4 ring-amber-300 ring-offset-2 scale-102 ' : ''
                } ${rolesData.sekretaris.colorStyle}`}
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 border border-white/10"><Shield className="w-5 h-5 text-white" /></div>
                <div>
                  <span className="block text-[9px] font-black tracking-wider opacity-85 font-poppins">PELAKSANA HARIAN</span>
                  <h4 className="font-bold text-base font-poppins">{rolesData.sekretaris.title}</h4>
                  <p className="text-[11px] font-semibold opacity-90 mt-1">{rolesData.sekretaris.name}</p>
                </div>
              </button>
            </div>

            {/* Vertical connector down from Sekdes to departments */}
            <div className="w-0.5 h-10 bg-slate-400 -my-4" />

            {/* Level 3: Section Executive (3 KAUR & 3 KASI) */}
            <div className="w-full">
              <div className="text-center text-xs font-black text-gray-400 uppercase tracking-widest mb-6 font-poppins border-b border-gray-150 pb-2">
                📂 Perangkat Operasional &amp; Teknis (KAUR &amp; KASI)
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {/* KAUR TU */}
                <button
                  onClick={() => setSelectedRole('kaurTU')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kaurTU' ? 'ring-4 ring-slate-400 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kaurTU.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><FileText className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kaurTU.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kaurTU.name}</p>
                  </div>
                </button>

                {/* KAUR Keuangan */}
                <button
                  onClick={() => setSelectedRole('kaurKeuangan')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kaurKeuangan' ? 'ring-4 ring-blue-300 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kaurKeuangan.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><Briefcase className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kaurKeuangan.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kaurKeuangan.name}</p>
                  </div>
                </button>

                {/* KAUR Perencanaan */}
                <button
                  onClick={() => setSelectedRole('kaurPerencanaan')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kaurPerencanaan' ? 'ring-4 ring-purple-300 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kaurPerencanaan.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><TrendingUp className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kaurPerencanaan.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kaurPerencanaan.name}</p>
                  </div>
                </button>

                {/* KASI Pemerintahan */}
                <button
                  onClick={() => setSelectedRole('kasiPemerintahan')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kasiPemerintahan' ? 'ring-4 ring-orange-300 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kasiPemerintahan.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><Shield className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kasiPemerintahan.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kasiPemerintahan.name}</p>
                  </div>
                </button>

                {/* KASI Kesejahteraan */}
                <button
                  onClick={() => setSelectedRole('kasiKesejahteraan')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kasiKesejahteraan' ? 'ring-4 ring-emerald-300 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kasiKesejahteraan.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><Home className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kasiKesejahteraan.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kasiKesejahteraan.name}</p>
                  </div>
                </button>

                {/* KASI Pelayanan */}
                <button
                  onClick={() => setSelectedRole('kasiPelayanan')}
                  className={`text-left p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between h-full ${
                    selectedRole === 'kasiPelayanan' ? 'ring-4 ring-slate-400 ring-offset-1 scale-102 ' : ''
                  } ${rolesData.kasiPelayanan.colorStyle}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3 border border-white/10"><Activity className="w-4 h-4 text-white" /></div>
                  <div>
                    <h5 className="font-bold text-xs leading-snug font-poppins">{rolesData.kasiPelayanan.title}</h5>
                    <p className="text-[10px] font-semibold opacity-85 mt-2">{rolesData.kasiPelayanan.name}</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Level 4: Territorial Section (Kepala Dusun, RW, RT) */}
            <div className="w-full mt-4">
              <button
                onClick={() => setSelectedRole('dusun')}
                className="w-full text-center text-xs font-black text-gray-400 uppercase tracking-widest mb-6 font-poppins border-b border-gray-150 pb-2 flex items-center justify-center gap-1.5 cursor-pointer hover:text-[#166534] transition-colors"
              >
                <Map className="w-4 h-4" />
                <span>📍 Pelaksana Kewilayahan (Klik untuk Detail Struktur Dusun)</span>
              </button>

              {/* Interactive Dusun Accordion Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {dusunData.map((dusun) => {
                  const isDusunExpanded = expandedDusun === dusun.id
                  return (
                    <div
                      key={dusun.id}
                      className="bg-slate-50 border border-gray-200/80 rounded-2xl p-5 shadow-sm transition-all duration-300 relative"
                    >
                      {/* Dusun Card Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="block text-[9px] font-black text-emerald-800 tracking-wider font-poppins">KEWILAYAHAN</span>
                          <h4 className="font-extrabold text-sm text-slate-800 font-poppins mt-0.5">{dusun.name}</h4>
                          <p className="text-[11px] text-gray-500 font-semibold mt-1">Kadus: {dusun.head}</p>
                        </div>
                        <button
                          onClick={() => setExpandedDusun(isDusunExpanded ? null : dusun.id)}
                          className="w-8 h-8 rounded-full bg-emerald-100 hover:bg-emerald-200 flex items-center justify-center text-emerald-800 transition-colors shadow-inner cursor-pointer"
                        >
                          {isDusunExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>

                      {/* RW and RT Expansion */}
                      <AnimatePresence>
                        {isDusunExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 pt-4 border-t border-gray-200 space-y-3 overflow-hidden"
                          >
                            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 font-poppins">
                              Struktur Rukun Warga (RW) &amp; Tetangga (RT)
                            </span>
                            
                            {dusun.rws.map((rw) => {
                              const isRwExpanded = expandedRw === rw.id
                              return (
                                <div key={rw.id} className="bg-white border border-gray-150 rounded-xl p-3 shadow-inner">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-800 font-poppins">🏠 {rw.name}</span>
                                    <button
                                      onClick={() => setExpandedRw(isRwExpanded ? null : rw.id)}
                                      className="text-[10px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
                                    >
                                      <span>RT ({rw.rts.length})</span>
                                      {isRwExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                    </button>
                                  </div>

                                  {isRwExpanded && (
                                    <div className="grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-gray-100">
                                      {rw.rts.map((rt) => (
                                        <div
                                          key={rt}
                                          className="bg-emerald-50/50 border border-emerald-100 text-emerald-800 text-[10px] font-black p-1.5 rounded-lg text-center font-poppins tracking-wider shadow-sm"
                                        >
                                          {rt}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </section>

        {/* ==================== C. MAIN TASKS AND FUNCTIONS SECTION ==================== */}
        <section className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-xl mb-16">
          <div className="border-b border-gray-150 pb-4 mb-8">
            <h3 className="text-lg font-black text-slate-900 font-poppins flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#166534]" />
              <span>Tugas Pokok &amp; Fungsi Perangkat Desa</span>
            </h3>
            <p className="text-xs text-gray-500 font-semibold mt-0.5">Tugas pokok dan wewenang dinas kepengurusan yang disinkronisasikan dari bagan di atas.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Roles Selection Tabs (Left Side) */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none snap-x shrink-0">
              {Object.keys(rolesData).map((key) => {
                const isActive = selectedRole === key
                const role = rolesData[key]
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedRole(key)}
                    className={`snap-center flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-left transition-all duration-300 border cursor-pointer w-auto lg:w-full font-poppins ${
                      isActive
                        ? 'bg-[#166534] border-[#166534] text-white shadow-md'
                        : 'bg-slate-50 border-gray-200 text-gray-500 hover:text-[#166534] hover:bg-emerald-50'
                    }`}
                  >
                    <role.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-gray-400'}`} />
                    <span>{role.title.split(' (')[0]}</span>
                  </button>
                )
              })}
            </div>

            {/* Displaying Selected Role Duties (Right Side) */}
            <div className="lg:col-span-8 bg-slate-50 border border-gray-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#166534]" />

              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-[#DCFCE7] text-[#166534] text-[10px] font-black uppercase tracking-widest rounded-md font-poppins">
                  TUPOKSI RESMI
                </span>
                
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 font-poppins leading-tight">
                  {activeRoleData.title}
                </h4>
                
                <p className="text-sm text-gray-500 font-semibold mb-6">
                  {activeRoleData.desc}
                </p>

                <ul className="space-y-3 pt-2">
                  {activeRoleData.duties.map((duty, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-gray-150 shadow-sm">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xs shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                        {duty}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== D. FOOTNOTE / DISCLAIMER BANNER ==================== */}
        <footer className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex gap-4 items-start sm:items-center">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0 border border-emerald-200/50">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-[#166534] font-poppins">💡 Keterangan &amp; Ketentuan Hukum</h4>
              <ul className="list-disc list-inside text-xs text-emerald-800 font-semibold mt-2 space-y-1.5 leading-relaxed">
                <li>BPD bukan bagian dari struktur organisasi pemerintahan desa, melainkan lembaga musyawarah penampung aspirasi yang bermitra secara sejajar dengan Kepala Desa.</li>
                <li>Jumlah Kewilayahan Dusun, RW, dan RT disesuaikan secara proporsional dengan kondisi geografis, demografis, dan kebutuhan administratif Desa Sarimukti.</li>
              </ul>
            </div>
          </div>
        </footer>

      </div>
    </main>
  )
}
