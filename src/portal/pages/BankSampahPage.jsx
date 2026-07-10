import { ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Trash2, Users, TrendingUp, Wallet } from 'lucide-react'

const volumeData = [
  { month: 'Jan', kg: 1850 }, { month: 'Feb', kg: 2100 }, { month: 'Mar', kg: 1970 },
  { month: 'Apr', kg: 2350 }, { month: 'Mei', kg: 2580 }, { month: 'Jun', kg: 2740 },
]
const jenisData = [
  { name: 'Plastik', value: 35, color: '#3B82F6' },
  { name: 'Kertas', value: 28, color: '#F59E0B' },
  { name: 'Organik', value: 22, color: '#22C55E' },
  { name: 'Logam', value: 10, color: '#94A3B8' },
  { name: 'Kaca', value: 5, color: '#8B5CF6' },
]
const partisipasiData = [
  { dusun: 'Dusun I', warga: 142 }, { dusun: 'Dusun II', warga: 118 }, { dusun: 'Dusun III', warga: 96 },
]
const tableData = [
  { jenis: 'Plastik HDPE', berat: '820 kg', harga: 'Rp 2.500/kg', nilai: 'Rp 2.050.000', status: 'Terjual' },
  { jenis: 'Kertas Kardus', berat: '650 kg', harga: 'Rp 1.200/kg', nilai: 'Rp 780.000', status: 'Terjual' },
  { jenis: 'Kaleng Alumunium', berat: '240 kg', harga: 'Rp 9.000/kg', nilai: 'Rp 2.160.000', status: 'Terjual' },
  { jenis: 'Botol PET', berat: '180 kg', harga: 'Rp 1.800/kg', nilai: 'Rp 324.000', status: 'Stok' },
  { jenis: 'Kompos Organik', berat: '500 kg', harga: 'Rp 800/kg', nilai: 'Rp 400.000', status: 'Proses' },
]
const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

export default function BankSampahPage() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">♻️ Bank Sampah Digital</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">Sistem Manajemen Sirkular Bank Sampah Desa Sarimukti</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users,     label: 'Total Nasabah',     value: '356',    unit: 'Orang', color: 'text-blue-600',    bg: 'bg-blue-50',    border: 'border-blue-100' },
          { icon: Trash2,    label: 'Sampah Terkumpul',  value: '2.740',  unit: 'kg',    color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { icon: TrendingUp,label: 'Sampah Terolah',    value: '92',     unit: '%',     color: 'text-amber-600',   bg: 'bg-amber-50',   border: 'border-amber-100' },
          { icon: Wallet,    label: 'Pendapatan Bulan Ini', value: '5,71', unit: 'Jt',   color: 'text-purple-600',  bg: 'bg-purple-50',  border: 'border-purple-100' },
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

      {/* Charts grid */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">📦 Volume Bulanan (kg)</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94A3B8" tickLine={false} width={45} unit="kg" />
                <Tooltip {...TT} /><Bar name="Volume (kg)" dataKey="kg" fill="#166534" radius={[6,6,0,0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🗑️ Komposisi Jenis Sampah</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={jenisData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`} labelLine={true}>
                  {jenisData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TT} /><Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">👥 Partisipasi Warga per Dusun</h2>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={partisipasiData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" fontSize={11} stroke="#94A3B8" tickLine={false} />
                <YAxis dataKey="dusun" type="category" fontSize={11} stroke="#94A3B8" tickLine={false} width={70} />
                <Tooltip {...TT} /><Bar name="Nasabah Aktif" dataKey="warga" fill="#22C55E" radius={[0,6,6,0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-3">📊 Nilai Ekonomi Sampah</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-xs">
              <thead className="bg-gray-50">
                <tr>{['Jenis','Berat','Harga','Nilai','Status'].map(h=><th key={h} className="px-3 py-2.5 text-left font-black uppercase tracking-wider text-gray-500">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {tableData.map((r,i) => (
                  <tr key={i} className="hover:bg-emerald-50/40 transition-colors">
                    <td className="px-3 py-2.5 font-semibold text-slate-700">{r.jenis}</td>
                    <td className="px-3 py-2.5 text-slate-500 font-semibold">{r.berat}</td>
                    <td className="px-3 py-2.5 text-slate-500 font-semibold">{r.harga}</td>
                    <td className="px-3 py-2.5 font-bold text-[#166534]">{r.nilai}</td>
                    <td className="px-3 py-2.5">
                      <span className={`px-2 py-0.5 rounded-full font-black text-[9px] ${r.status==='Terjual'?'bg-emerald-100 text-emerald-700':r.status==='Stok'?'bg-blue-100 text-blue-700':'bg-amber-100 text-amber-700'}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
