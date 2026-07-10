import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Info } from 'lucide-react'

export default function CTABanner() {
  const scrollTo = href => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative py-20 text-white overflow-hidden text-center font-inter"
      style={{ background: 'linear-gradient(135deg, #0B6B3A 0%, #1B5E20 50%, #0B6B3A 100%)' }}
      aria-labelledby="cta-heading"
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        aria-hidden="true"
      />
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#F5B800]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-[#A5D6A7] text-xs font-bold uppercase tracking-widest mb-6">
          <Leaf className="w-3.5 h-3.5 text-[#4CAF50]" aria-hidden="true" />
          <span>Bersama Lebih Kuat</span>
        </div>

        <h2
          id="cta-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-black mb-4 tracking-tight font-poppins max-w-2xl leading-snug"
        >
          Mari Membangun Bersama Desa Sarimukti
        </h2>
        <p className="text-gray-300 text-sm sm:text-base max-w-xl mb-10 font-medium">
          Jadilah bagian dari gerakan desa hijau mandiri energi. Setiap kontribusi Anda, sekecil apapun, berdampak nyata bagi generasi mendatang.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => scrollTo('#roadmap')}
            className="group flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F5B800] hover:bg-[#E0A800] text-gray-900 font-bold text-xs uppercase tracking-wider rounded-full shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer font-poppins w-full sm:w-auto"
          >
            <Leaf className="w-4 h-4" aria-hidden="true" />
            <span>Gabung Program</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
          <button
            onClick={() => scrollTo('#ecosari-intro')}
            className="group flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold text-xs uppercase tracking-wider rounded-full border border-white/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer font-poppins w-full sm:w-auto"
          >
            <Info className="w-4 h-4" aria-hidden="true" />
            <span>Pelajari Lebih Lanjut</span>
          </button>
        </div>
      </div>
    </section>
  )
}
