import { useState, useMemo } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts'
import {
  TrendingUp, TrendingDown, Wallet, Building2, ArrowRightLeft, PiggyBank,
  Search, ChevronUp, ChevronDown, CheckCircle2, Clock, AlertCircle
} from 'lucide-react'
import { motion } from 'framer-motion'

const TT = {
  contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' }
}

// ── Financial summary ──────────────────────────────────────
const summaryCards = [
  {
    icon: Wallet,
    label: 'Pendapatan Desa',
    value: 'Rp 2,847,500,000',
    short: '2,847 Jt',
    trend: '+8.3%',
    up: true,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    gradFrom: 'from-emerald-500',
    gradTo: 'to-green-400',
  },
  {
    icon: Building2,
    label: 'Belanja Desa',
    value: 'Rp 2,620,000,000',
    short: '2,620 Jt',
    trend: '-2.1%',
    up: false,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    gradFrom: 'from-blue-500',
    gradTo: 'to-blue-400',
  },
  {
    icon: ArrowRightLeft,
    label: 'Transfer Dana Desa',
    value: 'Rp 1,950,000,000',
    short: '1,950 Jt',
    trend: '+5.7%',
    up: true,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    gradFrom: 'from-amber-500',
    gradTo: 'to-yellow-400',
  },
  {
    icon: PiggyBank,
    label: 'Sisa Anggaran',
    value: 'Rp 227,500,000',
    short: '227 Jt',
    trend: '+12.4%',
    up: true,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
    gradFrom: 'from-purple-500',
    gradTo: 'to-violet-400',
  },
]

// ── Pendapatan data ────────────────────────────────────────
const pendapatanData = [
  { name: 'Pendapatan Asli Desa', value: 450000000, color: '#166534' },
  { name: 'Transfer Dana Desa', value: 1100000000, color: '#10B981' },
  { name: 'Bantuan Provinsi', value: 650000000, color: '#3B82F6' },
  { name: 'Bantuan Kabupaten', value: 547500000, color: '#F59E0B' },
  { name: 'Pendapatan Lain-lain', value: 100000000, color: '#8B5CF6' },
]

// ── Belanja data ───────────────────────────────────────────
const belanjaData = [
  { name: 'Pemerintahan Desa', anggaran: 780000000, realisasi: 712000000 },
  { name: 'Pembangunan Desa', anggaran: 950000000, realisasi: 874000000 },
  { name: 'Pembinaan Kemasyarakatan', anggaran: 340000000, realisasi: 298000000 },
  { name: 'Pemberdayaan Masyarakat', anggaran: 380000000, realisasi: 356000000 },
  { name: 'Penanggulangan Bencana', anggaran: 170000000, realisasi: 148000000 },
]

// ── Transfer trend ─────────────────────────────────────────
const transferTrend = [
  { month: 'Jan', danaDesa: 145, alokasiDana: 82, bagiHasil: 28, bantuan: 45 },
  { month: 'Feb', danaDesa: 152, alokasiDana: 85, bagiHasil: 30, bantuan: 48 },
  { month: 'Mar', danaDesa: 158, alokasiDana: 88, bagiHasil: 29, bantuan: 52 },
  { month: 'Apr', danaDesa: 162, alokasiDana: 90, bagiHasil: 32, bantuan: 50 },
  { month: 'Mei', danaDesa: 170, alokasiDana: 93, bagiHasil: 34, bantuan: 55 },
  { month: 'Jun', danaDesa: 175, alokasiDana: 96, bagiHasil: 35, bantuan: 58 },
]

// ── Annual comparison ─────────────────────────────────────
const annualData = [
  { year: '2021', pendapatan: 2100, belanja: 1980, transfer: 1500 },
  { year: '2022', pendapatan: 2350, belanja: 2180, transfer: 1680 },
  { year: '2023', pendapatan: 2630, belanja: 2420, transfer: 1850 },
  { year: '2024', pendapatan: 2847, belanja: 2620, transfer: 1950 },
]

// ── Financial program table ────────────────────────────────
const tableData = [
  { id: 1, program: 'Pembangunan Jalan Desa', anggaran: 380000000, realisasi: 362000000, status: 'Selesai' },
  { id: 2, program: 'Pengadaan Air Bersih', anggaran: 215000000, realisasi: 198000000, status: 'Selesai' },
  { id: 3, program: 'Pembangunan Posyandu', anggaran: 185000000, realisasi: 155000000, status: 'Berjalan' },
  { id: 4, program: 'Program PKK & Pemberdayaan', anggaran: 95000000, realisasi: 87000000, status: 'Selesai' },
  { id: 5, program: 'Sarana Olah Raga Desa', anggaran: 140000000, realisasi: 98000000, status: 'Berjalan' },
  { id: 6, program: 'BUMDes — Modal Kerja', anggaran: 200000000, realisasi: 200000000, status: 'Selesai' },
  { id: 7, program: 'Penanggulangan Bencana', anggaran: 170000000, realisasi: 148000000, status: 'Berjalan' },
  { id: 8, program: 'Pembinaan Kader Desa', anggaran: 75000000, realisasi: 32000000, status: 'Perencanaan' },
  { id: 9, program: 'Digitalisasi Layanan Desa', anggaran: 120000000, realisasi: 78000000, status: 'Berjalan' },
  { id: 10, program: 'Pembangunan Balai Desa', anggaran: 450000000, realisasi: 0, status: 'Perencanaan' },
]

