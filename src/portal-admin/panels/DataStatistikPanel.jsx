import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { BarChart2, Save, CheckCircle, Upload } from 'lucide-react'

const populasiData = [
  { year: '2020', jiwa: 11200 }, { year: '2021', jiwa: 11540 },
  { year: '2022', jiwa: 11890 }, { year: '2023', jiwa: 12210 },
  { year: '2024', jiwa: 12547 },
]

const ekonomiData = [
  { year: '2020', Pertanian: 60, Industri: 20, Jasa: 20 },
  { year: '2021', Pertanian: 55, Industri: 25, Jasa: 20 },
  { year: '2022', Pertanian: 50, Industri: 30, Jasa: 20 },
  { year: '2023', Pertanian: 45, Industri: 35, Jasa: 20 },
  { year: '2024', Pertanian: 40, Industri: 40, Jasa: 20 },
]

const lingkunganData = [
  { month: 'Jan', aqi: 32, sampah: 12, energiKwh: 4200 },
  { month: 'Feb', aqi: 28, sampah: 14, energiKwh: 3800 },
  { month: 'Mar', aqi: 35, sampah: 13, energiKwh: 4600 },
  { month: 'Apr', aqi: 25, sampah: 16, energiKwh: 5100 },
  { month: 'Mei', aqi: 22, sampah: 15, energiKwh: 5400 },
  { month: 'Jun', aqi: 30, sampah: 18, energiKwh: 5800 },
]

const mataPencaharianData = [
  { name: 'Pertanian', value: 35, color: '#22C55E' },
  { name: 'Industri', value: 28, color: '#3B82F6' },
  { name: 'Perdagangan', value: 18, color: '#F59E0B' },
  { name: 'Jasa', value: 12, color: '#8B5CF6' },
  { name: 'Lainnya', value: 7, color: '#94A3B8' },
]

const TOOLTIP = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

const CHARTS = ['Kependudukan', 'Ekonomi', 'Lingkungan', 'Mata Pencaharian']

export default function DataStatistikPanel() {
  const [activeChart, setActiveChart] = useState('Kependudukan')
  const [saved, setSaved] = useState(false)

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Data Statistik</h2>
          <p className="text-sm text-gray-500 font-semibold">Visualisasi data statistik Desa Sarimukti</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-purple-700 border border-purple-200 bg-purple-50 hover:bg-purple-100 cursor-pointer transition-colors">
            <Upload size={14} />Upload Data
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" />
          </label>
          {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'IPM Desa', value: '72.4', unit: 'Poin', color: 'bg-purple-500', bg: 'bg-purple-50', desc: '+1.2 dari tahun lalu' },
          { label: 'Angka Kemiskinan', value: '8.3', unit: '%', color: 'bg-red-500', bg: 'bg-red-50', desc: '-2.1% dari 2023' },
          { label: 'AKI (per 100rb)', value: '0', unit: 'Kasus', color: 'bg-emerald-500', bg: 'bg-emerald-50', desc: 'Tidak ada kematian ibu' },
          { label: 'Elektrifikasi', value: '98.7', unit: '%', color: 'bg-yellow-500', bg: 'bg-yellow-50', desc: '97 KK terlayani PLTSa' },
        ].map(({ label, value, unit, color, bg, desc }) => (
          <div key={label} className={`${bg} rounded-2xl border border-gray-100 p-4`}>
            <div className={`w-8 h-8 ${color} rounded-lg mb-3 flex items-center justify-center`}>
              <BarChart2 size={14} className="text-white" />
            </div>
            <p className="text-xl font-extrabold text-slate-900 font-poppins leading-none">{value}<span className="text-xs font-semibold text-gray-400 ml-1">{unit}</span></p>
            <p className="text-xs font-bold text-gray-600 mt-1">{label}</p>
            <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{desc}</p>
          </div>
        ))}
      </div>

      {/* Chart panel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm">📊 Grafik Statistik</h3>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl flex-wrap">
            {CHARTS.map(c => (
              <button key={c} onClick={() => setActiveChart(c)}
                className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide transition-all ${activeChart === c ? 'bg-purple-600 text-white shadow' : 'text-gray-500 hover:text-slate-700'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'Kependudukan' ? (
              <BarChart data={populasiData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={55} tickFormatter={v => v.toLocaleString('id-ID')} />
                <Tooltip {...TOOLTIP} />
                <Bar name="Penduduk (Jiwa)" dataKey="jiwa" fill="#8B5CF6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            ) : activeChart === 'Ekonomi' ? (
              <LineChart data={ekonomiData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={35} unit="%" />
                <Tooltip {...TOOLTIP} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Line dataKey="Pertanian" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line dataKey="Industri" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line dataKey="Jasa" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            ) : activeChart === 'Lingkungan' ? (
              <LineChart data={lingkunganData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={40} />
                <Tooltip {...TOOLTIP} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Line name="AQI" dataKey="aqi" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line name="Sampah (Ton)" dataKey="sampah" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            ) : (
              <PieChart>
                <Pie data={mataPencaharianData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}>
                  {mataPencaharianData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TOOLTIP} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Editable stats table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">📋 Tabel Statistik Utama</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Indikator', 'Nilai', 'Satuan', 'Tahun', 'Sumber'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-black uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { ind: 'Jumlah Penduduk', val: '12.547', sat: 'Jiwa', thn: '2024', src: 'Dukcapil' },
                { ind: 'IPM Desa', val: '72.4', sat: 'Poin', thn: '2024', src: 'BPS' },
                { ind: 'Angka Kemiskinan', val: '8.3', sat: '%', thn: '2024', src: 'BPS' },
                { ind: 'Produksi Sampah', val: '18', sat: 'Ton/bulan', thn: '2024', src: 'Bank Sampah' },
                { ind: 'Kapasitas PLTS', val: '45', sat: 'kWp', thn: '2024', src: 'Energi Desa' },
                { ind: 'UMKM Aktif', val: '248', sat: 'Unit', thn: '2024', src: 'Dinas Koperasi' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-700">{row.ind}</td>
                  <td className="px-4 py-3 font-extrabold text-slate-900">{row.val}</td>
                  <td className="px-4 py-3 text-gray-500 font-semibold">{row.sat}</td>
                  <td className="px-4 py-3 text-gray-500 font-semibold">{row.thn}</td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{row.src}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}>
        <Save size={16} />Simpan Data Statistik
      </button>
    </div>
  )
}
