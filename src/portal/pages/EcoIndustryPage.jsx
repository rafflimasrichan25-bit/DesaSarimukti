import { useState } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts'
import { Factory, Users, TrendingUp, BadgeDollarSign, Search, ChevronUp, ChevronDown, MapPin } from 'lucide-react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const DESA_CENTER = [-6.8174, 107.3245]

const produksiData = [
  { year: '2020', ton: 820 }, { year: '2021', ton: 940 }, { year: '2022', ton: 1100 },
  { year: '2023', ton: 1350 }, { year: '2024', ton: 1520 },
]
const tkData = [
  { year: '2020', orang: 280 }, { year: '2021', orang: 310 }, { year: '2022', orang: 360 },
  { year: '2023', orang: 420 }, { year: '2024', orang: 480 },
]
const padData = [
  { year: '2020', juta: 180 }, { year: '2021', juta: 220 }, { year: '2022', juta: 290 },
  { year: '2023', juta: 370 }, { year: '2024', juta: 440 },
]

const industries = [
  { nama: 'Daur Ulang Plastik Mandiri',    jenis: 'Daur Ulang',   status: 'Aktif',        tk: 42, produksi: '280 Ton/th',    omzet: 'Rp 420 Jt', pos: [-6.8182, 107.3255] },
  { nama: 'Pengolahan Kompos EcoSari',     jenis: 'Pengolahan',   status: 'Aktif',        tk: 28, produksi: '150 Ton/th',    omzet: 'Rp 210 Jt', pos: [-6.8200, 107.3232] },
  { nama: 'Industri Kreatif Anyaman',      jenis: 'Kreatif',      status: 'Aktif',        tk: 35, produksi: '8.400 Unit/th', omzet: 'Rp 180 Jt', pos: [-6.8158, 107.3268] },
  { nama: 'UMKM Kripik Jagung Industri',  jenis: 'Rumah Tangga', status: 'Aktif',        tk: 18, produksi: '60 Ton/th',     omzet: 'Rp 95 Jt',  pos: [-6.8145, 107.3225] },
  { nama: 'Workshop Furnitur Bambu',       jenis: 'Kreatif',      status: 'Aktif',        tk: 22, produksi: '1.200 Set/th',  omzet: 'Rp 260 Jt', pos: [-6.8212, 107.3278] },
  { nama: 'Pengolahan Biogas',             jenis: 'Pengolahan',   status: 'Pengembangan', tk: 8,  produksi: '—',             omzet: '—',          pos: [-6.8168, 107.3240] },
  { nama: 'Bank Sampah Organik',           jenis: 'Daur Ulang',   status: 'Aktif',        tk: 15, produksi: '95 Ton/th',     omzet: 'Rp 72 Jt',  pos: [-6.8190, 107.3210] },
]

const jenisBadge = {
  'Daur Ulang': 'bg-emerald-100 text-emerald-700',
  'Pengolahan':  'bg-blue-100 text-blue-700',
  'Kreatif':     'bg-purple-100 text-purple-700',
  'Rumah Tangga':'bg-amber-100 text-amber-700',
}
const jenisColor = {
  'Daur Ulang': '#10B981',
  'Pengolahan':  '#3B82F6',
  'Kreatif':     '#8B5CF6',
  'Rumah Tangga':'#F59E0B',
}

const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

