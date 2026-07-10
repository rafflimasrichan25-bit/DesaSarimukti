import InitiativeCard from './InitiativeCard'

const initiatives = [
  {
    id: 1,
    badgeNumber: '01',
    title: 'PLTSA Terpadu',
    description: 'Fasilitas untuk mengelola sampah dengan inovasi terbaru meningkatkan perlindungan lingkungan hidup di desa kami melalui teknologi ramah lingkungan.',
    image: '/assets/industry-illustration.jpg',
    backgroundColor: '#E8F5E9',
    textColor: '#1B5E20',
    alignment: 'left',
  },
  {
    id: 2,
    badgeNumber: '02',
    title: 'Jagung Industri',
    description: 'Optimalisasi lahan untuk menciptakan pertumbuhan ekonomi industri secara berkelanjutan memberikan manfaat bagi semua lapisan masyarakat desa.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=400&fit=crop',
    backgroundColor: '#FFF3E0',
    textColor: '#D97B3B',
    alignment: 'right',
  },
  {
    id: 3,
    badgeNumber: '03',
    title: 'Eco Tourism',
    description: 'Pengembangan wisata solusi berbasis lingkungan yang berkelanjutan untuk kesejahteraan bersama dan peningkatan ekonomi lokal yang signifikan.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=400&fit=crop',
    backgroundColor: '#F3E5F5',
    textColor: '#6A1B9A',
    alignment: 'left',
  },
  {
    id: 4,
    badgeNumber: '04',
    title: 'BUMDes Inovatif',
    description: 'Sistem pemberdayaan masyarakat untuk mengembangkan ekonomi lokal menjadi lebih baik dan produktif menciptakan lapangan kerja baru.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
    backgroundColor: '#E3F2FD',
    textColor: '#0D47A1',
    alignment: 'right',
  },
]

export default function InitiativesSection() {
  return (
    <section id="infrastruktur" className="bg-light-bg py-section">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm]">
        <h2 className="text-4xl md:text-5xl font-bold text-dark-text mb-16">
          Sinergis Inovasi untuk Masa Depan{' '}
          <span className="text-secondary-green">Sarimukti yang Lebih Hijau</span>
        </h2>
        <div className="space-y-12">
          {initiatives.map(initiative => (
            <InitiativeCard key={initiative.id} initiative={initiative} />
          ))}
        </div>
      </div>
    </section>
  )
}
