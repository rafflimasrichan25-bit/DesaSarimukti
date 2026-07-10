import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Newspaper } from 'lucide-react'

const newsData = [
  {
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
    date: '24 Mei 2026',
    category: 'Lingkungan',
    title: 'Penataan Kawasan TPA Sarimukti Menuju Ekosistem Hijau',
    excerpt: 'Upaya pemulihan lahan sekitar kawasan TPA terus digalakkan dengan penanaman vegetasi pengikat tanah guna meminimalisir polusi bau dan erosi.',
  },
  {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80',
    date: '18 Mei 2026',
    category: 'Teknologi',
    title: 'Penerapan Teknologi Filter Emisi Udara di Sarimukti',
    excerpt: 'Instalasi jaringan cerobong penyaring gas metana terpadu dioperasikan untuk menjaga kualitas udara pemukiman di sekitar kawasan Cipatat tetap aman.',
  },
  {
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
    date: '10 Mei 2026',
    category: 'Komunitas',
    title: 'Gotong Royong Mewujudkan Kampung Ramah Ekologi',
    excerpt: 'Sinergi aktif antar RT di Desa Sarimukti melahirkan regulasi lokal pemilahan sampah mandiri guna mempercepat sirkulasi bank sampah digital.',
  },
  {
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    date: '3 Mei 2026',
    category: 'Energi',
    title: 'PLTSa Sarimukti Capai Target 500 KK Mandiri Energi',
    excerpt: 'Pembangkit Listrik Tenaga Sampah terpadu berhasil mencapai milestone penting, kini melayani 500 kepala keluarga dengan listrik bersih dari sampah.',
  },
  {
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    date: '28 April 2026',
    category: 'Pertanian',
    title: 'Panen Perdana Jagung Industri 150 Hektar Desa Sarimukti',
    excerpt: 'Musim panen perdana jagung industri skala besar membuktikan potensi pertanian desa mampu bersaing di pasar nasional dan mendongkrak ekonomi warga.',
  },
  {
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80',
    date: '20 April 2026',
    category: 'Wisata',
    title: 'Eco Tourism Sarimukti Dilirik Wisatawan dari Berbagai Daerah',
    excerpt: 'Program wisata edukasi lingkungan berbasis alam dan teknologi energi kini menarik kunjungan ribuan wisatawan dan pelajar dari seluruh Jawa Barat.',
  },
]

const categoryColor = {
  Lingkungan: 'bg-green-100 text-green-700',
  Teknologi:  'bg-blue-100 text-blue-700',
  Komunitas:  'bg-purple-100 text-purple-700',
  Energi:     'bg-yellow-100 text-yellow-700',
  Pertanian:  'bg-emerald-100 text-emerald-700',
  Wisata:     'bg-teal-100 text-teal-700',
}

export default function NewsSlider() {
  return (
    <section
      id="publikasi"
      className="relative py-20 bg-gray-50/50 border-t border-b border-gray-100 font-inter text-left"
      aria-labelledby="news-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-[#0B6B3A] text-xs font-bold uppercase tracking-wider mb-3">
              <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-poppins">Kabar Desa</span>
            </div>
            <h2
              id="news-heading"
              className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-poppins"
            >
              Berita &amp; Publikasi Terkini
            </h2>
          </div>
          <p className="text-xs text-gray-500 max-w-sm mt-3 sm:mt-0 font-medium">
            Kumpulan artikel, rilis media, dan laporan berkala pembangunan EcoSari Desa Sarimukti.
          </p>
        </div>

        {/* News grid — 3 per row on desktop, horizontal scroll on mobile */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((news, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Image */}
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden relative">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Category badge */}
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide ${categoryColor[news.category] || 'bg-gray-100 text-gray-600'}`}>
                  {news.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold mb-3">
                  <Calendar className="w-3.5 h-3.5 text-[#0B6B3A]" aria-hidden="true" />
                  <time>{news.date}</time>
                </div>

                <h3 className="text-base font-black text-gray-900 leading-snug tracking-tight mb-3 font-poppins line-clamp-2">
                  {news.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed font-medium mb-6 line-clamp-3">{news.excerpt}</p>

                <div className="mt-auto">
                  <a
                    href="#selengkapnya"
                    onClick={e => e.preventDefault()}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0B6B3A] hover:text-[#4CAF50] transition-colors"
                    aria-label={`Baca selengkapnya: ${news.title}`}
                  >
                    <span>Baca Selengkapnya…</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
