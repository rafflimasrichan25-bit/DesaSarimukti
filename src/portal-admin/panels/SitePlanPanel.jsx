import { useState } from 'react'
import { Layers, Upload, Save, CheckCircle, Trash2, Map, FileText } from 'lucide-react'

const ZONA_OPTIONS = ['Permukiman', 'Pertanian', 'RTH / Taman', 'Industri', 'Fasilitas Umum', 'Fasilitas Sosial', 'Jalan', 'Sungai / Waduk']

const initZoning = [
  { id: 1, zona: 'Permukiman', luas: 437.5, ket: 'Perumahan warga 3 dusun', warna: '#3B82F6' },
  { id: 2, zona: 'Pertanian', luas: 375.0, ket: 'Sawah dan kebun', warna: '#22C55E' },
  { id: 3, zona: 'RTH / Taman', luas: 187.5, ket: 'Taman, hutan, dan area hijau', warna: '#10B981' },
  { id: 4, zona: 'Industri', luas: 150.0, ket: 'Eco Industry Zone', warna: '#F59E0B' },
  { id: 5, zona: 'Fasilitas Umum', luas: 62.5, ket: 'Balai desa, sekolah, puskesmas', warna: '#8B5CF6' },
  { id: 6, zona: 'Lainnya', luas: 37.5, ket: 'Infrastruktur & utilitas', warna: '#94A3B8' },
]

