import { useState } from 'react'
import { Zap, Upload, Save, CheckCircle, TrendingUp } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const monthlyEnergy = [
  { month: 'Jan', PLTS: 4200, Biogas: 1800, Mikrohidro: 900 },
  { month: 'Feb', PLTS: 3800, Biogas: 1900, Mikrohidro: 850 },
  { month: 'Mar', PLTS: 4600, Biogas: 1750, Mikrohidro: 920 },
  { month: 'Apr', PLTS: 5100, Biogas: 1820, Mikrohidro: 880 },
  { month: 'Mei', PLTS: 5400, Biogas: 1900, Mikrohidro: 910 },
  { month: 'Jun', PLTS: 5800, Biogas: 1980, Mikrohidro: 950 },
]

const TOOLTIP = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

export default function EnergiDesaPanel() {
  const [saved, setSaved] = useState(false)
  const [monitoring, setMonitoring] = useState({
    pltsKapasitas: '45',
    pltsProduksi: '5800',
    pltsStatus: 'Aktif',
    biogasUnit: '12',
    biogasProduksi: '1980',
    biogasStatus: 'Aktif',
    mikrohidroKapasitas: '15',
    mikrohidroStatus: 'Aktif',
    mikrohidroProduksi: '950',
    totalRumah: '97',
    periode: 'Juni 2024',
  })

  const setF = (k) => (v) => setMonitoring(m => ({ ...m, [k]: v }))
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  const ENERGY_SYSTEMS = [
    {
      key: 'PLTS', label: '☀️ PLTS (Panel Surya)', color: '#F59E0B', bg: 'bg-yellow-50',
      fields: [
        ['Kapasitas (kWp)', 'pltsKapasitas', 'number'],
        ['Produksi (kWh/bulan)', 'pltsProduksi', 'number'],
        ['Status', 'pltsStatus', 'text'],
      ]
    },
    {
      key: 'Biogas', label: '🌿 Biogas', color: '#22C55E', bg: 'bg-green-50',
      fields: [
        ['Unit Aktif', 'biogasUnit', 'number'],
        ['Produksi (m³/bulan)', 'biogasProduksi', 'number'],
        ['Status', 'biogasStatus', 'text'],
      ]
    },
    {
      key: 'Mikrohidro', label: '💧 Mikrohidro', color: '#3B82F6', bg: 'bg-blue-50',
      fields: [
        ['Kapasitas (kW)', 'mikrohidroKapasitas', 'number'],
        ['Produksi (kWh/bulan)', 'mikrohidroProduksi', 'number'],
        ['Status', 'mikrohidroStatus', 'text'],
      ]
    },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Energi Desa</h2>
          <p className="text-sm text-gray-500 font-semibold">Monitoring sistem energi terbarukan Desa Sarimukti</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-yellow-700 border border-yellow-200 bg-yellow-50 hover:bg-yellow-100 cursor-pointer transition-colors">
            <Upload size={14} />Upload Data
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" />
          </label>
          {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Produksi', value: `${(Number(monitoring.pltsProduksi) + Number(monitoring.biogasProduksi) + Number(monitoring.mikrohidroProduksi)).toLocaleString('id-ID')} kWh`, icon: '⚡', color: 'bg-yellow-500', bg: 'bg-yellow-50' },
          { label: 'Rumah Terlayani', value: `${monitoring.totalRumah} KK`, icon: '🏠', color: 'bg-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Sistem Aktif', value: '3 Sistem', icon: '🔋', color: 'bg-blue-500', bg: 'bg-blue-50' },
          { label: 'Emisi Dihemat', value: '4.2 Ton CO₂', icon: '🌿', color: 'bg-green-500', bg: 'bg-green-50' },
        ].map(({ label, value, icon, color, bg }) => (
          <div key={label} className={`${bg} rounded-2xl border border-gray-100 p-4`}>
            <span className="text-2xl">{icon}</span>
            <p className="text-base font-extrabold text-slate-900 font-poppins mt-2 leading-tight">{value}</p>
            <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Per-system monitoring */}
      {ENERGY_SYSTEMS.map(({ key, label, color, bg, fields }) => (
        <div key={key} className={`${bg} rounded-2xl border border-gray-100 shadow-sm p-5`}>
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: color }} />
            {label}
            <span className="ml-auto text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
              ● Aktif
            </span>
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {fields.map(([label2, fk, type]) => (
              <div key={fk}>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label2}</label>
                <input type={type} value={monitoring[fk]} onChange={e => setF(fk)(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-white" />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Production chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-900 font-poppins text-sm mb-4">⚡ Produksi Energi Bulanan (kWh)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyEnergy} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
            <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={50} tickFormatter={v => `${(v/1000).toFixed(1)}K`} />
            <Tooltip {...TOOLTIP} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            <Bar name="PLTS" dataKey="PLTS" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={18} />
            <Bar name="Biogas" dataKey="Biogas" fill="#22C55E" radius={[4, 4, 0, 0]} barSize={18} />
            <Bar name="Mikrohidro" dataKey="Mikrohidro" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        style={{ background: 'linear-gradient(135deg, #d97706, #b45309)' }}>
        <Save size={16} />Simpan Data Energi
      </button>
    </div>
  )
}
