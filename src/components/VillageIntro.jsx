export default function VillageIntro() {
  return (
    <section id="profil" className="bg-white py-section">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm]">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left — Text */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
                01
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary-green">EcoSari Village</h2>
            </div>

            <p className="text-gray-text text-lg leading-relaxed mb-6">
              Desa Sarimukti merupakan sebuah wilayah yang berkembang dengan inovasi Ciptaan Kabupaten Bandung Barat
              terus mengalami transformasi modern menuju ekonomi hijau berbasis kemanusiaan. Upaya nyata ini juga
              diwujudkan dalam humanis, ks dlm desa ini menjadi Heritage tourism expert jang menjadi pusat
              Kemajuan ekonomi desa.
            </p>

            <ul className="space-y-3 text-gray-text">
              {['Desa Wisata', 'Energi Desa', 'Bank Sampah', 'Situs Plan', 'Smart Environment', "SOV's Desa"].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-secondary-green mt-1">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Logo image */}
          <div className="flex justify-center">
            <img
              src="/images/hero-ecosari.png"
              alt="Ecosari Village Logo"
              className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