export default function SitePlanPanel() {
  const [saved, setSaved] = useState(false)
  const [zoning, setZoning] = useState(initZoning)
  const [mapPreview, setMapPreview] = useState(null)
  const [sitePlanFiles, setSitePlanFiles] = useState([])
  const [geoFiles, setGeoFiles] = useState([])
  const [form, setForm] = useState({
    namaPeta: 'Peta Penggunaan Lahan Desa Sarimukti',
    skala: '1:5000',
    tahun: '2024',
    koordinatX: '107.3245',
    koordinatY: '-6.8174',
    proyeksi: 'WGS 84 / UTM Zone 48S',
    datumGeodesik: 'WGS 84',
    sumber: 'BPN & Dinas PUPR Kab. Bandung Barat',
  })

  const setF = (k) => (v) => setForm(f => ({ ...f, [k]: v }))
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  const handleMapUpload = (e) => {
    const file = e.target.files[0]
    if (file) setMapPreview(URL.createObjectURL(file))
  }

  const handleSitePlanUpload = (e) => {
    const file = e.target.files[0]
    if (file) setSitePlanFiles(f => [...f, { name: file.name, size: file.size, url: URL.createObjectURL(file) }])
  }

  const handleGeoUpload = (e) => {
    const file = e.target.files[0]
    if (file) setGeoFiles(f => [...f, { name: file.name, size: file.size }])
  }

  const removeZone = (id) => setZoning(z => z.filter(x => x.id !== id))

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Site Plan</h2>
          <p className="text-sm text-gray-500 font-semibold">Peta tata ruang dan rencana penggunaan lahan desa</p>
        </div>
        {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
      </div>

      {/* Metadata form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Map size={16} className="text-cyan-500" /> Metadata Peta
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ['Nama Peta', 'namaPeta'],
            ['Skala', 'skala'],
            ['Tahun Pembuatan', 'tahun'],
            ['Koordinat X (Bujur)', 'koordinatX'],
            ['Koordinat Y (Lintang)', 'koordinatY'],
            ['Proyeksi', 'proyeksi'],
            ['Datum Geodesik', 'datumGeodesik'],
            ['Sumber Data', 'sumber'],
          ].map(([label, key]) => (
            <div key={key}>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
              <input value={form[key]} onChange={e => setF(key)(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 bg-gray-50 focus:bg-white" />
            </div>
          ))}
        </div>
      </div>

      {/* Zoning table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm flex items-center gap-2">
            <Layers size={16} className="text-cyan-500" /> Informasi Zona
          </h3>
          <button onClick={() => setZoning(z => [...z, { id: Date.now(), zona: '', luas: 0, ket: '', warna: '#94A3B8' }])}
            className="text-xs font-bold text-cyan-600 border border-cyan-200 px-3 py-1.5 rounded-lg hover:bg-cyan-50 transition-colors">
            + Tambah Zona
          </button>
        </div>
        {/* Bar visualization */}
        <div className="flex h-6 rounded-full overflow-hidden mb-4">
          {zoning.map(z => {
            const pct = (z.luas / zoning.reduce((a, b) => a + Number(b.luas), 0) * 100).toFixed(1)
            return <div key={z.id} style={{ width: `${pct}%`, background: z.warna }} title={`${z.zona}: ${pct}%`} />
          })}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Warna', 'Zona', 'Luas (Ha)', 'Keterangan', ''].map(h => (
                  <th key={h} className="text-left px-3 py-2.5 text-[10px] font-black uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {zoning.map((row, i) => (
                <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-2.5">
                    <input type="color" value={row.warna} onChange={e => setZoning(z => z.map((x, j) => j === i ? { ...x, warna: e.target.value } : x))}
                      className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent" />
                  </td>
                  {[
                    { f: 'zona', type: 'text' }, { f: 'luas', type: 'number' }, { f: 'ket', type: 'text' }
                  ].map(({ f, type }) => (
                    <td key={f} className="px-3 py-2.5">
                      <input type={type} value={row[f]}
                        onChange={e => setZoning(z => z.map((x, j) => j === i ? { ...x, [f]: e.target.value } : x))}
                        className="w-full bg-transparent font-semibold text-slate-700 outline-none focus:bg-gray-100 rounded px-1 py-0.5" />
                    </td>
                  ))}
                  <td className="px-3 py-2.5">
                    <button onClick={() => removeZone(row.id)} className="text-red-400 hover:text-red-600">
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload areas */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: '🗺️ Upload Peta (Gambar)', accept: '.png,.jpg,.jpeg', handler: handleMapUpload, desc: 'PNG, JPG — maks. 20MB' },
          { label: '📄 Upload Site Plan (PDF)', accept: '.pdf', handler: handleSitePlanUpload, desc: 'PDF — maks. 50MB' },
          { label: '📐 Upload SHP / GeoJSON', accept: '.geojson,.zip,.shp', handler: handleGeoUpload, desc: 'GeoJSON, SHP ZIP' },
        ].map(({ label, accept, handler, desc }) => (
          <label key={label} className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-5 cursor-pointer hover:border-cyan-400 hover:bg-cyan-50/30 transition-all">
            <Upload size={24} className="text-gray-300 mb-2" />
            <p className="text-xs font-bold text-gray-600 text-center mb-1">{label}</p>
            <p className="text-[10px] text-gray-400 font-semibold text-center">{desc}</p>
            <input type="file" className="hidden" accept={accept} onChange={handler} />
          </label>
        ))}
      </div>

      {/* Uploaded files list */}
      {(mapPreview || sitePlanFiles.length > 0 || geoFiles.length > 0) && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">📁 File Terunggah</h3>
          {mapPreview && (
            <div className="mb-4">
              <p className="text-xs font-bold text-gray-500 mb-2">Peta:</p>
              <img src={mapPreview} alt="Site plan preview" className="max-h-48 object-contain rounded-xl border border-gray-100" />
            </div>
          )}
          {sitePlanFiles.map(f => (
            <div key={f.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-2 border border-gray-100">
              <FileText size={16} className="text-red-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-700 flex-1 truncate">{f.name}</span>
              <span className="text-[10px] text-gray-400">{(f.size / 1024).toFixed(0)} KB</span>
            </div>
          ))}
          {geoFiles.map(f => (
            <div key={f.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-2 border border-gray-100">
              <Map size={16} className="text-cyan-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-700 flex-1 truncate">{f.name}</span>
              <span className="text-[10px] text-gray-400">{(f.size / 1024).toFixed(0)} KB</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        style={{ background: 'linear-gradient(135deg, #0e7490, #0891b2)' }}>
        <Save size={16} />Simpan Data Site Plan
      </button>
    </div>
  )
}