// Siklus steps
const siklus = [
  { step: '01', title: 'Perencanaan', desc: 'Musrenbang dan RKP Desa', icon: '📋', color: 'bg-emerald-500' },
  { step: '02', title: 'Penganggaran', desc: 'APBDes dan RAPBDes', icon: '💰', color: 'bg-blue-500' },
  { step: '03', title: 'Pelaksanaan', desc: 'Pencairan & kegiatan', icon: '⚙️', color: 'bg-amber-500' },
  { step: '04', title: 'Penatausahaan', desc: 'Pembukuan & dokumen', icon: '📑', color: 'bg-purple-500' },
  { step: '05', title: 'Pelaporan', desc: 'Laporan realisasi', icon: '📊', color: 'bg-rose-500' },
  { step: '06', title: 'Pertanggungjawaban', desc: 'LPPD & LKPPD', icon: '✅', color: 'bg-teal-500' },
]

function fmt(n) {
  if (n >= 1e9) return `Rp ${(n / 1e9).toFixed(2)}M`
  if (n >= 1e6) return `Rp ${(n / 1e6).toFixed(0)}Jt`
  return `Rp ${n.toLocaleString('id-ID')}`
}

function StatusBadge({ status }) {
  const map = {
    'Selesai': { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle2 },
    'Berjalan': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
    'Perencanaan': { bg: 'bg-amber-100', text: 'text-amber-700', icon: AlertCircle },
  }
  const s = map[status] || map['Perencanaan']
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black ${s.bg} ${s.text}`}>
      <s.icon size={9} />
      {status}
    </span>
  )
}

// Custom pie label
function PieLabel({ cx, cy, midAngle, outerRadius, name, percent }) {
  const RADIAN = Math.PI / 180
  const r = outerRadius + 28
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  if (percent < 0.06) return null
  return (
    <text x={x} y={y} fill="#475569" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={10} fontWeight={700} fontFamily="Poppins">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function KeuanganDesaPage() {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('id')
  const [sortDir, setSortDir] = useState('asc')

  const filteredData = useMemo(() => {
    let d = tableData.filter(r => r.program.toLowerCase().includes(search.toLowerCase()))
    d = [...d].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey]
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
    })
    return d
  }, [search, sortKey, sortDir])

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  function SortIcon({ col }) {
    if (sortKey !== col) return <ChevronUp size={10} className="opacity-30" />
    return sortDir === 'asc' ? <ChevronUp size={10} className="text-emerald-600" /> : <ChevronDown size={10} className="text-emerald-600" />
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">💰 Keuangan Desa</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">Dashboard Keuangan & Anggaran Desa Sarimukti — Tahun Anggaran 2024</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map(({ icon: Icon, label, short, trend, up, color, bg, border, gradFrom, gradTo }) => (
          <motion.div
            key={label}
            className={`bg-white rounded-2xl border ${border} shadow-sm p-5 hover:shadow-md transition-shadow overflow-hidden relative`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full bg-gradient-to-br ${gradFrom} ${gradTo} opacity-10`} />
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                up === true ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
              }`}>
                {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {trend}
              </span>
            </div>
            <p className="text-xl font-extrabold text-slate-900 font-poppins leading-none">{short}</p>
            <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1: Pendapatan + Belanja */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Pendapatan — Pie */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-1">🥧 Pendapatan Desa</h2>
          <p className="text-[10px] text-gray-400 font-semibold mb-4">Komposisi sumber pendapatan — 2024</p>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pendapatanData}
                  cx="50%" cy="50%"
                  innerRadius={65} outerRadius={100}
                  paddingAngle={3} dataKey="value"
                  labelLine={false}
                  label={PieLabel}
                >
                  {pendapatanData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TT} formatter={(v) => fmt(v)} />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: 10, paddingTop: 8 }}
                  formatter={(value) => <span style={{ fontWeight: 700, color: '#475569' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Belanja — Bar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-1">📊 Belanja Desa</h2>
          <p className="text-[10px] text-gray-400 font-semibold mb-4">Anggaran vs Realisasi per bidang — 2024</p>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={belanjaData} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" fontSize={10} stroke="#94A3B8" tickLine={false} tickFormatter={v => `${(v/1e6).toFixed(0)}Jt`} />
                <YAxis type="category" dataKey="name" fontSize={9} stroke="#94A3B8" tickLine={false} width={110} />
                <Tooltip {...TT} formatter={(v) => fmt(v)} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Bar name="Anggaran" dataKey="anggaran" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={10} />
                <Bar name="Realisasi" dataKey="realisasi" fill="#166534" radius={[0, 4, 4, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Transfer trend + Annual comparison */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Transfer — Area */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-1">📈 Transfer Dana Desa</h2>
          <p className="text-[10px] text-gray-400 font-semibold mb-4">Tren bulanan (Rp Juta) — Jan–Jun 2024</p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={transferTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#166534" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#166534" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="adGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={38} unit="Jt" />
                <Tooltip {...TT} formatter={(v) => [`${v} Jt`, '']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Area name="Dana Desa" dataKey="danaDesa" stroke="#166534" strokeWidth={2} fill="url(#ddGrad)" dot={{ r: 3 }} />
                <Area name="Alokasi Dana" dataKey="alokasiDana" stroke="#3B82F6" strokeWidth={2} fill="url(#adGrad)" dot={{ r: 3 }} />
                <Line name="Bagi Hasil" dataKey="bagiHasil" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
                <Line name="Bantuan Keuangan" dataKey="bantuan" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Annual comparison */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-1">📅 Perbandingan Tahunan</h2>
          <p className="text-[10px] text-gray-400 font-semibold mb-4">Pendapatan, Belanja & Transfer (Rp Miliar)</p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={42} unit="M" />
                <Tooltip {...TT} formatter={(v) => [`${v} Jt`, '']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Bar name="Pendapatan" dataKey="pendapatan" fill="#166534" radius={[4, 4, 0, 0]} barSize={18} />
                <Bar name="Belanja" dataKey="belanja" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={18} />
                <Bar name="Transfer" dataKey="transfer" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Siklus Pengelolaan */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-black text-slate-900 font-poppins text-sm mb-5">🔄 Siklus Pengelolaan Keuangan Desa</h2>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-0 overflow-x-auto">
          {siklus.map((s, i) => (
            <div key={i} className="flex sm:flex-col items-center gap-0 flex-1 min-w-[110px]">
              <div className="flex sm:flex-col items-center gap-0 w-full">
                {/* Card */}
                <motion.div
                  className={`${s.color} rounded-2xl p-4 flex flex-col items-center gap-2 text-white shadow-md w-full mx-1 sm:mx-0 my-0 sm:my-0 flex-1`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <span className="text-2xl">{s.icon}</span>
                  <div className="text-center">
                    <p className="text-[9px] font-black opacity-70">{s.step}</p>
                    <p className="text-xs font-extrabold font-poppins leading-tight">{s.title}</p>
                    <p className="text-[9px] opacity-75 mt-0.5 leading-snug">{s.desc}</p>
                  </div>
                </motion.div>
                {/* Arrow */}
                {i < siklus.length - 1 && (
                  <div className="shrink-0 text-gray-300 font-bold text-lg px-1 sm:rotate-90 sm:my-1">›</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Financial table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-black text-slate-900 font-poppins text-sm">📋 Tabel Program & Anggaran</h2>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari program..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-4 py-2 text-xs font-semibold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-gray-50 w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {[
                  { key: 'program', label: 'Program' },
                  { key: 'anggaran', label: 'Anggaran' },
                  { key: 'realisasi', label: 'Realisasi' },
                  { key: null, label: 'Persentase' },
                  { key: 'status', label: 'Status' },
                ].map(col => (
                  <th
                    key={col.label}
                    className={`px-4 py-3 text-left font-black text-gray-500 uppercase tracking-wider text-[9px] ${col.key ? 'cursor-pointer hover:text-slate-700 select-none' : ''}`}
                    onClick={() => col.key && toggleSort(col.key)}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.key && <SortIcon col={col.key} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, i) => {
                const pct = row.anggaran > 0 ? Math.round((row.realisasi / row.anggaran) * 100) : 0
                return (
                  <tr key={row.id} className={`border-b border-gray-50 hover:bg-emerald-50/50 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                    <td className="px-4 py-3 font-semibold text-slate-700 font-poppins max-w-[200px]">
                      <span className="line-clamp-2">{row.program}</span>
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-600 whitespace-nowrap">{fmt(row.anggaran)}</td>
                    <td className="px-4 py-3 font-bold text-slate-600 whitespace-nowrap">{fmt(row.realisasi)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 min-w-[90px]">
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct >= 90 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-400' : 'bg-blue-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className={`text-[10px] font-extrabold ${pct >= 90 ? 'text-emerald-600' : pct >= 50 ? 'text-amber-600' : 'text-blue-600'}`}>{pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                )
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-xs text-gray-400 font-semibold">Tidak ada data ditemukan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer summary */}
        <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-gray-500 pt-3 border-t border-gray-100">
          <span>Total program: <b className="text-slate-700">{filteredData.length}</b></span>
          <span>Total anggaran: <b className="text-slate-700">{fmt(filteredData.reduce((a, r) => a + r.anggaran, 0))}</b></span>
          <span>Total realisasi: <b className="text-emerald-600">{fmt(filteredData.reduce((a, r) => a + r.realisasi, 0))}</b></span>
        </div>
      </div>
    </div>
  )
}
