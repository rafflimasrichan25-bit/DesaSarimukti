export default function NewsCard({ news }) {
  return (
    <article className="bg-white rounded-card shadow-medium hover:shadow-large transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col h-full">
      <div className="overflow-hidden h-48 shrink-0">
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block bg-secondary-green text-white text-xs font-semibold px-3 py-1 rounded-full">
            {news.category}
          </span>
          <time className="text-xs text-gray-text">{news.date}</time>
        </div>
        <h3 className="text-lg font-semibold text-dark-text mb-3 line-clamp-2 font-poppins">
          {news.title}
        </h3>
        <p className="text-gray-text text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
          {news.excerpt}
        </p>
        <a
          href="#"
          onClick={e => e.preventDefault()}
          className="text-secondary-green font-semibold text-sm hover:text-primary-green hover:underline transition-colors mt-auto"
        >
          Baca Selengkapnya →
        </a>
      </div>
    </article>
  )
}
