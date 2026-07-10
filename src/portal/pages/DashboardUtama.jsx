import { useState, useEffect } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell
} from 'recharts'
import { Users, MapPin, Store, TreePine, TrendingUp, TrendingDown, Activity, Newspaper, CalendarDays, Clock as ClockIcon } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import L from 'leaflet'

// Fix Leaflet default icon issue with Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// ── Mock data ──────────────────────────────────────────────
const populationData = [
  { year: '2020', jiwa: 11200 }, { year: '2021', jiwa: 11540 },
  { year: '2022', jiwa: 11890 }, { year: '2023', jiwa: 12210 },
  { year: '2024', jiwa: 12547 },
]
const economyData = [
  { year: '2020', Pertanian: 60, Industri: 20, Jasa: 20 },
  { year: '2021', Pertanian: 55, Industri: 25, Jasa: 20 },
  { year: '2022', Pertanian: 50, Industri: 30, Jasa: 20 },
  { year: '2023', Pertanian: 45, Industri: 35, Jasa: 20 },
  { year: '2024', Pertanian: 40, Industri: 40, Jasa: 20 },
]
const landData = [
  { name: 'Permukiman', value: 35, color: '#3B82F6' },
  { name: 'Pertanian', value: 30, color: '#22C55E' },
  { name: 'RTH', value: 15, color: '#10B981' },
  { name: 'Industri', value: 12, color: '#F59E0B' },
  { name: 'Lainnya', value: 8, color: '#94A3B8' },
]
const wasteMonthly = [
  { month: 'Jan', ton: 12 }, { month: 'Feb', ton: 14 }, { month: 'Mar', ton: 13 },
  { month: 'Apr', ton: 16 }, { month: 'Mei', ton: 15 }, { month: 'Jun', ton: 18 },
]
const statCards = [
  { icon: Users,    label: 'Jumlah Penduduk',  value: '12.547', unit: 'Jiwa', trend: '+1.9%', up: true,  color: 'bg-blue-500',    bg: 'bg-blue-50',   border: 'border-blue-100' },
  { icon: MapPin,   label: 'Luas Wilayah',     value: '1.250',  unit: 'Ha',   trend: 'Stabil', up: null,  color: 'bg-emerald-500', bg: 'bg-emerald-50',border: 'border-emerald-100' },
  { icon: Store,    label: 'Jumlah UMKM',      value: '248',    unit: 'Unit', trend: '+12%',  up: true,  color: 'bg-amber-500',   bg: 'bg-amber-50',  border: 'border-amber-100' },
  { icon: TreePine, label: 'Persentase RTH',   value: '22.4',   unit: '%',    trend: '+2.1%', up: true,  color: 'bg-green-600',   bg: 'bg-green-50',  border: 'border-green-100' },
]
const news = [
  { category: 'Pengumuman', title: 'Musyawarah RKPDesa 2025 — 15 Juni 2024', date: '3 Jun 2024', icon: '📢' },
  { category: 'Program', title: 'Penerimaan Nasabah Bank Sampah Gelombang II', date: '1 Jun 2024', icon: '♻️' },
  { category: 'Energi', title: 'Subsidi Panel Surya Tahap 2 Resmi Dibuka', date: '29 Mei 2024', icon: '⚡' },
  { category: 'Agenda', title: 'Senam Posyandu Dusun II — Setiap Jumat Pagi', date: '28 Mei 2024', icon: '🏥' },
]
const agenda = [
  { date: '15 Jun', day: 'Sab', title: 'Musyawarah RKPDesa 2025', time: '09:00 WIB', place: 'Balai Desa', color: 'bg-emerald-500' },
  { date: '17 Jun', day: 'Sen', title: 'Penerimaan Nasabah Bank Sampah', time: '08:00 WIB', place: 'Sekretariat Bank Sampah', color: 'bg-blue-500' },
  { date: '20 Jun', day: 'Kam', title: 'Sosialisasi Program PLTSa Tahap III', time: '13:00 WIB', place: 'Aula Dusun II', color: 'bg-amber-500' },
  { date: '24 Jun', day: 'Sen', title: 'Posyandu Dusun I & II', time: '09:00 WIB', place: 'Posyandu Melati', color: 'bg-purple-500' },
  { date: '28 Jun', day: 'Jum', title: 'Pelatihan UMKM Anyaman Bambu', time: '10:00 WIB', place: 'Gedung Serbaguna', color: 'bg-rose-500' },
]

