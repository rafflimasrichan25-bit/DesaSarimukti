import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()
  // Subtle parallax tilt on mouse move (desktop only)
  const logoRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!logoRef.current) return
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 12
      const y = (e.clientY / innerHeight - 0.5) * 12
      logoRef.current.style.transform = `translate(${x}px, ${y * 0.6}px)`
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section
      id="beranda"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      {/* ── LAYER 1: Background Illustration ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-bg-renewable.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105"
          style={{ filter: 'brightness(0.92) saturate(1.1)' }}
        />
      </div>

      {/* ── LAYER 2: Premium Gradient Overlay ── */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(110deg, rgba(6,44,26,0.92) 0%, rgba(20,83,45,0.80) 38%, rgba(6,78,59,0.50) 65%, rgba(6,78,59,0.15) 100%)',
        }}
      />

      {/* ── LAYER 3: Hero Content (Two Columns) ── */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-16 xl:px-24 py-24 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-20 items-center">

          {/* ════════════════ LEFT COLUMN — Text Content ════════════════ */}
          <div className="flex flex-col justify-center order-2 lg:order-1">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6 w-fit">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-xs font-bold uppercase tracking-[0.2em] font-poppins">
                Smart Eco Village — Desa Sarimukti
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5 font-poppins drop-shadow-lg">
              EcoSari{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #4ADE80 0%, #86EFAC 60%, #FCD34D 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Village
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-emerald-100 font-semibold mb-3 leading-snug font-poppins">
              Desa Sarimukti, Kabupaten Bandung Barat
            </p>

            {/* Divider */}
            <div className="w-20 h-1 rounded-full mb-6" style={{ background: 'linear-gradient(90deg, #4ADE80, #FCD34D)' }} />

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-200 leading-8 max-w-[620px] mb-10">
              Desa yang Tumbuh Bersama Alam dan Teknologi — Membangun harapan
              baru melalui energi terbarukan, ekonomi sirkular, dan industri
              hijau yang berkelanjutan untuk generasi mendatang.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm px-8 rounded-xl transition-all duration-300 hover:scale-[1.05] hover:shadow-2xl shadow-emerald-900/40 font-poppins"
                style={{ height: '56px' }}
              >
                🏛️ Portal Perangkat Desa
              </button>
              <a
                href="#profil"
                className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white/80 text-white hover:bg-white/10 font-bold text-sm px-8 rounded-xl transition-all duration-300 hover:scale-[1.05] backdrop-blur-sm font-poppins"
                style={{ height: '56px' }}
              >
                🌿 Tentang Desa
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { value: '12.547', label: 'Penduduk', unit: 'Jiwa' },
                { value: '1.250',  label: 'Luas Wilayah', unit: 'Ha' },
                { value: '500+',   label: 'Terlayani PLTSa', unit: 'KK' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl lg:text-3xl font-extrabold text-white font-poppins leading-none">
                    {stat.value}
                    <span className="text-emerald-400 text-base ml-1">{stat.unit}</span>
                  </p>
                  <p className="text-xs text-gray-400 font-semibold mt-1 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ════════════════ RIGHT COLUMN — Logo Image ════════════════ */}
          <div className="flex justify-center lg:justify-end items-center order-1 lg:order-2">
            {/* Glow ring behind logo */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-30 scale-110"
                style={{ background: 'radial-gradient(circle, #4ADE80 0%, #166534 60%, transparent 80%)' }}
              />

              {/* Floating Logo */}
              <div
                ref={logoRef}
                className="relative transition-transform duration-100 ease-out"
                style={{ animation: 'heroFloat 6s ease-in-out infinite' }}
              >
                <img
                  src="/assets/ecosari-logo.png"
                  alt="EcoSari Village Logo"
                  className="
                    w-[280px] sm:w-[380px] md:w-[450px] lg:w-[520px] xl:w-[580px]
                    h-auto object-contain select-none
                    drop-shadow-[0_24px_60px_rgba(0,0,0,0.5)]
                  "
                  draggable="false"
                />
              </div>

              {/* Decorative floating badge — bottom left */}
              <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 hidden md:flex items-center gap-3 shadow-xl">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="text-white text-xs font-extrabold font-poppins leading-none">Desa Inovatif</p>
                  <p className="text-emerald-300 text-[10px] font-semibold mt-0.5">Jawa Barat 2024</p>
                </div>
              </div>

              {/* Decorative floating badge — top right */}
              <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 hidden md:flex items-center gap-3 shadow-xl">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="text-white text-xs font-extrabold font-poppins leading-none">Energi Bersih</p>
                  <p className="text-emerald-300 text-[10px] font-semibold mt-0.5">PLTSa Aktif</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-60">
        <span className="text-white text-[10px] uppercase tracking-[0.2em] font-poppins font-bold">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/50 flex items-start justify-center p-1">
          <div
            className="w-1 h-2 bg-white rounded-full"
            style={{ animation: 'scrollDot 2s ease-in-out infinite' }}
          />
        </div>
      </div>

      {/* Keyframe animations injected */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33%       { transform: translateY(-14px) rotate(1deg); }
          66%       { transform: translateY(-6px) rotate(-0.5deg); }
        }
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50%       { transform: translateY(10px); opacity: 0.3; }
        }
      `}</style>
    </section>
  )
}
