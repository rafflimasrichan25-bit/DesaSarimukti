import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-primary-green text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">

          {/* Column 1 — Logo & Social */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4">
              <div className="w-[80px] h-[80px] md:w-[100px] md:h-[100px] lg:w-[120px] lg:h-[120px] bg-white rounded-full flex items-center justify-center mb-3 shadow-lg border border-green-100 hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(76,175,80,0.4)] transition-all duration-300 overflow-hidden">
                <img
                  src="/assets/ecosari-logo.png"
                  alt="EcoSari Logo"
                  className="w-[75%] h-[75%] object-contain"
                />
              </div>
              <h3 className="font-bold text-lg font-poppins">SARIMUKTI</h3>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                Desa yang Tumbuh Bersama Alam dan Teknologi
              </p>
            </div>
            <div className="flex gap-4 mt-4">
              <a href="#" aria-label="Facebook" className="text-2xl hover:text-secondary-green transition-colors"><FaFacebook /></a>
              <a href="#" aria-label="Instagram" className="text-2xl hover:text-secondary-green transition-colors"><FaInstagram /></a>
              <a href="#" aria-label="Twitter" className="text-2xl hover:text-secondary-green transition-colors"><FaTwitter /></a>
              <a href="#" aria-label="YouTube" className="text-2xl hover:text-secondary-green transition-colors"><FaYoutube /></a>
            </div>
          </div>

          {/* Column 2 — Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4 font-poppins">KONTAK</h4>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <FaPhone className="mt-1 shrink-0" aria-hidden="true" />
                <span>+62 (0)274-xxxxxx</span>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope className="mt-1 shrink-0" aria-hidden="true" />
                <span className="break-all">sarimukti@bandungbarat.go.id</span>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0" aria-hidden="true" />
                <span>Desa Sarimukti, Kabupaten Bandung Barat, Jawa Barat</span>
              </div>
            </address>
          </div>

          {/* Column 3 — Products */}
          <div>
            <h4 className="font-bold text-lg mb-4 font-poppins">PRODUK</h4>
            <ul className="space-y-2 text-sm">
              {['Eco Industri', 'Desa Wisata', 'Energi Desa', 'Bank Sampah', 'Layanan'].map(item => (
                <li key={item}><a href="#" className="hover:text-secondary-green transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Program */}
          <div>
            <h4 className="font-bold text-lg mb-4 font-poppins">PROGRAM</h4>
            <ul className="space-y-2 text-sm">
              {['Analisis', 'Inovasi', 'Contact Us', 'Partnership', 'Donasi'].map(item => (
                <li key={item}><a href="#" className="hover:text-secondary-green transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 5 — Wilayah */}
          <div>
            <h4 className="font-bold text-lg mb-4 font-poppins">WILAYAH</h4>
            <ul className="space-y-2 text-sm">
              {['Desa Sarimukti', 'Kabupaten Bandung Barat', 'Jawa Barat', 'Indonesia'].map(item => (
                <li key={item}><a href="#" className="hover:text-secondary-green transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
            <p>© 2024 Desa Sarimukti. All Rights Reserved. | Developed by Aren Star</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}
