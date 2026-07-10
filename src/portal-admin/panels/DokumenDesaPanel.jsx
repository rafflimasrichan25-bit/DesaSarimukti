import { useState } from 'react'
import { FileText, Upload, Trash2, Download, Search, Eye, FolderOpen } from 'lucide-react'

const CATEGORIES = ['Semua', 'Peraturan Desa', 'Laporan Keuangan', 'RKPDesa', 'RPJMDesa', 'Surat Keputusan', 'Monografi', 'Profil Desa', 'Lainnya']

const FILE_ICONS = {
  pdf: { icon: '📄', color: 'text-red-500 bg-red-50' },
  xlsx: { icon: '📊', color: 'text-green-600 bg-green-50' },
  xls: { icon: '📊', color: 'text-green-600 bg-green-50' },
  docx: { icon: '📝', color: 'text-blue-600 bg-blue-50' },
  doc: { icon: '📝', color: 'text-blue-600 bg-blue-50' },
  png: { icon: '🖼️', color: 'text-purple-600 bg-purple-50' },
  jpg: { icon: '🖼️', color: 'text-purple-600 bg-purple-50' },
  jpeg: { icon: '🖼️', color: 'text-purple-600 bg-purple-50' },
}

const initDocs = [
  { id: 1, nama: 'Perdes No. 1 Tahun 2024 — APBDes', kategori: 'Peraturan Desa', ukuran: '1.2 MB', tanggal: '2024-01-15', tipe: 'pdf' },
  { id: 2, nama: 'Laporan Realisasi APBDes Semester I 2024', kategori: 'Laporan Keuangan', ukuran: '856 KB', tanggal: '2024-06-01', tipe: 'xlsx' },
  { id: 3, nama: 'RKPDesa Desa Sarimukti 2025', kategori: 'RKPDesa', ukuran: '3.4 MB', tanggal: '2024-05-20', tipe: 'docx' },
  { id: 4, nama: 'RPJMDesa 2021–2027', kategori: 'RPJMDesa', ukuran: '5.1 MB', tanggal: '2021-01-10', tipe: 'pdf' },
  { id: 5, nama: 'Profil Desa Sarimukti 2024', kategori: 'Profil Desa', ukuran: '12.3 MB', tanggal: '2024-03-01', tipe: 'pdf' },
  { id: 6, nama: 'Monografi Desa Q1 2024', kategori: 'Monografi', ukuran: '2.1 MB', tanggal: '2024-04-01', tipe: 'xlsx' },
]

export default function DokumenDesaPanel() {
  const [docs, setDocs] = useState(initDocs)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [uploading, setUploading] = useState(false)

  const handleUpload = (e) => {
    const files = Array.from(e.target.files)
    setUploading(true)
    setTimeout(() => {
      const newDocs = files.map(f => {
        const ext = f.name.split('.').pop().toLowerCase()
        return {
          id: Date.now() + Math.random(),
          nama: f.name.replace(`.${ext}`, ''),
          kategori: 'Lainnya',
          ukuran: `${(f.size / 1024).toFixed(0)} KB`,
          tanggal: new Date().toISOString().split('T')[0],
          tipe: ext,
        }
      })
      setDocs(d => [...newDocs, ...d])
      setUploading(false)
    }, 1000)
  }

  const filteredDocs = docs.filter(d =>
    (activeCategory === 'Semua' || d.kategori === activeCategory) &&
    (d.nama.toLowerCase().includes(search.toLowerCase()) || d.kategori.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Dokumen Desa</h2>
          <p className="text-sm text-gray-500 font-semibold">Kelola arsip dan dokumen resmi desa</p>
        </div>
        <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-bold text-sm shadow-md cursor-pointer transition-all ${uploading ? 'opacity-60' : 'hover:shadow-lg hover:scale-[1.02]'}`}
          style={{ background: 'linear-gradient(135deg, #dc2626, #b91c1c)' }}>
          <Upload size={16} />
          {uploading ? 'Mengunggah...' : 'Upload Dokumen'}
          <input type="file" multiple className="hidden"
            accept=".pdf,.docx,.doc,.xlsx,.xls,.png,.jpg,.jpeg"
            onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Dokumen', value: docs.length, icon: '📁' },
          { label: 'PDF', value: docs.filter(d => d.tipe === 'pdf').length, icon: '📄' },
          { label: 'Excel / CSV', value: docs.filter(d => ['xlsx', 'xls'].includes(d.tipe)).length, icon: '📊' },
          { label: 'Word / Gambar', value: docs.filter(d => ['docx', 'doc', 'png', 'jpg', 'jpeg'].includes(d.tipe)).length, icon: '📝' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <span className="text-2xl">{icon}</span>
            <p className="text-xl font-extrabold text-slate-900 font-poppins mt-1">{value}</p>
            <p className="text-[11px] font-semibold text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Search + filter */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 flex-1 focus-within:border-rose-400 transition-colors">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari dokumen..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full font-semibold" />
          </div>
        </div>
        {/* Category chips */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${activeCategory === cat ? 'bg-rose-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
          <FolderOpen size={16} className="text-rose-500" />
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm">{filteredDocs.length} Dokumen</h3>
        </div>
        {filteredDocs.length === 0 ? (
          <div className="py-12 text-center">
            <FileText size={32} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-semibold text-sm">Tidak ada dokumen ditemukan</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredDocs.map(doc => {
              const fileIcon = FILE_ICONS[doc.tipe] || { icon: '📎', color: 'text-gray-500 bg-gray-50' }
              return (
                <div key={doc.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${fileIcon.color}`}>
                    {fileIcon.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-extrabold text-slate-800 font-poppins truncate">{doc.nama}</p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <span className="text-[10px] font-bold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded-md">{doc.kategori}</span>
                      <span className="text-[10px] text-gray-400 font-semibold">{doc.ukuran}</span>
                      <span className="text-[10px] text-gray-400 font-semibold">{doc.tanggal}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                      <Eye size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors">
                      <Download size={15} />
                    </button>
                    <button onClick={() => setDocs(d => d.filter(x => x.id !== doc.id))}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
