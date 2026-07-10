import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-soft">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[65px] md:h-[80px] lg:h-[105px]">
          {/* Logo - Updated with Ecosari image */}
          <div className="flex items-center">
            <img
              src="/assets/ecosari-logo.png"
              alt="EcoSari Village Logo"
              className="h-[55px] md:h-[70px] lg:h-[90px] w-auto object-contain bg-transparent transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#beranda"       className="text-gray-text hover:text-primary-green transition-colors">Beranda</a>
            <a href="#profil"        className="text-gray-text hover:text-primary-green transition-colors">Profil Desa</a>
            <a href="#publikasi"     className="text-gray-text hover:text-primary-green transition-colors">Publikasi</a>
            <a href="#infrastruktur" className="text-gray-text hover:text-primary-green transition-colors">Infrastruktur</a>
            <a href="#berita"        className="text-gray-text hover:text-primary-green transition-colors">Berita</a>
          </div>

          {/* CTA — Desktop */}
          <button className="hidden md:block bg-accent-orange hover:bg-orange-600 text-white px-6 py-2 rounded-button transition-all hover:shadow-medium">
            Jadilah Program Kami
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden text-primary-green"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <a href="#beranda"       onClick={() => setIsOpen(false)} className="block py-2 text-gray-text hover:text-primary-green">Beranda</a>
            <a href="#profil"        onClick={() => setIsOpen(false)} className="block py-2 text-gray-text hover:text-primary-green">Profil Desa</a>
            <a href="#publikasi"     onClick={() => setIsOpen(false)} className="block py-2 text-gray-text hover:text-primary-green">Publikasi</a>
            <a href="#infrastruktur" onClick={() => setIsOpen(false)} className="block py-2 text-gray-text hover:text-primary-green">Infrastruktur</a>
            <a href="#berita"        onClick={() => setIsOpen(false)} className="block py-2 text-gray-text hover:text-primary-green">Berita</a>
            <button className="w-full mt-4 bg-accent-orange hover:bg-orange-600 text-white py-2 rounded-button transition-all">
              Jadilah Program Kami
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
