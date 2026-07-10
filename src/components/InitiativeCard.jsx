export default function InitiativeCard({ initiative }) {
  const imageOrder = initiative.alignment === 'left' ? 'md:order-2' : 'md:order-1'
  const textOrder  = initiative.alignment === 'left' ? 'md:order-1' : 'md:order-2'

  return (
    <div
      className="rounded-initiative p-8 md:p-12"
      style={{ backgroundColor: initiative.backgroundColor }}
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">

        {/* Text */}
        <div className={textOrder}>
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0"
              style={{ backgroundColor: initiative.textColor || '#1B5E20' }}
            >
              {initiative.badgeNumber}
            </div>
          </div>
          <h3
            className="text-3xl md:text-4xl font-bold mb-4 font-poppins"
            style={{ color: initiative.textColor || '#1B5E20' }}
          >
            {initiative.title}
          </h3>
          <p
            className="text-lg leading-relaxed"
            style={{ color: initiative.textColor ? '#333333' : '#212121' }}
          >
            {initiative.description}
          </p>
        </div>

        {/* Image */}
        <div className={imageOrder}>
          <img
            src={initiative.image}
            alt={initiative.title}
            className="w-full max-w-sm rounded-card shadow-medium mx-auto"
            loading="lazy"
          />
        </div>

      </div>
    </div>
  )
}
