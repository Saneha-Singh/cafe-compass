
import { Link } from 'react-router-dom'
import {
  Heart,
  Star,
  MapPin,
  ArrowUpRight,
  Coffee
} from 'lucide-react'

function CafeCard({
  cafe,
  isFavorite,
  onToggleFavorite
}) {
  const isGoogleCafe = cafe.source === 'google'

  const cafeImage = cafe.image ? (
    <img
      src={cafe.image}
      alt={cafe.name}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
  ) : (
    <div className="w-full h-full bg-gradient-to-br from-latte to-caramel/30 flex flex-col items-center justify-center gap-3">

      <Coffee
        size={55}
        strokeWidth={1}
        className="text-espresso/50"
      />

      <span className="text-xs text-espresso/50">
        Photo unavailable
      </span>

    </div>
  )

  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-latte/60 shadow-sm hover:shadow-lg transition-all duration-300">

      {/* Cafe Image */}
      <div className="relative h-52 overflow-hidden">

        {isGoogleCafe ? (
          cafeImage
        ) : (
          <Link
            to={`/cafe/${cafe.id}`}
            aria-label={`View ${cafe.name}`}
          >
            {cafeImage}
          </Link>
        )}

        {/* Favorite Button */}
        {!isGoogleCafe && (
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
        )}

        {/* Opening Status */}
        <span
          className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-xs font-medium ${
            cafe.isOpen === true
              ? 'bg-green-50 text-green-700'
              : cafe.isOpen === false
                ? 'bg-red-50 text-red-700'
                : 'bg-white/95 text-espresso/70'
          }`}
        >
          {cafe.isOpen === true
            ? 'Open now'
            : cafe.isOpen === false
              ? 'Closed'
              : 'Hours unavailable'}
        </span>

      </div>

      {/* Cafe Information */}
      <div className="p-5">

        <p className="text-caramel text-xs font-medium mb-2">
          {cafe.category || 'Café'}
        </p>

        <div className="flex items-start justify-between gap-2 mb-3">

          {isGoogleCafe ? (
            <h3 className="font-heading text-xl font-semibold">
              {cafe.name}
            </h3>
          ) : (
            <Link
              to={`/cafe/${cafe.id}`}
              className="font-heading text-xl font-semibold hover:text-caramel transition-colors"
            >
              {cafe.name}
            </Link>
          )}

          {Number.isFinite(cafe.rating) ? (
            <div className="flex items-center gap-1 shrink-0">
              <Star
                size={15}
                className="fill-caramel text-caramel"
              />

              <span className="text-sm font-semibold">
                {cafe.rating}
              </span>
            </div>
          ) : (
            <span className="text-xs text-espresso/50 shrink-0">
              Unrated*
            </span>
          )}

        </div>

        {/* Address */}
        <div className="flex items-center gap-2 text-sm text-espresso/60 mb-3">

          <MapPin size={15} className="shrink-0" />

          <span>{cafe.address}</span>

        </div>

        {/* Price and Distance */}
        <div className="flex items-center gap-3 text-sm text-espresso/60 mb-4">

          <span>
            {Number.isInteger(cafe.priceLevel) &&
             cafe.priceLevel > 0
              ? '₹'.repeat(cafe.priceLevel)
              : 'Price unavailable'}
          </span>

          <span>·</span>

          <span>
            {Number.isFinite(cafe.distance)
              ? `${cafe.distance} km away`
              : 'Distance unavailable'}
          </span>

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
        {isGoogleCafe ? (
          <>
            {cafe.googleMapsUri && (
              <a
                href={cafe.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-latte/60 pt-4 text-sm font-medium hover:text-caramel transition-colors"
              >
                View on Google Maps
                <ArrowUpRight size={17} />
              </a>
            )}

            <p className="text-xs text-espresso/60 mt-3">
              *Rating not retrieved. Distance is approximate.
            </p>

            {(cafe.attributions || []).map((item, index) => (
              <div
                key={index}
                className="text-xs text-espresso/70 mt-2"
              >
                {item.providerUri ? (
                  <a
                    href={item.providerUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {item.provider}
                  </a>
                ) : (
                  item.provider
                )}
              </div>
            ))}
          </>
        ) : (
          <Link
            to={`/cafe/${cafe.id}`}
            className="flex items-center justify-between border-t border-latte/60 pt-4 text-sm font-medium hover:text-caramel transition-colors"
          >
            View café details
            <ArrowUpRight size={17} />
          </Link>
        )}

      </div>

    </article>
  )
}

export default CafeCard
