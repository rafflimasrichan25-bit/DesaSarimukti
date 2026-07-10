import { useState } from 'react'
import { Settings, Lock, Eye, EyeOff, Bell, Save, CheckCircle, Shield, Moon, Globe, AlertCircle } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'

export default function PengaturanPanel() {
  const { user, logout } = useAuth()
  const [saved, setSaved] = useState(false)
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConf, setShowConf] = useState(false)
  const [pwForm, setPwForm] = useState({ old: '', new: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)
  const [notifs, setNotifs] = useState({
    email: true,
    browser: true,
    weeklyReport: false,
    dataUpdate: true,
    newPublication: true,
  })
  const [prefs, setPrefs] = useState({
    language: 'id',
    theme: 'light',
    timezone: 'Asia/Jakarta',
    dateFormat: 'DD/MM/YYYY',
  })

  const handleSavePrefs = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  const handleChangePassword = () => {
    setPwError('')
    if (!pwForm.old || !pwForm.new || !pwForm.confirm) {
      setPwError('Semua field wajib diisi')
      return
    }
    if (pwForm.new.length < 6) {
      setPwError('Password baru minimal 6 karakter')
      return
    }
    if (pwForm.new !== pwForm.confirm) {
      setPwError('Konfirmasi password tidak cocok')
      return
    }
    setPwSuccess(true)
    setPwForm({ old: '', new: '', confirm: '' })
    setTimeout(() => setPwSuccess(false), 3000)
  }

  const PwInput = ({ label, val, show, onToggle, onChange }) => (
    <div>
      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
      <div className="relative">
        <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type={show ? 'text' : 'password'} value={val} onChange={e => onChange(e.target.value)}
          className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 bg-gray-50 focus:bg-white" />
        <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
          {show ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
    </div>
  )

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Pengaturan</h2>
          <p className="text-sm text-gray-500 font-semibold">Kelola akun dan preferensi portal</p>
        </div>
        {saved && <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold"><CheckCircle size={15} />Tersimpan!</div>}
      </div>

      {/* Account info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Shield size={16} className="text-gray-500" /> Informasi Akun
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ['Username', user?.username || 'ciandra'],
            ['Nama Lengkap', user?.name || '-'],
            ['Jabatan', user?.role || '-'],
            ['Email', user?.email || '-'],
          ].map(([label, value]) => (
            <div key={label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
              <p className="text-sm font-bold text-slate-800">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Change password */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Lock size={16} className="text-gray-500" /> Ganti Password
        </h3>
        <div className="space-y-3">
          <PwInput label="Password Lama" val={pwForm.old} show={showOld} onToggle={() => setShowOld(v => !v)}
            onChange={v => setPwForm(f => ({ ...f, old: v }))} />
          <PwInput label="Password Baru" val={pwForm.new} show={showNew} onToggle={() => setShowNew(v => !v)}
            onChange={v => setPwForm(f => ({ ...f, new: v }))} />
          <PwInput label="Konfirmasi Password Baru" val={pwForm.confirm} show={showConf} onToggle={() => setShowConf(v => !v)}
            onChange={v => setPwForm(f => ({ ...f, confirm: v }))} />
        </div>
        {pwError && (
          <div className="mt-3 flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5">
            <AlertCircle size={14} /><span className="text-xs font-semibold">{pwError}</span>
          </div>
        )}
        {pwSuccess && (
          <div className="mt-3 flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2.5">
            <CheckCircle size={14} /><span className="text-xs font-semibold">Password berhasil diperbarui!</span>
          </div>
        )}
        <button onClick={handleChangePassword}
          className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md"
          style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}>
          <Lock size={14} />Ganti Password
        </button>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Bell size={16} className="text-gray-500" /> Notifikasi
        </h3>
        <div className="space-y-3">
          {[
            { key: 'email', label: 'Notifikasi Email', desc: 'Terima notifikasi melalui email' },
            { key: 'browser', label: 'Notifikasi Browser', desc: 'Push notification di browser' },
            { key: 'weeklyReport', label: 'Laporan Mingguan', desc: 'Ringkasan data setiap Senin' },
            { key: 'dataUpdate', label: 'Update Data', desc: 'Notifikasi saat data diperbarui' },
            { key: 'newPublication', label: 'Publikasi Baru', desc: 'Notifikasi publikasi desa terbaru' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-bold text-slate-700">{label}</p>
                <p className="text-[11px] text-gray-400 font-semibold">{desc}</p>
              </div>
              <button
                onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${notifs[key] ? 'bg-emerald-500' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${notifs[key] ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Globe size={16} className="text-gray-500" /> Preferensi
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Bahasa', key: 'language', options: [{ value: 'id', label: 'Bahasa Indonesia' }, { value: 'en', label: 'English' }] },
            { label: 'Zona Waktu', key: 'timezone', options: [{ value: 'Asia/Jakarta', label: 'WIB (UTC+7)' }, { value: 'Asia/Makassar', label: 'WITA (UTC+8)' }, { value: 'Asia/Jayapura', label: 'WIT (UTC+9)' }] },
            { label: 'Format Tanggal', key: 'dateFormat', options: [{ value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' }, { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }] },
            { label: 'Tema', key: 'theme', options: [{ value: 'light', label: 'Terang' }, { value: 'dark', label: 'Gelap' }] },
          ].map(({ label, key, options }) => (
            <div key={key}>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
              <select value={prefs[key]} onChange={e => setPrefs(p => ({ ...p, [key]: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 bg-gray-50 focus:bg-white">
                {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          ))}
        </div>
        <button onClick={handleSavePrefs}
          className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md"
          style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}>
          <Save size={14} />Simpan Preferensi
        </button>
      </div>

      {/* Danger zone */}
      <div className="bg-red-50 rounded-2xl border border-red-100 p-5">
        <h3 className="font-extrabold text-red-800 font-poppins text-sm mb-2">⚠️ Zona Berbahaya</h3>
        <p className="text-xs text-red-600 font-semibold mb-4">Tindakan di bawah ini tidak dapat dibatalkan. Harap berhati-hati.</p>
        <button
          onClick={() => { if (window.confirm('Apakah Anda yakin ingin keluar dari sesi ini?')) logout() }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm border border-red-300 text-red-600 hover:bg-red-100 transition-colors">
          🚪 Keluar dari Portal
        </button>
      </div>
    </div>
  )
}
