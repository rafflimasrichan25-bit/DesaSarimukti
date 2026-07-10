import { useState } from 'react'
import { Map, Plus, Trash2, Save, Upload, CheckCircle } from 'lucide-react'

const initialBatas = {
  utara: 'Desa Rajamandala Kulon',
  selatan: 'Desa Ciptaharja',
  timur: 'Desa Cirawamekar',
  barat: 'Desa Mandalasari',
}

const initialWilayah = {
  luasTotal: '1250',
  permukiman: '437.5',
  pertanian: '375',
  rth: '187.5',
  industri: '150',
  lainnya: '100',
}

export default function DataWilayahPanel() {
  const [batas, setBatas] = useState(initialBatas)
  const [wilayah, setWilayah] = useState(initialWilayah)
  const [saved, setSaved] = useState(false)
  const [dusuns, setDusuns] = useState([
    { id: 1, dusun: 'Dusun I', rw: 2, rt: 8, luasHa: 410, kepala: 'Bpk. Ahmad Suherman' },
    { id: 2, dusun: 'Dusun II', rw: 3, rt: 9, luasHa: 498, kepala: 'Bpk. Dedi Kusnadi' },
    { id: 3, dusun: 'Dusun III', rw: 3, rt: 7, luasHa: 342, kepala: 'Bpk. Ujang Rohimat' },
  ])
  const [mapPreview, setMapPreview] = useState(null)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleMapUpload = (e) => {
    const file = e.target.files[0]
    if (file) setMapPreview(URL.createObjectURL(file))
  }

  const setWField = (k) => (v) => setWilayah(f => ({ ...f, [k]: v }))
  const setBField = (k) => (v) => setBatas(f => ({ ...f, [k]: v }))

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Data Wilayah</h2>
          <p className="text-sm text-gray-500 font-semibold">Administrasi & geografis Desa Sarimukti</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold">
            <CheckCircle size={15} />Tersimpan!
          </div>
        )}
      </div>

      {/* Luas wilayah */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Map size={16} className="text-teal-500" /> Luas Wilayah (Ha)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            ['Total', 'luasTotal', 'bg-teal-500'],
            ['Permukiman', 'permukiman', 'bg-blue-500'],
            ['Pertanian', 'pertanian', 'bg-green-500'],
            ['RTH', 'rth', 'bg-emerald-500'],
            ['Industri', 'industri', 'bg-amber-500'],
            ['Lainnya', 'lainnya', 'bg-gray-400'],
          ].map(([label, key, color]) => (
            <div key={key} className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-center">
              <div className={`w-3 h-3 rounded-full ${color} mx-auto mb-2`} />
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</p>
              <input
                type="number"
                value={wilayah[key]}
                onChange={e => setWField(key)(e.target.value)}
                className="w-full text-center text-base font-extrabold text-slate-900 bg-transparent outline-none focus:bg-white rounded-lg py-0.5 font-poppins"
              />
              <p className="text-[10px] text-gray-400 font-semibold">Ha</p>
            </div>
          ))}
        </div>
        {/* Visual bar */}
        <div className="mt-4 h-4 rounded-full overflow-hidden flex">
          {[
            { pct: 35, color: '#3B82F6' },
            { pct: 30, color: '#22C55E' },
            { pct: 15, color: '#10B981' },
            { pct: 12, color: '#F59E0B' },
            { pct: 8, color: '#94A3B8' },
          ].map((s, i) => (
            <div key={i} style={{ width: `${s.pct}%`, background: s.color }} />
          ))}
        </div>
      </div>

      {/* Batas administrasi */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">🗺️ Batas Administrasi</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ['⬆️ Utara', 'utara'],
            ['⬇️ Selatan', 'selatan'],
            ['➡️ Timur', 'timur'],
            ['⬅️ Barat', 'barat'],
          ].map(([label, key]) => (
            <div key={key}>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
              <input
                value={batas[key]}
                onChange={e => setBField(key)(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 bg-gray-50 focus:bg-white"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dusun table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm">🏘️ Data Dusun / RW / RT</h3>
          <button onClick={() => setDusuns(d => [...d, { id: Date.now(), dusun: '', rw: 0, rt: 0, luasHa: 0, kepala: '' }])}
            className="flex items-center gap-1.5 text-xs font-bold text-teal-600 border border-teal-200 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors">
            <Plus size={12} />Tambah Dusun
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Dusun', 'RW', 'RT', 'Luas (Ha)', 'Kepala Dusun', ''].map(h => (
                  <th key={h} className="text-left px-3 py-2.5 text-[10px] font-black uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dusuns.map((row, i) => (
                <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  {[
                    { f: 'dusun', type: 'text' },
                    { f: 'rw', type: 'number' },
                    { f: 'rt', type: 'number' },
                    { f: 'luasHa', type: 'number' },
                    { f: 'kepala', type: 'text' },
                  ].map(({ f, type }) => (
                    <td key={f} className="px-3 py-2.5">
                      <input type={type} value={row[f]}
                        onChange={e => setDusuns(d => d.map((x, j) => j === i ? { ...x, [f]: e.target.value } : x))}
                        className="w-full bg-transparent font-semibold text-slate-700 outline-none focus:bg-gray-100 rounded px-1 py-0.5" />
                    </td>
                  ))}
                  <td className="px-3 py-2.5">
                    <button onClick={() => setDusuns(d => d.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Map upload */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">🗺️ Upload Peta Wilayah</h3>
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-8 cursor-pointer hover:border-teal-400 hover:bg-teal-50/30 transition-all">
          {mapPreview ? (
            <img src={mapPreview} alt="Map preview" className="max-h-48 object-contain rounded-xl" />
          ) : (
            <>
              <Upload size={32} className="text-gray-300 mb-3" />
              <p className="text-sm font-bold text-gray-500 mb-1">Klik untuk unggah peta</p>
              <p className="text-xs text-gray-400 font-semibold">PNG, JPG, GeoJSON, SHP (maks. 20MB)</p>
            </>
          )}
          <input type="file" className="hidden" accept=".png,.jpg,.jpeg,.geojson,.zip" onChange={handleMapUpload} />
        </label>
      </div>

      <button onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        style={{ background: 'linear-gradient(135deg, #0f766e, #0d9488)' }}>
        <Save size={16} />Simpan Data Wilayah
      </button>
    </div>
  )
}