export default function EcoIndustryPage() {
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState('nama')
  const [sortAsc, setSortAsc] = useState(true)
  const [activeChart, setActiveChart] = useState('produksi')

  const filtered = industries
    .filter(r => r.nama.toLowerCase().includes(search.toLowerCase()) || r.jenis.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortField] ?? '', bv = b[sortField] ?? ''
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })

  const sort = (f) => { if (sortField === f) setSortAsc(a => !a); else { setSortField(f); setSortAsc(true) } }
  const SortIcon = ({ f }) => sortField === f ? (sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : <ChevronUp size={12} className="opacity-20" />

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">🏭 Eco Industry</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">Data Industri Hijau &amp; Hilirisasi Pertanian Desa Sarimukti</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Factory,          label: 'Jumlah Industri', value: '24',   unit: 'Unit',   color: 'text-[#166534]', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { icon: TrendingUp,       label: 'Industri Aktif',  value: '21',   unit: 'Unit',   color: 'text-blue-600',  bg: 'bg-blue-50',    border: 'border-blue-100' },
          { icon: Users,            label: 'Tenaga Kerja',    value: '480',  unit: 'Orang',  color: 'text-amber-600', bg: 'bg-amber-50',   border: 'border-amber-100' },
          { icon: BadgeDollarSign,  label: 'Omzet Tahunan',  value: '1,44', unit: 'M/Th',   color: 'text-purple-600',bg: 'bg-purple-50',  border: 'border-purple-100' },
        ].map(({ icon: Icon, label, value, unit, color, bg, border }) => (
          <div key={label} className={`bg-white rounded-2xl border ${border} shadow-sm p-5`}>
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 font-poppins">{value}<span className="text-sm font-bold text-gray-400 ml-1">{unit}</span></p>
            <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-black text-slate-900 font-poppins text-sm">📈 Statistik Industri</h2>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {[['produksi','Produksi'],['tk','Tenaga Kerja'],['pad','Kontribusi PAD']].map(([k,l]) => (
              <button key={k} onClick={() => setActiveChart(k)}
                className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide transition-all ${activeChart === k ? 'bg-[#166534] text-white shadow' : 'text-gray-500 hover:text-slate-700'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'produksi' ? (
              <BarChart data={produksiData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={45} unit="T" />
                <Tooltip {...TT} /><Bar name="Produksi (Ton)" dataKey="ton" fill="#166534" radius={[6,6,0,0]} barSize={40} />
              </BarChart>
            ) : activeChart === 'tk' ? (
              <BarChart data={tkData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={45} />
                <Tooltip {...TT} /><Bar name="Tenaga Kerja (Orang)" dataKey="orang" fill="#3B82F6" radius={[6,6,0,0]} barSize={40} />
              </BarChart>
            ) : (
              <LineChart data={padData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={50} unit="Jt" />
                <Tooltip {...TT} /><Line name="Kontribusi PAD (Juta)" dataKey="juta" stroke="#F59E0B" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sebaran Industri Map */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-[#166534]" />
            <h2 className="font-black text-slate-900 font-poppins text-sm">🗺️ Sebaran Industri Desa</h2>
          </div>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
            GIS Live
          </span>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mb-4">
          {Object.entries(jenisColor).map(([jenis, color]) => (
            <div key={jenis} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-[10px] font-bold text-slate-600">{jenis}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl overflow-hidden border border-gray-100" style={{ height: 380 }}>
          <MapContainer
            center={DESA_CENTER}
            zoom={14}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {industries.map((ind, i) => (
              <CircleMarker
                key={i}
                center={ind.pos}
                radius={ind.status === 'Aktif' ? 12 : 8}
                fillColor={jenisColor[ind.jenis]}
                color="white"
                weight={2}
                opacity={1}
                fillOpacity={ind.status === 'Aktif' ? 0.9 : 0.5}
              >
                <Popup>
                  <div style={{ fontFamily: 'Poppins, sans-serif', minWidth: 180 }}>
                    <p style={{ fontWeight: 800, fontSize: 12, color: '#0f172a', margin: '0 0 4px' }}>{ind.nama}</p>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, background: ind.status === 'Aktif' ? '#d1fae5' : '#fef3c7', color: ind.status === 'Aktif' ? '#065f46' : '#92400e', borderRadius: 6, padding: '2px 6px' }}>{ind.status}</span>
                    </div>
                    <p style={{ fontSize: 11, color: '#475569', margin: '2px 0' }}>📦 Jenis: {ind.jenis}</p>
                    <p style={{ fontSize: 11, color: '#475569', margin: '2px 0' }}>👷 Tenaga Kerja: {ind.tk} orang</p>
                    {ind.produksi !== '—' && <p style={{ fontSize: 11, color: '#475569', margin: '2px 0' }}>⚙️ Produksi: {ind.produksi}</p>}
                    {ind.omzet !== '—' && <p style={{ fontSize: 11, fontWeight: 700, color: '#166534', margin: '4px 0 0' }}>💰 Omzet: {ind.omzet}</p>}
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-black text-slate-900 font-poppins text-sm">📋 Direktori Industri</h2>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 w-64 focus-within:border-emerald-400 transition-colors">
            <Search size={14} className="text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari industri..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full" />
          </div>
        </div>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {[['nama','Nama Industri'],['jenis','Jenis'],['status','Status'],['tk','Tenaga Kerja'],['produksi','Produksi'],['omzet','Omzet']].map(([f,l]) => (
                  <th key={f} onClick={() => sort(f)} className="px-4 py-3 text-left text-[11px] font-black uppercase tracking-wider text-gray-500 cursor-pointer hover:text-[#166534] transition-colors whitespace-nowrap">
                    <span className="flex items-center gap-1">{l}<SortIcon f={f} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((r, i) => (
                <tr key={i} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-700">{r.nama}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${jenisBadge[r.jenis]}`}>{r.jenis}</span></td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${r.status === 'Aktif' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-semibold">{r.tk} Orang</td>
                  <td className="px-4 py-3 text-slate-600 font-semibold">{r.produksi}</td>
                  <td className="px-4 py-3 font-bold text-[#166534]">{r.omzet}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400 text-sm">Tidak ada data ditemukan</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-gray-400 font-semibold mt-3">Menampilkan {filtered.length} dari {industries.length} industri</p>
      </div>
    </div>
  )
}
