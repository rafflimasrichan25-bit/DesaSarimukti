import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, AlertTriangle, Shield, ChevronRight } from 'lucide-react'
import EcosariLogo from '../assets/Ecosari.png'

const navLinks = [
  { label: 'Beranda',      href: '#beranda' },
  { label: 'Profil Desa', href: '#ecosari-intro' },
  { label: 'Sejarah',     href: '#sejarah' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Publikasi',   href: '#publikasi' },
  { label: 'Site Plan',   href: '#eco-industry' },
  { label: 'Infografis',  href: '#roadmap' },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [activeSection,  setActiveSection]  = useState('#beranda')

  // Sticky shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section tracker
  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.replace('#', ''))
    const onScroll = () => {
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(`#${sectionIds[i]}`)
          return
        }
      }
      setActiveSection('#beranda')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    if (href === '#beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full">

        {/* ── Top Utility Bar ─────────────────────────────── */}
        <div className="bg-[#1F2937] text-white text-[11px] font-medium py-2 px-4 sm:px-6 lg:px-8 hidden md:block border-b border-gray-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-4 h-4 bg-white/10 rounded flex items-center justify-center border border-white/20">
                <Shield className="w-2.5 h-2.5 text-[#4CAF50]" />
              </div>
              <span>SARIMUKTI — Kecamatan Cipatat, Kabupaten Bandung Barat, Jawa Barat</span>
            </div>
            <div className="flex items-center gap-5">
              {navLinks.slice(0, 4).map(link => (
                <a
                  key={`ut-${link.href}`}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  className="hover:text-[#4CAF50] transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={e => handleNavClick(e, '#kontak')}
                className="px-3 py-0.5 bg-[#EF4444] hover:bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-wide rounded-full transition-colors duration-200"
              >
                Lapor Keluhan!
              </a>
            </div>
          </div>
        </div>

        {/* ── Primary Navbar ───────────────────────────────── */}
        <motion.nav
          animate={{ height: scrolled ? 68 : 80 }}
          transition={{ duration: 0.3 }}
          className={`transition-colors duration-300 w-full flex items-center ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
              : 'bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100'
          }`}
          role="navigation"
          aria-label="Navigasi utama"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">

            {/* Logo */}
            <a
              href="#beranda"
              onClick={e => handleNavClick(e, '#beranda')}
              className="flex items-center gap-3 group"
              aria-label="EcoSari Village – kembali ke beranda"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden bg-white shadow-sm border border-gray-100 group-hover:scale-105 transition-transform duration-300">
                <img src={EcosariLogo} alt="Logo EcoSari Village" className="w-8 h-8 object-contain" />
              </div>
              <div className="text-left leading-none">
                <p className="text-sm font-black tracking-wider text-[#0B6B3A] font-poppins">ECOSARI VILLAGE</p>
                <p className="text-[9px] text-[#6B7280] font-semibold tracking-wider uppercase mt-0.5">Desa Sarimukti</p>
              </div>
            </a>

            {/* Desktop menu */}
            <div className="hidden lg:flex items-center gap-5">
              {navLinks.map(link => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={e => handleNavClick(e, link.href)}
                    className={`relative py-1 text-[13px] font-bold tracking-wide font-poppins transition-colors duration-300 ${
                      isActive ? 'text-[#0B6B3A]' : 'text-[#6B7280] hover:text-[#0B6B3A]'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#0B6B3A] transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`} />
                  </a>
                )
              })}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="#kontak"
                onClick={e => handleNavClick(e, '#kontak')}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-[#EF4444] hover:bg-[#DC2626] text-white text-[11px] font-black uppercase tracking-wider rounded-full shadow-md shadow-red-500/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-poppins"
              >
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Lapor Keluhan!
              </a>
              <a
                href="#roadmap"
                onClick={e => handleNavClick(e, '#roadmap')}
                className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-[#F57C00] hover:bg-[#E65100] text-white text-[11px] font-black uppercase tracking-wider rounded-lg shadow-md shadow-orange-500/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-poppins"
              >
                Jadilah Program Kami
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-[#1F2937] hover:bg-gray-100 transition-colors"
                aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </motion.nav>
      </header>

      {/* ── Mobile Menu ─────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl lg:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <img src={EcosariLogo} alt="Logo" className="w-8 h-8 object-contain" />
                  <div>
                    <p className="text-sm font-black text-[#0B6B3A] font-poppins">ECOSARI VILLAGE</p>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Desa Sarimukti</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                  aria-label="Tutup menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-6 py-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={`mob-${link.href}`}
                    href={link.href}
                    onClick={e => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex items-center justify-between py-3.5 border-b border-gray-100 text-sm font-bold font-poppins transition-colors ${
                      activeSection === link.href ? 'text-[#0B6B3A]' : 'text-gray-700 hover:text-[#0B6B3A]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </motion.a>
                ))}
              </nav>

              {/* CTA Buttons */}
              <div className="px-6 py-5 space-y-3 border-t border-gray-100">
                <a
                  href="#roadmap"
                  onClick={e => handleNavClick(e, '#roadmap')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#F57C00] hover:bg-[#E65100] text-white font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-md transition-colors font-poppins"
                >
                  Jadilah Program Kami
                </a>
                <a
                  href="#kontak"
                  onClick={e => handleNavClick(e, '#kontak')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#EF4444] hover:bg-[#DC2626] text-white font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-md transition-colors font-poppins"
                >
                  <AlertTriangle className="w-4 h-4" />
                  Lapor Keluhan!
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
