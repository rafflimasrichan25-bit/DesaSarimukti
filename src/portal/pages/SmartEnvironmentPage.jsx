import { useState, useEffect } from 'react'
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Wind, Droplets, Thermometer, Cloud, AlertTriangle, CheckCircle } from 'lucide-react'

const aqiTrend = [
  { day: 'Sen', aqi: 42 }, { day: 'Sel', aqi: 38 }, { day: 'Rab', aqi: 55 },
  { day: 'Kam', aqi: 47 }, { day: 'Jum', aqi: 63 }, { day: 'Sab', aqi: 39 }, { day: 'Min', aqi: 35 },
]
const waterQuality = [
  { month: 'Jan', ph: 7.2, do: 6.8 }, { month: 'Feb', ph: 7.1, do: 6.5 },
  { month: 'Mar', ph: 7.4, do: 7.1 }, { month: 'Apr', ph: 7.3, do: 6.9 },
  { month: 'Mei', ph: 7.0, do: 6.6 }, { month: 'Jun', ph: 7.5, do: 7.3 },
]
const rainfallData = [
  { month: 'Jan', mm: 280 }, { month: 'Feb', mm: 310 }, { month: 'Mar', mm: 240 },
  { month: 'Apr', mm: 195 }, { month: 'Mei', mm: 120 }, { month: 'Jun', mm: 85 },
]

const alerts = [
  { type: 'warning', icon: AlertTriangle, msg: 'Kualitas udara Dusun III melebihi ambang AQI 60', time: '2 jam lalu', color: 'bg-amber-50 border-amber-200 text-amber-700' },
  { type: 'ok', icon: CheckCircle, msg: 'Sensor kualitas air Sungai Citarum kembali normal', time: '5 jam lalu', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
  { type: 'warning', icon: AlertTriangle, msg: 'Potensi hujan lebat sore hari — pantau drainase', time: '8 jam lalu', color: 'bg-blue-50 border-blue-200 text-blue-700' },
]

const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

function LiveWidget({ icon: Icon, label, value, unit, sub, color, bg }) {
  const [val, setVal] = useState(value)
  useEffect(() => {
    const t = setInterval(() => setVal(v => parseFloat((parseFloat(v) + (Math.random() - 0.5) * 0.4).toFixed(1))), 3000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />LIVE
        </span>
      </div>
      <p className="text-3xl font-extrabold text-slate-900 font-poppins leading-none">
        {val}<span className="text-sm font-bold text-gray-400 ml-1">{unit}</span>
      </p>
      <p className="text-xs font-bold text-slate-600 mt-1">{label}</p>
      <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{sub}</p>
    </div>
  )
}

export default function SmartEnvironmentPage() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">🌿 Smart Environment</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">Monitoring Kualitas Lingkungan Real-Time Desa Sarimukti</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Indeks Kualitas Udara', value: '42', unit: 'AQI', sub: 'Status: Baik', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { label: 'pH Air Sungai', value: '7.5', unit: 'pH', sub: 'Normal (6.5–8.5)', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Persentase RTH', value: '22.4', unit: '%', sub: 'Target 30% (2026)', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
          { label: 'Indeks Lingkungan', value: '78.5', unit: '/100', sub: 'Kategori: Baik', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
        ].map(({ label, value, unit, sub, color, bg, border }) => (
          <div key={label} className={`bg-white rounded-2xl border ${border} shadow-sm p-5`}>
            <p className="text-2xl font-extrabold text-slate-900 font-poppins">{value}<span className="text-sm font-bold text-gray-400 ml-1">{unit}</span></p>
            <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
            <p className={`text-[10px] font-bold mt-1 ${color}`}>{sub}</p>
          </div>
        ))}
      </div>

      {/* Live monitoring widgets */}
      <div>
        <h2 className="font-black text-slate-800 font-poppins text-sm mb-3">📡 Sensor Real-Time (Update setiap 3 detik)</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <LiveWidget icon={Wind}        label="Kualitas Udara (AQI)" value="42"   unit="AQI"  sub="Sensor Dusun I"  color="text-emerald-600" bg="bg-emerald-50" />
          <LiveWidget icon={Droplets}    label="Curah Hujan"          value="2.4"  unit="mm/h" sub="Stasiun Cuaca"   color="text-blue-600"   bg="bg-blue-50" />
          <LiveWidget icon={Thermometer} label="Suhu Udara"           value="26.8" unit="°C"   sub="Rata-rata Desa"  color="text-orange-500" bg="bg-orange-50" />
          <LiveWidget icon={Cloud}       label="Kelembaban"           value="72.3" unit="%"    sub="Kelembaban Udara" color="text-sky-500"    bg="bg-sky-50" />
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">💨 Tren AQI Mingguan</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aqiTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="day" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} />
                <Tooltip {...TT} />
                <Area name="AQI" dataKey="aqi" stroke="#22C55E" strokeWidth={2.5} fill="url(#aqiGrad)" dot={{ r: 4, fill: '#22C55E' }} />
                {/* Good threshold line */}
                <Line name="Ambang Baik (50)" data={aqiTrend.map(d => ({ ...d, threshold: 50 }))} dataKey="threshold" stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="5,4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">💧 Kualitas Air Sungai</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={waterQuality} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} />
                <Tooltip {...TT} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Line name="pH Air" dataKey="ph" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line name="DO (mg/L)" dataKey="do" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🌧️ Curah Hujan Bulanan (mm)</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rainfallData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={40} unit="mm" />
                <Tooltip {...TT} /><Bar name="Curah Hujan (mm)" dataKey="mm" fill="#67E8F9" radius={[6,6,0,0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alert Panel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">⚠️ Panel Peringatan Lingkungan</h2>
          <div className="space-y-3">
            {alerts.map(({ icon: Icon, msg, time, color }, i) => (
              <div key={i} className={`flex gap-3 p-3 rounded-xl border ${color}`}>
                <Icon size={16} className="shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold leading-snug">{msg}</p>
                  <p className="text-[10px] font-bold opacity-70 mt-1">{time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 font-semibold">Data dari jaringan sensor IoT Desa Sarimukti • Diperbarui otomatis</p>
          </div>
        </div>
      </div>
    </div>
  )
}
