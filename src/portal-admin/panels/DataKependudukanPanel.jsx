import { useState } from 'react'
import { Users, TrendingUp, TrendingDown, Upload, Save, Plus, Trash2, CheckCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts'

const initialData = {
  jumlahPenduduk: '12547',
  lk: '6241',
  pr: '6306',
  kelahiran: '48',
  kematian: '21',
  migrasiMasuk: '34',
  migrasiKeluar: '18',
  kk: '3142',
  periode: 'Semester I 2024',
}

const trendData = [
  { year: '2020', jiwa: 11200 }, { year: '2021', jiwa: 11540 },
  { year: '2022', jiwa: 11890 }, { year: '2023', jiwa: 12210 },
  { year: '2024', jiwa: 12547 },
]

const demografiData = [
  { kelompok: '0–14', L: 1520, P: 1480 },
  { kelompok: '15–64', L: 4200, P: 4380 },
  { kelompok: '65+', L: 521, P: 446 },
]

function StatCard({ icon: Icon, label, value, unit, color, bg, change, up }) {
  return (
    <div className={`${bg} rounded-2xl border border-gray-100 p-4 flex flex-col gap-2`}>
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center`}>
          <Icon size={16} className="text-white" />
        </div>
        {change && (
          <span className={`text-[10px] font-bold flex items-center gap-1 ${up ? 'text-emerald-600' : 'text-red-500'}`}>
            {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}{change}
          </span>
        )}
      </div>
      <div>
        <p className="text-xl font-extrabold text-slate-900 font-poppins leading-none">{value}<span className="text-xs font-semibold text-gray-400 ml-1">{unit}</span></p>
        <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
      </div>
    </div>
  )
}

export default function DataKependudukanPanel() {
  const [form, setForm] = useState(initialData)
  const [saved, setSaved] = useState(false)
  const [rows, setRows] = useState([
    { id: 1, dusun: 'Dusun I', rw: '01', rt: '01–03', jiwa: 4120, kk: 1024 },
    { id: 2, dusun: 'Dusun II', rw: '02', rt: '04–07', jiwa: 4980, kk: 1241 },
    { id: 3, dusun: 'Dusun III', rw: '03', rt: '08–11', jiwa: 3447, kk: 877 },
  ])

  const setField = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const TOOLTIP = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Data Kependudukan</h2>
          <p className="text-sm text-gray-500 font-semibold">Periode: {form.periode}</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 cursor-pointer transition-colors">
            <Upload size={14} />Upload Excel
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" />
          </label>
          {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Users} label="Total Penduduk" value={Number(form.jumlahPenduduk).toLocaleString('id-ID')} unit="Jiwa" color="bg-blue-500" bg="bg-blue-50" change="+1.9%" up />
        <StatCard icon={TrendingUp} label="Kelahiran" value={form.kelahiran} unit="Jiwa" color="bg-emerald-500" bg="bg-emerald-50" change="Semester I" />
        <StatCard icon={TrendingDown} label="Kematian" value={form.kematian} unit="Jiwa" color="bg-red-500" bg="bg-red-50" />
        <StatCard icon={Users} label="Jumlah KK" value={Number(form.kk).toLocaleString('id-ID')} unit="KK" color="bg-purple-500" bg="bg-purple-50" />
      </div>

      {/* Input form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">✏️ Input / Edit Data</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            ['Jumlah Penduduk', 'jumlahPenduduk'],
            ['Laki-laki', 'lk'],
            ['Perempuan', 'pr'],
            ['Jumlah KK', 'kk'],
            ['Kelahiran', 'kelahiran'],
            ['Kematian', 'kematian'],
            ['Migrasi Masuk', 'migrasiMasuk'],
            ['Migrasi Keluar', 'migrasiKeluar'],
          ].map(([label, key]) => (
            <div key={key}>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
              <input
                type="number"
                value={form[key]}
                onChange={e => setField(key)(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-gray-50 focus:bg-white"
              />
            </div>
          ))}
        </div>
        <button onClick={handleSave} className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
          style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}>
          <Save size={14} />Simpan Data
        </button>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm mb-4">📈 Tren Penduduk 2020–2024</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="year" fontSize={11} stroke="#94A3B8" tickLine={false} />
              <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={55} tickFormatter={v => v.toLocaleString('id-ID')} />
              <Tooltip {...TOOLTIP} />
              <Line name="Penduduk" dataKey="jiwa" stroke="#166534" strokeWidth={3} dot={{ r: 5, fill: '#166534' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm mb-4">👥 Demografi per Kelompok Umur</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={demografiData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="kelompok" fontSize={11} stroke="#94A3B8" tickLine={false} />
              <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={50} tickFormatter={v => v.toLocaleString('id-ID')} />
              <Tooltip {...TOOLTIP} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar name="Laki-laki" dataKey="L" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar name="Perempuan" dataKey="P" fill="#EC4899" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table per dusun */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm">🏘️ Data per Dusun</h3>
          <button onClick={() => setRows(r => [...r, { id: Date.now(), dusun: '', rw: '', rt: '', jiwa: 0, kk: 0 }])}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors">
            <Plus size={12} />Tambah Baris
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Dusun', 'RW', 'RT', 'Jiwa', 'KK', ''].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  {['dusun', 'rw', 'rt'].map(f => (
                    <td key={f} className="px-4 py-2.5">
                      <input value={row[f]} onChange={e => setRows(r => r.map((x, j) => j === i ? { ...x, [f]: e.target.value } : x))}
                        className="w-full bg-transparent font-semibold text-slate-700 outline-none focus:bg-gray-100 rounded px-1 py-0.5" />
                    </td>
                  ))}
                  {['jiwa', 'kk'].map(f => (
                    <td key={f} className="px-4 py-2.5">
                      <input type="number" value={row[f]} onChange={e => setRows(r => r.map((x, j) => j === i ? { ...x, [f]: e.target.value } : x))}
                        className="w-20 bg-transparent font-bold text-slate-800 outline-none focus:bg-gray-100 rounded px-1 py-0.5" />
                    </td>
                  ))}
                  <td className="px-4 py-2.5">
                    <button onClick={() => setRows(r => r.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
