
import { Heart, Star, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

function CafeCard({ cafe, isFavorite = false, onToggleFavorite }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden border border-latte/60 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >

      {/* Cafe Image */}
      <div className="relative h-52 overflow-hidden group">

        <img
          src={cafe.image}
          alt={cafe.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Open or Closed Status */}
        <span
          className={`absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-medium ${
            cafe.isOpen
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {cafe.isOpen ? 'Open now' : 'Closed'}
        </span>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => onToggleFavorite(cafe.id)}
          aria-label={
            isFavorite
              ? `Remove ${cafe.name} from favorites`
              : `Save ${cafe.name} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute top-3 right-3 bg-white/95 p-2.5 rounded-full shadow-sm hover:scale-110 transition-transform"
        >

          <Heart
            size={20}
            className={
              isFavorite
                ? 'fill-red-500 text-red-500'
                : 'text-espresso'
            }
          />

        </button>

      </div>

      {/* Cafe Information */}
      <div className="p-5">

        <div className="flex items-start justify-between gap-2 mb-2">

          <h3 className="font-heading text-xl font-semibold">
            {cafe.name}
          </h3>

          <div className="flex items-center gap-1 shrink-0">

            <Star
              size={16}
              className="fill-caramel text-caramel"
            />

            <span className="text-sm font-semibold">
              {cafe.rating.toFixed(1)}
            </span>

          </div>

        </div>

        {/* Category and Price */}
        <div className="flex items-center gap-2 text-sm text-espresso/60 mb-3">

          <span>{cafe.category}</span>

          <span>·</span>

          <span>{'₹'.repeat(cafe.priceLevel)}</span>

        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-espresso/60 mb-3">

          <MapPin size={15} className="text-caramel shrink-0" />

          <span>
            {cafe.address} · {cafe.distance} km
          </span>

        </div>

        {/* Review Count */}
        <p className="text-xs text-espresso/50 mb-4">
          {cafe.reviewCount} reviews
        </p>

        {/* Cafe Tags */}
        <div className="flex flex-wrap gap-2">

          {cafe.tags.map((tag) => (
            <span
              key={tag}
              className="bg-ivory text-espresso/75 px-3 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}

        </div>

      </div>

    </motion.article>
  )
}

export default CafeCard
