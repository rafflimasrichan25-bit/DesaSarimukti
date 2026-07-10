export default function CommunitySection() {
  return (
    <section id="komunitas" className="bg-white py-section">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm]">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Column — Text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-green mb-6 font-poppins">
              Dari Masyarakat, Oleh Masyarakat, Untuk Lingkungan
            </h2>
            <p className="text-gray-text text-lg leading-relaxed mb-6">
              Setiap inisiatif pengembangan desa membutuhkan partisipasi aktif dari masyarakat yang memahami potensi
              lokal mereka. Kami mengajak semua lapisan masyarakat untuk terlibat dalam program-program pengembangan
              berkelanjutan yang mengutamakan kualitas hidup dan pelestarian lingkungan.
            </p>
            <p className="text-gray-text text-lg leading-relaxed mb-6">
              Bersama-sama kita membangun masa depan yang lebih cerah dengan inovasi yang berkelanjutan dan
              pemberdayaan ekonomi lokal yang kuat untuk generasi mendatang.
            </p>
            <button className="text-secondary-green font-semibold text-lg hover:text-primary-green hover:underline transition-colors cursor-pointer">
              Jadilah bagian dari perubahan positif →
            </button>
          </div>

          {/* Right Column — Image */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop"
              alt="Komunitas Desa Sarimukti bergotong royong"
              className="rounded-card shadow-large w-full max-w-md"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