// Desa Sarimukti coordinates (Cipatat, Bandung Barat)
const DESA_CENTER = [-6.8174, 107.3245]
const villagePoints = [
  { pos: [-6.8174, 107.3245], label: 'Kantor Desa', icon: '🏛️', color: '#166534' },
  { pos: [-6.8155, 107.3218], label: 'Dusun I — Masjid Al-Ikhlas', icon: '🕌', color: '#3B82F6' },
  { pos: [-6.8195, 107.3270], label: 'Dusun II — Bank Sampah', icon: '♻️', color: '#22C55E' },
  { pos: [-6.8142, 107.3285], label: 'Dusun III — PLTSa', icon: '⚡', color: '#F59E0B' },
  { pos: [-6.8210, 107.3200], label: 'Eco Industry Zone', icon: '🏭', color: '#8B5CF6' },
  { pos: [-6.8165, 107.3260], label: 'Posyandu Melati', icon: '🏥', color: '#EC4899' },
]

const TOOLTIP_STYLE = {
  contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' }
}

function LiveClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="text-xs font-bold text-gray-500 font-mono tabular-nums">
      {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  )
}

export default function DashboardUtama() {
  const [activeChart, setActiveChart] = useState('populasi')

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Page title */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">Dashboard Utama</h1>
          <p className="text-sm text-gray-500 font-semibold mt-0.5">Ringkasan Data &amp; Statistik Desa Sarimukti — Update: Juni 2024</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm">
          <ClockIcon size={13} className="text-emerald-600" />
          <LiveClock />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ icon: Icon, label, value, unit, trend, up, color, bg, border }) => (
          <div key={label} className={`bg-white rounded-2xl border ${border} shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                up === true ? 'bg-emerald-100 text-emerald-700' : up === false ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'
              }`}>
                {up === true && <TrendingUp size={10} />}
                {up === false && <TrendingDown size={10} />}
                {trend}
              </span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 font-poppins leading-none">
                {value}<span className="text-sm font-bold text-gray-400 ml-1">{unit}</span>
              </p>
              <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Map row */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Charts panel */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-black text-slate-900 font-poppins text-sm">📊 Grafik Pembangunan</h2>
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
              {[['populasi','Kependudukan'],['ekonomi','Ekonomi'],['lahan','Lahan'],['sampah','Sampah']].map(([key, lbl]) => (
                <button key={key} onClick={() => setActiveChart(key)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide transition-all ${activeChart === key ? 'bg-[#166534] text-white shadow' : 'text-gray-500 hover:text-slate-700'}`}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              {activeChart === 'populasi' ? (
                <BarChart data={populationData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                  <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={52} tickFormatter={v => v.toLocaleString('id-ID')} />
                  <Tooltip {...TOOLTIP_STYLE} />
                  <Bar name="Penduduk (Jiwa)" dataKey="jiwa" fill="#166534" radius={[6,6,0,0]} barSize={40} />
                </BarChart>
              ) : activeChart === 'ekonomi' ? (
                <LineChart data={economyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                  <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} unit="%" />
                  <Tooltip {...TOOLTIP_STYLE} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                  <Line name="Pertanian (%)" dataKey="Pertanian" stroke="#166534" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line name="Industri (%)"  dataKey="Industri"  stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line name="Jasa (%)"      dataKey="Jasa"      stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              ) : activeChart === 'lahan' ? (
                <PieChart>
                  <Pie data={landData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`} labelLine={true}>
                    {landData.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip {...TOOLTIP_STYLE} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              ) : (
                <BarChart data={wasteMonthly} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                  <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} unit="T" />
                  <Tooltip {...TOOLTIP_STYLE} />
                  <Bar name="Sampah Terkumpul (Ton)" dataKey="ton" fill="#22C55E" radius={[6,6,0,0]} barSize={32} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leaflet Map */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-black text-slate-900 font-poppins text-sm">🗺️ Peta Wilayah Desa</h2>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
              Live
            </span>
          </div>
          <div className="flex-1 rounded-xl overflow-hidden border border-gray-100 min-h-[240px]">
            <MapContainer
              center={DESA_CENTER}
              zoom={14}
              style={{ height: '100%', width: '100%', minHeight: 240 }}
              scrollWheelZoom={false}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {villagePoints.map((pt, i) => (
                <CircleMarker
                  key={i}
                  center={pt.pos}
                  radius={10}
                  fillColor={pt.color}
                  color="white"
                  weight={2}
                  opacity={1}
                  fillOpacity={0.9}
                >
                  <Popup>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, minWidth: 140 }}>
                      <p style={{ fontWeight: 800, color: '#0f172a', margin: 0 }}>{pt.icon} {pt.label}</p>
                      <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: 11 }}>Desa Sarimukti, Cipatat</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[['🏘️','3 Dusun'],['🏠','8 RW'],['👥','24 RT'],['🏛️','6 Fasilitas']].map(([icon, label]) => (
              <div key={label} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                <span className="text-sm">{icon}</span>
                <span className="text-xs font-bold text-slate-600 font-poppins">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* News & Agenda */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* News */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Newspaper size={16} className="text-[#166534]" />
            <h2 className="font-black text-slate-900 font-poppins text-sm">Berita &amp; Pengumuman</h2>
          </div>
          <div className="space-y-2">
            {news.map((n, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 cursor-pointer group">
                <span className="text-xl shrink-0">{n.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">{n.category}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700 group-hover:text-[#166534] transition-colors truncate">{n.title}</p>
                  <p className="text-[11px] text-gray-400 font-semibold mt-0.5">{n.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Village Agenda */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays size={16} className="text-[#166534]" />
            <h2 className="font-black text-slate-900 font-poppins text-sm">Agenda Desa — Juni 2024</h2>
          </div>
          <div className="space-y-2.5">
            {agenda.map((item, i) => (
              <div key={i} className="flex gap-3 items-start group hover:bg-gray-50 rounded-xl p-2 -mx-2 transition-colors cursor-pointer">
                <div className={`shrink-0 w-12 ${item.color} rounded-xl flex flex-col items-center justify-center py-2 shadow-sm`}>
                  <span className="text-white text-[10px] font-bold uppercase">{item.day}</span>
                  <span className="text-white text-lg font-extrabold font-poppins leading-none">{item.date.split(' ')[0]}</span>
                  <span className="text-white/70 text-[9px] font-semibold">{item.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 font-poppins leading-tight group-hover:text-[#166534] transition-colors">{item.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[10px] text-gray-400 font-semibold">
                      <ClockIcon size={9} />
                      {item.time}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold truncate">📍 {item.place}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Program progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity size={16} className="text-[#166534]" />
          <h2 className="font-black text-slate-900 font-poppins text-sm">Realisasi Program 2024</h2>
          <span className="ml-auto text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">81% Selesai</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Eco Industry',      pct: 85, color: 'bg-[#166534]', textColor: 'text-[#166534]' },
            { label: 'Bank Sampah',       pct: 100, color: 'bg-emerald-500', textColor: 'text-emerald-600' },
            { label: 'Energi Desa',       pct: 62, color: 'bg-amber-500', textColor: 'text-amber-600' },
            { label: 'Smart Environment', pct: 78, color: 'bg-blue-500', textColor: 'text-blue-600' },
          ].map(({ label, pct, color, textColor }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-700 font-poppins">{label}</span>
                <span className={`text-sm font-extrabold ${textColor}`}>{pct}%</span>
              </div>
              <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color} transition-all duration-1000`} style={{ width: `${pct}%` }} />
              </div>
              <p className="text-[10px] text-gray-400 font-semibold mt-1.5">Target RKPDesa 2024</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
