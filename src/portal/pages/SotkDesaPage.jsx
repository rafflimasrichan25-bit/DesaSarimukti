import { useState } from 'react'
import { Users, Users2, Building2, ShieldCheck, ChevronDown, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

// ── Summary stats ──────────────────────────────────────────
const summaryCards = [
  { icon: Users, label: 'Perangkat Desa', value: '13', unit: 'Orang', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  { icon: Users2, label: 'Anggota BPD', value: '8', unit: 'Orang', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: Building2, label: 'Lembaga Kemasyarakatan', value: '4', unit: 'Lembaga', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
  { icon: ShieldCheck, label: 'Administrator Aktif', value: '25', unit: 'Orang', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
]

// ── Org chart data ─────────────────────────────────────────
const orgStructure = {
  top: { title: 'Kepala Desa', name: 'Uci Suwanda', color: 'bg-[#166534]', textColor: 'text-white' },
  level2: [{ title: 'Sekretaris Desa', name: 'Imat Rohimat', color: 'bg-emerald-600', textColor: 'text-white' }],
  level3: [
    { title: 'Kasi Pemerintahan', name: 'Yesy Crismayanti', color: 'bg-teal-600', textColor: 'text-white' },
    { title: 'Kasi Kesejahteraan', name: 'U Rohmat', color: 'bg-teal-600', textColor: 'text-white' },
    { title: 'Kasi Pelayanan', name: 'Egi Setiadi', color: 'bg-teal-600', textColor: 'text-white' },
  ],
  level4: [
    { title: 'Kaur Umum', name: 'Popong Lindawati', color: 'bg-cyan-600', textColor: 'text-white' },
    { title: 'Kaur Keuangan', name: 'Feri Sukmara', color: 'bg-cyan-600', textColor: 'text-white' },
    { title: 'Kaur Perencanaan', name: 'Rasid Yustiam', color: 'bg-cyan-600', textColor: 'text-white' },
    { title: 'Bendahara', name: 'Mira Nurlaeni', color: 'bg-cyan-600', textColor: 'text-white' },
  ],
  level5: [
    { title: 'Kadus 1', name: 'Riandi Anggi M.', color: 'bg-blue-600', textColor: 'text-white' },
    { title: 'Kadus 2', name: 'Sopidah Anjari', color: 'bg-blue-600', textColor: 'text-white' },
    { title: 'Kadus 3', name: 'Suhendar', color: 'bg-blue-600', textColor: 'text-white' },
    { title: 'Kadus 4', name: 'Hasbi Haris S.', color: 'bg-blue-600', textColor: 'text-white' },
  ],
}

// ── BPD Data ───────────────────────────────────────────────
const bpdLeaders = [
  { role: 'Ketua BPD', name: 'Abdul Rohman', icon: '👑' },
  { role: 'Wakil Ketua', name: 'Hari Hartono', icon: '🏛️' },
  { role: 'Sekretaris', name: 'Krisna Prihartanti', icon: '📋' },
]
const bpdMembers = ['Nuraeni Safitri', 'Udin Sopandi', 'Jae', 'Nurul Komar']
const bpdStaff = ['Reva Aprilla']

// ── PKK Data ───────────────────────────────────────────────
const pkkData = [
  { role: 'Ketua', name: 'Irma Yulia', color: 'bg-pink-500' },
  { role: 'Wakil Ketua', name: 'Wini Nuraeni', color: 'bg-pink-400' },
  { role: 'Sekretaris', name: 'Neng Mona', color: 'bg-rose-400' },
  { role: 'Bendahara', name: 'Nuryani', color: 'bg-rose-500' },
  { role: 'Pokja 1', name: 'Nenden Nuraeni', color: 'bg-purple-400' },
  { role: 'Pokja 2', name: 'Dewi Sri Handayani', color: 'bg-purple-500' },
  { role: 'Pokja 3', name: 'Sopiah', color: 'bg-violet-500' },
  { role: 'Pokja 4', name: 'Euis Rahmawati', color: 'bg-violet-600' },
]

// Reusable person card
function PersonCard({ role, name, color = 'bg-emerald-600', small = false }) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  return (
    <div className={`flex flex-col items-center gap-2 ${small ? 'p-3' : 'p-4'}`}>
      <div className={`${small ? 'w-10 h-10 text-xs' : 'w-12 h-12 text-sm'} ${color} rounded-full flex items-center justify-center text-white font-extrabold shadow-md`}>
        {initials}
      </div>
      <div className="text-center">
        <p className={`font-bold text-slate-800 font-poppins leading-tight ${small ? 'text-[11px]' : 'text-xs'}`}>{name}</p>
        <p className={`text-gray-500 font-semibold mt-0.5 ${small ? 'text-[9px]' : 'text-[10px]'}`}>{role}</p>
      </div>
    </div>
  )
}

// Org chart node
function OrgNode({ title, name, color, textColor, mini = false }) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  return (
    <div className={`${color} ${textColor} ${mini ? 'px-3 py-2 text-[10px]' : 'px-4 py-3 text-xs'} rounded-xl shadow-md flex flex-col items-center text-center min-w-[100px] max-w-[140px] mx-auto`}>
      <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center text-[11px] font-extrabold mb-1.5">{initials}</div>
      <p className="font-black leading-tight">{name}</p>
      <p className="opacity-75 text-[9px] mt-0.5 leading-snug">{title}</p>
    </div>
  )
}

// Section wrapper with header
function SectionCard({ title, emoji, subtitle, children }) {
  return (
    <motion.div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-5">
        <h2 className="font-black text-slate-900 font-poppins text-base flex items-center gap-2">
          <span>{emoji}</span> {title}
        </h2>
        {subtitle && <p className="text-xs text-gray-500 font-semibold mt-0.5">{subtitle}</p>}
        <div className="mt-2 h-0.5 bg-gradient-to-r from-emerald-500 to-transparent rounded-full" />
      </div>
      {children}
    </motion.div>
  )
}

// Compact institution card
function InstitutionCard({ title, emoji, color, members }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-xl`}>{emoji}</div>
        <div>
          <h3 className="font-black text-slate-900 font-poppins text-sm">{title}</h3>
          <p className="text-[10px] text-gray-400 font-semibold">{members.length} anggota terdaftar</p>
        </div>
      </div>
      <div className="space-y-2">
        {members.map((m, i) => {
          const initials = m.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
          return (
            <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl border border-gray-100">
              <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center text-white text-[10px] font-extrabold shrink-0`}>{initials}</div>
              <div>
                <p className="text-xs font-bold text-slate-700 font-poppins">{m.name}</p>
                <p className="text-[10px] text-gray-400 font-semibold">{m.role}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function SotkDesaPage() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">🏛️ Struktur Organisasi & Tata Kerja</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">SOTK Desa Sarimukti — Data Kepengurusan & Kelembagaan Desa</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map(({ icon: Icon, label, value, unit, color, bg, border }) => (
          <motion.div
            key={label}
            className={`bg-white rounded-2xl border ${border} shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 font-poppins leading-none">
                {value}<span className="text-sm font-bold text-gray-400 ml-1">{unit}</span>
              </p>
              <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Section A: Org Chart */}
      <SectionCard title="Struktur Kepengurusan Kantor Desa" emoji="🏢" subtitle="Hierarki Organisasi Pemerintahan Desa Sarimukti">
        {/* Desktop: horizontal tree using flexbox */}
        <div className="overflow-x-auto">
          <div className="min-w-[600px] flex flex-col items-center gap-0 pb-2">
            {/* Level 1 */}
            <OrgNode {...orgStructure.top} />
            <div className="w-0.5 h-6 bg-gray-300" />

            {/* Level 2 */}
            <div className="flex flex-col items-center">
              {orgStructure.level2.map((n, i) => <OrgNode key={i} {...n} />)}
              <div className="w-0.5 h-6 bg-gray-300" />
            </div>

            {/* Level 3 */}
            <div className="relative flex items-start gap-3">
              {/* Horizontal connector */}
              <div className="absolute top-0 left-[calc(50%_-_1px)] w-full h-0.5 bg-transparent" />
              {orgStructure.level3.map((n, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-0.5 h-6 bg-gray-300" />
                  <OrgNode {...n} />
                </div>
              ))}
            </div>
            <div className="w-0.5 h-6 bg-gray-300" />

            {/* Level 4 */}
            <div className="relative flex items-start gap-2 flex-wrap justify-center">
              {orgStructure.level4.map((n, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-0.5 h-6 bg-gray-300" />
                  <OrgNode {...n} mini />
                </div>
              ))}
            </div>
            <div className="w-0.5 h-6 bg-gray-300" />

            {/* Level 5: Kadus */}
            <div className="w-full">
              <p className="text-center text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Kepala Dusun</p>
              <div className="flex items-start gap-2 flex-wrap justify-center">
                {orgStructure.level5.map((n, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-0.5 h-5 bg-gray-300" />
                    <OrgNode {...n} mini />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 pt-4 border-t border-gray-100">
          {[
            { color: 'bg-[#166534]', label: 'Kepala Desa' },
            { color: 'bg-emerald-600', label: 'Sekretaris' },
            { color: 'bg-teal-600', label: 'Kepala Seksi' },
            { color: 'bg-cyan-600', label: 'Kepala Urusan' },
            { color: 'bg-blue-600', label: 'Kepala Dusun' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${color}`} />
              <span className="text-[10px] font-semibold text-gray-500">{label}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Section B: BPD */}
      <SectionCard title="Badan Permusyawaratan Desa (BPD)" emoji="⚖️" subtitle="Lembaga Legislatif Desa Sarimukti">
        {/* Leadership */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          {bpdLeaders.map((l, i) => (
            <div key={i} className="bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-100 rounded-2xl flex flex-col items-center p-5 gap-3">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-2xl shadow-lg">
                {l.icon}
              </div>
              <div className="text-center">
                <p className="text-sm font-extrabold text-slate-800 font-poppins">{l.name}</p>
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full inline-block mt-1">{l.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Members */}
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Anggota BPD</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {bpdMembers.map((name, i) => {
              const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
              return (
                <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-[10px] font-extrabold shrink-0">{initials}</div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 font-poppins leading-tight">{name}</p>
                    <p className="text-[9px] text-gray-400 font-semibold">Anggota</p>
                  </div>
                </div>
              )
            })}
            {bpdStaff.map((name, i) => {
              const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
              return (
                <div key={i} className="flex items-center gap-3 bg-indigo-50 rounded-xl p-3 border border-indigo-100">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white text-[10px] font-extrabold shrink-0">{initials}</div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 font-poppins leading-tight">{name}</p>
                    <p className="text-[9px] text-indigo-500 font-semibold">Staf</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </SectionCard>

      {/* Section C: PKK */}
      <SectionCard title="PKK Desa Sarimukti" emoji="🌸" subtitle="Pemberdayaan Kesejahteraan Keluarga">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {pkkData.map((p, i) => {
            const initials = p.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
            const isPokja = p.role.startsWith('Pokja')
            return (
              <div key={i} className={`flex flex-col items-center p-4 rounded-2xl border ${isPokja ? 'bg-purple-50 border-purple-100' : 'bg-pink-50 border-pink-100'} text-center gap-2`}>
                <div className={`w-11 h-11 ${p.color} rounded-full flex items-center justify-center text-white text-sm font-extrabold shadow-md`}>{initials}</div>
                <div>
                  <p className="text-xs font-extrabold text-slate-800 font-poppins leading-tight">{p.name}</p>
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-1 ${isPokja ? 'text-purple-700 bg-purple-100' : 'text-pink-700 bg-pink-100'}`}>{p.role}</span>
                </div>
              </div>
            )
          })}
        </div>
      </SectionCard>

      {/* Bottom row: LPMD, BUMDes, KDMP */}
      <div className="grid md:grid-cols-3 gap-4">
        <InstitutionCard
          title="LPMD"
          emoji="🏘️"
          color="bg-amber-500"
          members={[
            { role: 'Ketua', name: 'Pahla Insani' },
            { role: 'Sekretaris', name: 'Amin Suhandi' },
            { role: 'Bendahara', name: 'Yono Sutaryono' },
            { role: 'Anggota', name: 'Abdurohman' },
          ]}
        />
        <InstitutionCard
          title="BUMDes"
          emoji="🏪"
          color="bg-emerald-600"
          members={[
            { role: 'Ketua', name: 'Abdul Kosim' },
            { role: 'Sekretaris', name: 'Siti Anisah G' },
            { role: 'Bendahara', name: 'Rudi Rustandi' },
          ]}
        />
        <InstitutionCard
          title="KDMP"
          emoji="🤝"
          color="bg-violet-600"
          members={[
            { role: 'Ketua', name: 'Cep Udan S1' },
            { role: 'Wkl. Ketua Usaha', name: 'Amid Suhandi' },
            { role: 'Wkl. Ketua Keanggotaan', name: 'Yesy Crismayanti' },
            { role: 'Sekretaris', name: 'Siti' },
            { role: 'Bendahara', name: 'Salsabila' },
          ]}
        />
      </div>

      {/* Institutional Statistics */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">📊 Statistik Kelembagaan Desa</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Kantor Desa', value: 13, total: 15, color: 'bg-[#166534]' },
            { label: 'BPD', value: 8, total: 9, color: 'bg-blue-600' },
            { label: 'PKK', value: 8, total: 8, color: 'bg-pink-500' },
            { label: 'LPMD', value: 4, total: 5, color: 'bg-amber-500' },
            { label: 'BUMDes', value: 3, total: 3, color: 'bg-emerald-600' },
            { label: 'KDMP', value: 5, total: 5, color: 'bg-violet-600' },
          ].map(({ label, value, total, color }) => {
            const pct = Math.round((value / total) * 100)
            return (
              <div key={label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                <p className="text-[10px] font-black text-slate-600 font-poppins mb-2">{label}</p>
                <p className="text-xl font-extrabold text-slate-900 font-poppins leading-none">{value}<span className="text-xs text-gray-400 ml-1">/{total}</span></p>
                <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                </div>
                <p className="text-[9px] text-gray-400 font-semibold mt-1">{pct}% terisi</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
