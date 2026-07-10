import { useState } from 'react'
import { Trash2, TrendingUp, Upload, Save, Plus, CheckCircle } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const monthlyData = [
  { month: 'Jan', volume: 12, pendapatan: 3600000, nasabah: 145 },
  { month: 'Feb', volume: 14, pendapatan: 4200000, nasabah: 152 },
  { month: 'Mar', volume: 13, pendapatan: 3900000, nasabah: 148 },
  { month: 'Apr', volume: 16, pendapatan: 4800000, nasabah: 158 },
  { month: 'Mei', volume: 15, pendapatan: 4500000, nasabah: 163 },
  { month: 'Jun', volume: 18, pendapatan: 5400000, nasabah: 170 },
]

const TOOLTIP = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

export default function BankSampahPanel() {
  const [form, setForm] = useState({
    bulan: 'Juni 2024',
    volumeTon: '18',
    totalNasabah: '170',
    pendapatan: '5400000',
    jenisSampah: 'Plastik, Kertas, Logam, Organik',
    catatan: '',
  })
  const [saved, setSaved] = useState(false)
  const [nasabahRows, setNasabahRows] = useState([
    { id: 1, nama: 'Ibu Siti Rahmah', rt: 'RT 02', kk: 4, setoran: 12.5 },
    { id: 2, nama: 'Bpk. Andi Permana', rt: 'RT 05', kk: 3, setoran: 8.2 },
    { id: 3, nama: 'Ibu Dewi Kartika', rt: 'RT 07', kk: 5, setoran: 15.0 },
  ])

  const setF = (k) => (v) => setForm(f => ({ ...f, [k]: v }))
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  const fmtRupiah = (val) => {
    const n = Number(val)
    return isNaN(n) ? val : `Rp ${n.toLocaleString('id-ID')}`
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Bank Sampah</h2>
          <p className="text-sm text-gray-500 font-semibold">Monitoring & pengelolaan data bank sampah desa</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 cursor-pointer transition-colors">
            <Upload size={14} />Upload Data
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" />
          </label>
          {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Volume Sampah', value: `${form.volumeTon} Ton`, color: 'bg-emerald-500', bg: 'bg-emerald-50', icon: '♻️' },
          { label: 'Total Nasabah', value: `${form.totalNasabah} Orang`, color: 'bg-blue-500', bg: 'bg-blue-50', icon: '👥' },
          { label: 'Pendapatan', value: fmtRupiah(form.pendapatan), color: 'bg-amber-500', bg: 'bg-amber-50', icon: '💰' },
          { label: 'Jenis Sampah', value: '4 Jenis', color: 'bg-purple-500', bg: 'bg-purple-50', icon: '🗂️' },
        ].map(({ label, value, color, bg, icon }) => (
          <div key={label} className={`${bg} rounded-2xl border border-gray-100 p-4`}>
            <span className="text-2xl">{icon}</span>
            <p className="text-base font-extrabold text-slate-900 font-poppins mt-2 leading-tight">{value}</p>
            <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Input form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Trash2 size={16} className="text-emerald-600" /> Input Data Bulanan
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ['Periode / Bulan', 'bulan', 'text'],
            ['Volume Sampah (Ton)', 'volumeTon', 'number'],
            ['Total Nasabah', 'totalNasabah', 'number'],
            ['Pendapatan (Rp)', 'pendapatan', 'number'],
            ['Jenis Sampah', 'jenisSampah', 'text'],
          ].map(([label, key, type]) => (
            <div key={key}>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
              <input type={type} value={form[key]} onChange={e => setF(key)(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-gray-50 focus:bg-white" />
            </div>
          ))}
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Catatan</label>
            <input value={form.catatan} onChange={e => setF('catatan')(e.target.value)} placeholder="Catatan tambahan..."
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-gray-50 focus:bg-white" />
          </div>
        </div>
        <button onClick={handleSave} className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md"
          style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}>
          <Save size={14} />Simpan Data
        </button>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm mb-4">📊 Volume Sampah Bulanan (Ton)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
              <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={30} unit="T" />
              <Tooltip {...TOOLTIP} />
              <Bar name="Volume (Ton)" dataKey="volume" fill="#22C55E" radius={[5, 5, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-900 font-poppins text-sm mb-4">💰 Pendapatan Bulanan</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
              <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={60} tickFormatter={v => `${(v/1000000).toFixed(1)}M`} />
              <Tooltip {...TOOLTIP} formatter={(v) => [`Rp ${v.toLocaleString('id-ID')}`, 'Pendapatan']} />
              <Line name="Pendapatan" dataKey="pendapatan" stroke="#F59E0B" strokeWidth={3} dot={{ r: 5, fill: '#F59E0B' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Nasabah table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm">👥 Data Nasabah</h3>
          <button onClick={() => setNasabahRows(r => [...r, { id: Date.now(), nama: '', rt: '', kk: 0, setoran: 0 }])}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors">
            <Plus size={12} />Tambah Nasabah
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Nama Nasabah', 'RT', 'Anggota KK', 'Setoran (Kg)', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-black uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nasabahRows.map((row, i) => (
                <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  {[
                    { f: 'nama', type: 'text', cls: 'w-full' },
                    { f: 'rt', type: 'text', cls: 'w-20' },
                    { f: 'kk', type: 'number', cls: 'w-16' },
                    { f: 'setoran', type: 'number', cls: 'w-20' },
                  ].map(({ f, type, cls }) => (
                    <td key={f} className="px-4 py-3">
                      <input type={type} value={row[f]}
                        onChange={e => setNasabahRows(r => r.map((x, j) => j === i ? { ...x, [f]: e.target.value } : x))}
                        className={`${cls} bg-transparent font-semibold text-slate-700 outline-none focus:bg-gray-100 rounded px-1 py-0.5`} />
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <button onClick={() => setNasabahRows(r => r.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600">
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
