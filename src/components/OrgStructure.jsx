const departments = [
  { color: 'bg-blue-600',    icon: '📋', title: 'KAUR TATA USAHA DAN UMUM',  desc: 'Melaksanakan urusan ketatausahaan, kearsipan, surat menyurat, aset, kerumahtanggaan, dan pelayanan umum.' },
  { color: 'bg-green-600',   icon: '💰', title: 'KAUR KEUANGAN',              desc: 'Melaksanakan urusan pengelolaan keuangan desa, penyusunan APBDes, dan penata-usahaan keuangan.' },
  { color: 'bg-purple-600',  icon: '📊', title: 'KAUR PERENCANAAN',           desc: 'Melaksanakan urusan perencanaan pembangunan desa, penyusunan RPJMDes, dan pendataan desa.' },
  { color: 'bg-orange-600',  icon: '🏛️', title: 'KASI PEMERINTAHAN',          desc: 'Melaksanakan urusan pemerintahan desa, pembinaan wilayah, kepemiluan, dan ketaatan peraturan.' },
  { color: 'bg-green-700',   icon: '🤝', title: 'KASI KESEJAHTERAAN',         desc: 'Melaksanakan urusan kesejahteraan sosial, pendidikan, kesehatan, budaya, dan keagamaan.' },
  { color: 'bg-blue-700',    icon: '🎯', title: 'KASI PELAYANAN',             desc: 'Melaksanakan urusan pelayanan masyarakat, administrasi kependudukan, perizinan, dan informasi desa.' },
]

export default function OrgStructure() {
  return (
    <section id="struktur" className="bg-light-bg py-section px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-3 flex-wrap">
            <div className="w-16 h-1 bg-accent-orange hidden sm:block" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-green text-center">
              STRUKTUR KEPENGURUAN KANTOR DESA
            </h2>
            <div className="w-16 h-1 bg-accent-orange hidden sm:block" />
          </div>
          <p className="text-gray-text text-lg">
            Sesuai dengan Peraturan Menteri Dalam Negeri Nomor 84 Tahun 2015
          </p>
        </div>

        {/* Chart */}
        <div className="space-y-8">

          {/* Level 1 — Kepala Desa */}
          <div className="flex justify-center">
            <div className="bg-primary-green text-white rounded-lg px-8 py-4 text-center shadow-medium w-full max-w-xs">
              <div className="text-3xl mb-1">👤</div>
              <h3 className="font-bold text-lg">KEPALA DESA</h3>
              <p className="text-xs opacity-90">(Pimpinan Pemerintahan Desa)</p>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center">
            <div className="w-1 h-6 bg-gray-400" />
          </div>

          {/* Level 2 — BPD & Sekretaris */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-secondary-green text-white rounded-lg p-5 text-center shadow-medium">
              <div className="text-2xl mb-1">👥</div>
              <h3 className="font-bold">BPD</h3>
              <p className="text-xs opacity-90">(Badan Permusyawaratan Desa)</p>
              <p className="text-xs mt-2 leading-relaxed">Lembaga yang melaksanakan fungsi pembahasan dan pengawasan</p>
            </div>
            <div className="bg-yellow-600 text-white rounded-lg p-5 text-center shadow-medium">
              <div className="text-2xl mb-1">👤</div>
              <h3 className="font-bold">SEKRETARIS DESA</h3>
              <p className="text-xs opacity-90">(Sekdes)</p>
              <p className="text-xs mt-2 leading-relaxed">Koordinator Pelaksana Pemerintahan Desa</p>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center">
            <div className="w-1 h-6 bg-gray-400" />
          </div>

          {/* Level 3 — 6 Departments */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {departments.map(({ color, icon, title, desc }) => (
              <div key={title} className={`${color} text-white rounded-lg p-4 text-center shadow-medium hover:shadow-large transition-shadow`}>
                <div className="text-2xl mb-2">{icon}</div>
                <h4 className="font-bold text-xs leading-tight mb-2">{title}</h4>
                <p className="text-xs opacity-90 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
