import NewsCard from './NewsCard'

const newsData = [
  {
    id: 1,
    title: 'Peluncuran Program Energi Desa Terbaru',
    category: 'Berita',
    date: '15 Januari 2024',
    image: 'https://images.unsplash.com/photo-1554129542-c7db4beafbdd?w=600&h=400&fit=crop',
    excerpt: 'Desa Sarimukti meluncurkan program energi terbarukan untuk meningkatkan keberlanjutan lingkungan.',
  },
  {
    id: 2,
    title: 'Event Komunitas Desa Sarimukti Sukses Besar',
    category: 'Event',
    date: '10 Januari 2024',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    excerpt: 'Ratusan masyarakat berkumpul dalam acara tahunan yang meriah dan penuh kebermaknaan.',
  },
  {
    id: 3,
    title: 'Pengembangan Infrastruktur Hijau di Desa',
    category: 'Pengembangan',
    date: '5 Januari 2024',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop',
    excerpt: 'Pembangunan infrastruktur ramah lingkungan terus berkembang untuk menunjang ekonomi lokal.',
  },
]

export default function NewsSection() {
  return (
    <section id="berita" className="bg-white py-section">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm]">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-green text-center mb-16">
          Berita &amp; Publikasi Desa Sarimukti
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {newsData.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </div>
    </section>
  )
}
