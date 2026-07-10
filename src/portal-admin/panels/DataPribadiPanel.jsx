import { useState } from 'react'
import { User, Mail, Phone, Save, Camera, Edit3, CheckCircle } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'

function Field({ label, type = 'text', value, onChange, placeholder, icon: Icon }) {
  return (
    <div>
      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>
      <div className="relative">
        {Icon && <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all bg-gray-50 focus:bg-white"
        />
      </div>
    </div>
  )
}

export default function DataPribadiPanel() {
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    nip: user?.nip || '',
    jabatan: user?.role || '',
    email: user?.email || '',
    phone: user?.phone || '',
    alamat: 'Kp. Sarimukti RT 03/08, Desa Sarimukti, Cipatat',
    pendidikan: 'S1 Administrasi Publik',
    bio: 'Perangkat Desa Sarimukti yang berdedikasi dalam pelayanan masyarakat dan pembangunan desa berkelanjutan.',
  })

  const setField = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const initials = form.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-poppins">Data Pribadi</h2>
          <p className="text-sm text-gray-500 font-semibold mt-0.5">Kelola informasi profil perangkat desa</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold">
            <CheckCircle size={15} />
            Data tersimpan!
          </div>
        )}
      </div>

      {/* Profile photo section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-4 flex items-center gap-2">
          <Camera size={16} className="text-emerald-600" /> Foto Profil
        </h3>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white text-3xl font-extrabold font-poppins shadow-lg">
              {initials}
            </div>
            <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-emerald-700 transition-colors shadow-md">
              <Edit3 size={13} className="text-white" />
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-800 font-poppins">{form.name || 'Nama Perangkat'}</p>
            <p className="text-xs text-emerald-600 font-bold mt-0.5">{form.jabatan}</p>
            <p className="text-[11px] text-gray-400 font-semibold mt-1">NIP: {form.nip}</p>
            <label className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 cursor-pointer transition-colors">
              <Camera size={12} />Unggah Foto
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-extrabold text-slate-800 font-poppins text-sm mb-5 flex items-center gap-2">
          <User size={16} className="text-emerald-600" /> Informasi Identitas
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nama Lengkap" value={form.name} onChange={setField('name')} placeholder="Nama lengkap" icon={User} />
          <Field label="NIP" value={form.nip} onChange={setField('nip')} placeholder="19XXXXXXXXXXXX" icon={User} />
          <Field label="Jabatan" value={form.jabatan} onChange={setField('jabatan')} placeholder="Jabatan" icon={User} />
          <Field label="Pendidikan Terakhir" value={form.pendidikan} onChange={setField('pendidikan')} placeholder="Pendidikan" icon={User} />
          <Field label="Email" type="email" value={form.email} onChange={setField('email')} placeholder="email@sarimukti.desa.id" icon={Mail} />
          <Field label="No. Telepon" value={form.phone} onChange={setField('phone')} placeholder="08XX-XXXX-XXXX" icon={Phone} />
        </div>
        <div className="mt-4">
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Alamat Rumah</label>
          <input
            value={form.alamat}
            onChange={e => setField('alamat')(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all bg-gray-50 focus:bg-white"
          />
        </div>
        <div className="mt-4">
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Bio / Deskripsi</label>
          <textarea
            value={form.bio}
            onChange={e => setField('bio')(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all resize-none bg-gray-50 focus:bg-white"
          />
        </div>
      </div>

      <button onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-100"
        style={{ background: 'linear-gradient(135deg, #166534, #15803d)' }}>
        <Save size={16} />Simpan Data Pribadi
      </button>
    </div>
  )
}
