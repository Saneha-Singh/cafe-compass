
import { Link } from 'react-router-dom'
import {
  Heart,
  Star,
  MapPin,
  ArrowUpRight
} from 'lucide-react'

function CafeCard({
  cafe,
  isFavorite,
  onToggleFavorite
}) {

  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-latte/60 shadow-sm hover:shadow-lg transition-all duration-300">

      {/* Cafe Image */}
      <div className="relative h-52 overflow-hidden">

        <Link
          to={`/cafe/${cafe.id}`}
          aria-label={`View ${cafe.name}`}
        >

          <img
            src={cafe.image}
            alt={cafe.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

        </Link>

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
          className="absolute top-4 right-4 bg-white/95 rounded-full w-10 h-10 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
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

        {/* Opening Status */}
        <span
          className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-xs font-medium ${
            cafe.isOpen
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {cafe.isOpen ? 'Open now' : 'Closed'}
        </span>

      </div>

      {/* Cafe Information */}
      <div className="p-5">

        <p className="text-caramel text-xs font-medium mb-2">
          {cafe.category}
        </p>

        <div className="flex items-start justify-between gap-2 mb-3">

          <Link
            to={`/cafe/${cafe.id}`}
            className="font-heading text-xl font-semibold hover:text-caramel transition-colors"
          >
            {cafe.name}
          </Link>

          <div className="flex items-center gap-1 shrink-0">

            <Star
              size={15}
              className="fill-caramel text-caramel"
            />

            <span className="text-sm font-semibold">
              {cafe.rating}
            </span>

          </div>

        </div>

        <div className="flex items-center gap-2 text-sm text-espresso/60 mb-3">

          <MapPin size={15} className="shrink-0" />

          <span>{cafe.address}</span>

        </div>

        <div className="flex items-center gap-3 text-sm text-espresso/60 mb-4">

          <span>
            {'₹'.repeat(cafe.priceLevel)}
          </span>

          <span>·</span>

          <span>{cafe.distance} km away</span>

        </div>

        {/* Cafe Tags */}
        <div className="flex flex-wrap gap-2 mb-5">

          {(cafe.tags || []).slice(0, 3).map((tag) => (

            <span
              key={tag}
              className="bg-latte/40 text-espresso/80 px-2.5 py-1 rounded-full text-xs"
            >
              {tag}
            </span>

          ))}

        </div>

        {/* Details Link */}
        <Link
          to={`/cafe/${cafe.id}`}
          className="flex items-center justify-between border-t border-latte/60 pt-4 text-sm font-medium hover:text-caramel transition-colors"
        >

          View café details

          <ArrowUpRight size={17} />

        </Link>

      </div>

    </article>
  )
}

export default CafeCard
