import { ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

const sdgsData = [
  { no: 1,  name: 'Tanpa Kemiskinan',             pct: 78, status: 'Baik',        color: '#E5243B', icon: '🏠' },
  { no: 2,  name: 'Tanpa Kelaparan',               pct: 85, status: 'Sangat Baik', color: '#DDA63A', icon: '🌾' },
  { no: 3,  name: 'Kehidupan Sehat & Sejahtera',   pct: 82, status: 'Baik',        color: '#4C9F38', icon: '❤️' },
  { no: 4,  name: 'Pendidikan Berkualitas',         pct: 88, status: 'Sangat Baik', color: '#C5192D', icon: '📚' },
  { no: 5,  name: 'Kesetaraan Gender',              pct: 72, status: 'Baik',        color: '#FF3A21', icon: '♀️' },
  { no: 6,  name: 'Air Bersih & Sanitasi',          pct: 91, status: 'Sangat Baik', color: '#26BDE2', icon: '💧' },
  { no: 7,  name: 'Energi Terjangkau & Bersih',     pct: 64, status: 'Berkembang',  color: '#FCC30B', icon: '⚡' },
  { no: 8,  name: 'Pekerjaan Layak & Pertumbuhan',  pct: 76, status: 'Baik',        color: '#A21942', icon: '💼' },
  { no: 9,  name: 'Industri, Inovasi & Infrastruktur', pct: 70, status: 'Baik',    color: '#FD6925', icon: '🏭' },
  { no: 10, name: 'Berkurangnya Kesenjangan',        pct: 68, status: 'Berkembang',  color: '#DD1367', icon: '⚖️' },
  { no: 11, name: 'Kota & Komunitas Berkelanjutan',  pct: 80, status: 'Baik',        color: '#FD9D24', icon: '🏙️' },
  { no: 12, name: 'Konsumsi & Produksi Bertanggung Jawab', pct: 75, status: 'Baik', color: '#BF8B2E', icon: '♻️' },
  { no: 13, name: 'Penanganan Perubahan Iklim',      pct: 65, status: 'Berkembang',  color: '#3F7E44', icon: '🌍' },
  { no: 14, name: 'Ekosistem Lautan',                pct: 55, status: 'Perlu Perhatian', color: '#0A97D9', icon: '🐟' },
  { no: 15, name: 'Ekosistem Daratan',               pct: 82, status: 'Baik',        color: '#56C02B', icon: '🌲' },
  { no: 16, name: 'Perdamaian, Keadilan & Kelembagaan', pct: 88, status: 'Sangat Baik', color: '#00689D', icon: '🕊️' },
  { no: 17, name: 'Kemitraan untuk Tujuan',          pct: 74, status: 'Baik',        color: '#19486A', icon: '🤝' },
  { no: 18, name: 'SDGs Desa (Kelembagaan Desa)',     pct: 90, status: 'Sangat Baik', color: '#166534', icon: '🏡' },
]

const statusColor = {
  'Sangat Baik':     'bg-emerald-100 text-emerald-700',
  'Baik':            'bg-blue-100 text-blue-700',
  'Berkembang':      'bg-amber-100 text-amber-700',
  'Perlu Perhatian': 'bg-red-100 text-red-700',
}

const radarData = [
  { subject: 'Sosial',      val: 82 },
  { subject: 'Ekonomi',     val: 74 },
  { subject: 'Lingkungan',  val: 70 },
  { subject: 'Kesehatan',   val: 82 },
  { subject: 'Pendidikan',  val: 88 },
  { subject: 'Tata Kelola', val: 88 },
]

const trendData = [
  { year: '2021', score: 62 }, { year: '2022', score: 68 },
  { year: '2023', score: 73 }, { year: '2024', score: 78 },
]

const dusunData = [
  { dusun: 'Dusun I', score: 80 }, { dusun: 'Dusun II', score: 76 }, { dusun: 'Dusun III', score: 72 },
]

const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

const avgScore = Math.round(sdgsData.reduce((s, d) => s + d.pct, 0) / sdgsData.length)

export default function SdgsDesaPage() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">🌍 SDGs Desa</h1>
          <p className="text-sm text-gray-500 font-semibold mt-0.5">Capaian 18 Tujuan Pembangunan Berkelanjutan Desa Sarimukti — 2024</p>
        </div>
        <div className="bg-[#166534] text-white rounded-2xl px-5 py-3 flex items-center gap-4 shadow-lg">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider opacity-80">Skor Pembangunan Desa</p>
            <p className="text-3xl font-extrabold font-poppins leading-none">{avgScore}<span className="text-sm font-bold opacity-70">/100</span></p>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider opacity-80">Status</p>
            <p className="text-sm font-extrabold text-emerald-300">Berkembang Baik</p>
          </div>
        </div>
      </div>

      {/* SDGs Grid — 18 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sdgsData.map(({ no, name, pct, status, color, icon }) => (
          <div key={no} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-sm font-poppins shrink-0 shadow-md"
                  style={{ backgroundColor: color }}>
                  {no}
                </div>
                <span className="text-lg">{icon}</span>
              </div>
              <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide ${statusColor[status]}`}>{status}</span>
            </div>
            <p className="text-xs font-bold text-slate-700 font-poppins leading-snug mb-3">{name}</p>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Capaian</span>
              <span className="text-sm font-extrabold font-poppins" style={{ color }}>{pct}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700 group-hover:opacity-90"
                style={{ width: `${pct}%`, backgroundColor: color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Analytics */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Radar Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🕸️ Radar Dimensi SDGs</h2>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontWeight: 700, fill: '#475569' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Capaian" dataKey="val" stroke="#166534" fill="#166534" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip {...TT} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">📈 Tren Capaian Tahunan</h2>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} domain={[55, 85]} />
                <Tooltip {...TT} />
                <Line name="Skor SDGs" dataKey="score" stroke="#166534" strokeWidth={3} dot={{ r: 5, fill: '#166534' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dusun comparison */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🏘️ Perbandingan Antar Dusun</h2>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dusunData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" fontSize={11} stroke="#94A3B8" tickLine={false} domain={[60, 85]} />
                <YAxis dataKey="dusun" type="category" fontSize={11} stroke="#94A3B8" tickLine={false} width={65} />
                <Tooltip {...TT} /><Bar name="Skor SDGs" dataKey="score" fill="#22C55E" radius={[0,6,6,0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
