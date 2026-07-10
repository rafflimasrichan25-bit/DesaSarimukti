import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Zap, Sun, Wind, Leaf, TrendingDown } from 'lucide-react'

const harian = [
  { jam: '06', kwh: 0.2 }, { jam: '08', kwh: 1.8 }, { jam: '10', kwh: 3.4 }, { jam: '12', kwh: 4.2 },
  { jam: '14', kwh: 3.9 }, { jam: '16', kwh: 2.6 }, { jam: '18', kwh: 0.8 }, { jam: '20', kwh: 0.1 },
]
const bulanan = [
  { month: 'Jan', kwh: 3800 }, { month: 'Feb', kwh: 4100 }, { month: 'Mar', kwh: 4400 },
  { month: 'Apr', kwh: 4200 }, { month: 'Mei', kwh: 3900 }, { month: 'Jun', kwh: 3600 },
]
const co2Data = [
  { year: '2020', ton: 12 }, { year: '2021', ton: 28 }, { year: '2022', ton: 45 },
  { year: '2023', ton: 68 }, { year: '2024', ton: 92 },
]
const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

const monitors = [
  { icon: Sun,  label: 'PLTS (Solar Panel)', cap: '250 kWp', prod: '4.2 kW', status: 'Aktif', pct: 84, color: 'text-amber-500', bar: 'bg-amber-400' },
  { icon: Leaf, label: 'Biogas Unit',         cap: '50 m³/hari', prod: '42 m³', status: 'Aktif', pct: 84, color: 'text-emerald-500', bar: 'bg-emerald-400' },
  { icon: Wind, label: 'Mikrohidro',          cap: '30 kW',  prod: '18 kW', status: 'Aktif', pct: 60, color: 'text-blue-500', bar: 'bg-blue-400' },
]

export default function EnergiDesaPage() {
  const [activeChart, setActiveChart] = useState('harian')
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">⚡ Energi Terbarukan Desa</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">Monitoring Sistem Energi Bersih Desa Sarimukti</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Zap,         label: 'Total Kapasitas', value: '330', unit: 'kWp', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
          { icon: Sun,         label: 'Jumlah Panel Surya', value: '480', unit: 'Unit', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
          { icon: Zap,         label: 'Produksi Energi', value: '4.200', unit: 'kWh/hari', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { icon: TrendingDown,label: 'Pengurangan Emisi', value: '92', unit: 'Ton CO₂/th', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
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

      {/* Monitoring Dashboard */}
      <div className="grid md:grid-cols-3 gap-4">
        {monitors.map(({ icon: Icon, label, cap, prod, status, pct, color, bar }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-700 font-poppins leading-tight">{label}</p>
                  <p className="text-[10px] text-gray-400 font-semibold">Kapasitas: {cap}</p>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-700 font-black px-2 py-0.5 rounded-full">{status}</span>
            </div>
            {/* Gauge */}
            <div className="text-center mb-3">
              <div className="relative w-24 h-24 mx-auto">
                <svg viewBox="0 0 100 100" className="transform -rotate-90 w-24 h-24">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#F1F5F9" strokeWidth="10" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="10"
                    strokeDasharray={`${2 * Math.PI * 40 * pct / 100} ${2 * Math.PI * 40 * (1 - pct / 100)}`}
                    className={color} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold text-slate-800 font-poppins leading-none">{pct}%</span>
                  <span className="text-[9px] text-gray-400 font-semibold">Efisiensi</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span>Produksi saat ini</span>
              <span className={color}>{prod}</span>
            </div>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full ${bar} rounded-full`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-black text-slate-900 font-poppins text-sm">📈 Grafik Produksi Energi</h2>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {[['harian','Harian'],['bulanan','Bulanan'],['co2','Reduksi CO₂']].map(([k,l]) => (
              <button key={k} onClick={() => setActiveChart(k)}
                className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide transition-all ${activeChart === k ? 'bg-[#166534] text-white shadow' : 'text-gray-500 hover:text-slate-700'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'harian' ? (
              <AreaChart data={harian} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="energiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="jam" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} unit="kW" />
                <Tooltip {...TT} />
                <Area name="Produksi (kW)" dataKey="kwh" stroke="#F59E0B" strokeWidth={3} fill="url(#energiGrad)" dot={{ r: 4, fill: '#F59E0B' }} />
              </AreaChart>
            ) : activeChart === 'bulanan' ? (
              <BarChart data={bulanan} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={50} unit="kWh" />
                <Tooltip {...TT} /><Bar name="Produksi (kWh)" dataKey="kwh" fill="#166534" radius={[6,6,0,0]} barSize={36} />
              </BarChart>
            ) : (
              <AreaChart data={co2Data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={42} unit="Ton" />
                <Tooltip {...TT} />
                <Area name="CO₂ Dihemat (Ton)" dataKey="ton" stroke="#22C55E" strokeWidth={3} fill="url(#co2Grad)" dot={{ r: 4, fill: '#22C55E' }} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
