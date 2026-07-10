import { useState } from 'react'
import { Newspaper, Upload, Plus, Trash2, Eye, Globe, EyeOff, CheckCircle, Save } from 'lucide-react'

const KATEGORI = ['Pengumuman', 'Berita', 'Program', 'Agenda', 'Laporan', 'Galeri']

const initPublications = [
  { id: 1, judul: 'Musyawarah RKPDesa 2025', deskripsi: 'Pelaksanaan musyawarah rencana kerja pemerintah desa tahun 2025', tanggal: '2024-06-15', kategori: 'Agenda', status: 'published', file: null, img: null },
  { id: 2, judul: 'Laporan APBDes Semester I 2024', deskripsi: 'Laporan realisasi anggaran pendapatan dan belanja desa semester pertama', tanggal: '2024-06-01', kategori: 'Laporan', status: 'published', file: null, img: null },
  { id: 3, judul: 'Program Subsidi Panel Surya Tahap II', deskripsi: 'Pembukaan pendaftaran subsidi panel surya bagi rumah tangga kurang mampu', tanggal: '2024-05-29', kategori: 'Program', status: 'draft', file: null, img: null },
]

export default function PublikasiDesaPanel() {
  const [publications, setPublications] = useState(initPublications)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({ judul: '', deskripsi: '', tanggal: '', kategori: '', file: null, img: null })
  const [showForm, setShowForm] = useState(false)

  const setF = (k) => (v) => setForm(f => ({ ...f, [k]: v }))

  const handleAdd = () => {
    if (!form.judul.trim()) return
    setPublications(p => [...p, { ...form, id: Date.now(), status: 'draft' }])
    setForm({ judul: '', deskripsi: '', tanggal: '', kategori: '', file: null, img: null })
    setShowForm(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const toggleStatus = (id) => {
    setPublications(p => p.map(x => x.id === id ? { ...x, status: x.status === 'published' ? 'draft' : 'published' } : x))
  }

  const removePublication = (id) => setPublications(p => p.filter(x => x.id !== id))

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Publikasi Desa</h2>
          <p className="text-sm text-gray-500 font-semibold">Kelola berita, pengumuman, dan laporan desa</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
          <button onClick={() => setShowForm(v => !v)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
            style={{ background: 'linear-gradient(135deg, #ea580c, #c2410c)' }}>
            <Plus size={16} />Publikasi Baru
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Publikasi', value: publications.length, color: 'bg-orange-500', bg: 'bg-orange-50' },
          { label: 'Dipublikasikan', value: publications.filter(p => p.status === 'published').length, color: 'bg-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Draft', value: publications.filter(p => p.status === 'draft').length, color: 'bg-gray-400', bg: 'bg-gray-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-2xl border border-gray-100 p-4 text-center`}>
            <p className="text-2xl font-extrabold text-slate-900 font-poppins">{value}</p>
            <p className="text-xs font-bold text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Add form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
          <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
            <Newspaper size={16} className="text-orange-500" /> Form Publikasi Baru
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Judul Publikasi *</label>
              <input value={form.judul} onChange={e => setF('judul')(e.target.value)} placeholder="Judul berita atau pengumuman..."
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-gray-50 focus:bg-white" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tanggal</label>
              <input type="date" value={form.tanggal} onChange={e => setF('tanggal')(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-gray-50 focus:bg-white" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Kategori</label>
              <select value={form.kategori} onChange={e => setF('kategori')(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-gray-50 focus:bg-white">
                <option value="">Pilih kategori...</option>
                {KATEGORI.map(k => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Deskripsi</label>
              <textarea value={form.deskripsi} onChange={e => setF('deskripsi')(e.target.value)} rows={3} placeholder="Deskripsi singkat..."
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none bg-gray-50 focus:bg-white" />
            </div>
          </div>
          {/* Upload area */}
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <label className="flex items-center gap-3 border-2 border-dashed border-gray-200 rounded-xl p-4 cursor-pointer hover:border-orange-300 hover:bg-orange-50/30 transition-all">
              <Upload size={20} className="text-gray-300 shrink-0" />
              <div>
                <p className="text-xs font-bold text-gray-500">Upload PDF / Dokumen</p>
                <p className="text-[10px] text-gray-400">PDF, Word, Excel</p>
              </div>
              <input type="file" className="hidden" accept=".pdf,.docx,.xlsx" />
            </label>
            <label className="flex items-center gap-3 border-2 border-dashed border-gray-200 rounded-xl p-4 cursor-pointer hover:border-orange-300 hover:bg-orange-50/30 transition-all">
              <Upload size={20} className="text-gray-300 shrink-0" />
              <div>
                <p className="text-xs font-bold text-gray-500">Upload Gambar / Foto</p>
                <p className="text-[10px] text-gray-400">PNG, JPG, WebP</p>
              </div>
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              style={{ background: 'linear-gradient(135deg, #ea580c, #c2410c)' }}>
              <Globe size={14} />Publish
            </button>
            <button onClick={handleAdd}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
              <Save size={14} />Simpan Draft
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors">Batal</button>
          </div>
        </div>
      )}

      {/* Publications list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4">📋 Daftar Publikasi</h3>
        <div className="space-y-3">
          {publications.map(pub => (
            <div key={pub.id} className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${pub.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                    {pub.status === 'published' ? '🟢 Published' : '⚪ Draft'}
                  </span>
                  {pub.kategori && (
                    <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">{pub.kategori}</span>
                  )}
                  <span className="text-[10px] text-gray-400 font-semibold ml-auto">{pub.tanggal}</span>
                </div>
                <p className="text-sm font-extrabold text-slate-800 font-poppins truncate">{pub.judul}</p>
                <p className="text-xs text-gray-400 font-semibold mt-0.5 line-clamp-1">{pub.deskripsi}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => toggleStatus(pub.id)}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${pub.status === 'published' ? 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}`}>
                  {pub.status === 'published' ? <><EyeOff size={12} />Unpublish</> : <><Eye size={12} />Publish</>}
                </button>
                <button onClick={() => removePublication(pub.id)} className="text-red-400 hover:text-red-600 transition-colors p-1.5">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
