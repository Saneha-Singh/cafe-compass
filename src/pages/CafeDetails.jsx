
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Star,
  MapPin,
  Coffee,
  Clock,
  Wifi,
  Plug,
  Armchair,
  Laptop,
  Camera,
  Leaf,
  Snowflake,
  Users,
  CheckCircle,
  Share2
} from 'lucide-react'

import { motion } from 'framer-motion'

import { cafes } from '../data/cafes'
import { cafeDetails } from '../data/cafeDetails'
import { useFavorites } from '../hooks/useFavorites'
import CafeCard from '../components/CafeCard'

const moodNames = {
  work: 'Work & Study',
  date: 'Coffee Date',
  aesthetic: 'Aesthetic',
  outdoor: 'Outdoor',
  alone: 'Me Time',
  hangout: 'Hangout'
}

const amenityIcons = {
  'Free Wi-Fi': Wifi,
  'Power outlets': Plug,
  'Indoor seating': Armchair,
  'Outdoor seating': Leaf,
  'Air conditioning': Snowflake,
  'Work friendly': Laptop,
  'Quiet atmosphere': Coffee,
  'Photo friendly': Camera,
  'Garden area': Leaf,
  'Vegetarian options': Leaf,
  'Group seating': Users
}

function CafeDetails() {

  // Get the cafe ID from the URL
  const { id } = useParams()

  // Access global favorites
  const { isFavorite, toggleFavorite } = useFavorites()

  // Find the selected cafe
  const cafe = cafes.find(
    (item) => String(item.id) === id
  )

  // Handle invalid cafe IDs
  if (!cafe) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">

        <Coffee size={64} className="text-caramel mb-6" />

        <h1 className="font-heading text-4xl mb-4">
          Café not found
        </h1>

        <p className="text-espresso/60 mb-8">
          We couldn't find the café you're looking for.
        </p>

        <Link
          to="/explore"
          className="bg-espresso text-ivory px-7 py-3 rounded-full"
        >
          Back to explore
        </Link>

      </section>
    )
  }

  // Get additional cafe information
  const details = cafeDetails[cafe.id] || {}

  const saved = isFavorite(cafe.id)

  // Find similar cafes based on shared moods
  const similarCafes = cafes
    .filter((item) => item.id !== cafe.id)
    .map((item) => ({
      cafe: item,
      similarity: (item.moods || []).filter(
        (mood) => (cafe.moods || []).includes(mood)
      ).length
    }))
    .filter((item) => item.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3)
    .map((item) => item.cafe)

  // Share the cafe page
  const handleShare = async () => {

    try {

      if (navigator.share) {

        await navigator.share({
          title: cafe.name,
          text: `Check out ${cafe.name} on Café Compass!`,
          url: window.location.href
        })

      } else {

        await navigator.clipboard.writeText(
          window.location.href
        )

        alert('Café link copied to clipboard!')

      }

    } catch (error) {

      if (error.name !== 'AbortError') {
        alert('Unable to share. You can copy the page URL.')
      }

    }
  }

  return (
    <main className="min-h-screen bg-ivory">

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">

        {/* Back Navigation */}
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-sm text-espresso/60 hover:text-espresso mb-8"
        >
          <ArrowLeft size={18} />
          Back to explore
        </Link>

        {/* Hero Image */}
        <motion.div
          key={cafe.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden h-[300px] md:h-[450px]"
        >

          <img
            src={cafe.image}
            alt={cafe.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">

            <p className="uppercase tracking-[0.25em] text-xs mb-3">
              {cafe.category}
            </p>

            <h1 className="font-heading text-4xl md:text-6xl">
              {cafe.name}
            </h1>

          </div>

        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 mt-10">

          {/* Left Column */}
          <div>

            {/* Rating and Basic Information */}
            <div className="flex flex-wrap items-center gap-4 mb-5">

              <div className="flex items-center gap-2">

                <Star
                  size={21}
                  className="fill-caramel text-caramel"
                />

                <span className="font-semibold text-xl">
                  {cafe.rating}
                </span>

                <span className="text-espresso/50 text-sm">
                  ({cafe.reviewCount} reviews)
                </span>

              </div>

              <span className="text-espresso/30">|</span>

              <span className="font-medium">
                {'₹'.repeat(cafe.priceLevel)}
              </span>

              <span className="text-espresso/30">|</span>

              <span
                className={`text-sm font-medium ${
                  cafe.isOpen
                    ? 'text-green-700'
                    : 'text-red-600'
                }`}
              >
                {cafe.isOpen ? '● Open now' : '● Closed'}
              </span>

            </div>

            {/* Address */}
            <div className="flex items-center gap-2 text-espresso/60 mb-4">

              <MapPin size={18} className="text-caramel shrink-0" />

              <span>{cafe.address}</span>

            </div>

            <p className="text-xs text-espresso/50 mb-8">
              Preview café · Sample information
            </p>

            {/* Description */}
            <section className="border-t border-latte pt-8 mb-10">

              <p className="text-caramel uppercase tracking-[0.2em] text-xs font-semibold mb-3">
                Get to know this place
              </p>

              <h2 className="font-heading text-3xl mb-5">
                A little about this café
              </h2>

              <p className="text-espresso/70 leading-loose">
                {details.description ||
                  'More information about this café is coming soon.'}
              </p>

            </section>

            {/* Amenities */}
            <section className="border-t border-latte pt-8 mb-10">

              <h2 className="font-heading text-3xl mb-6">
                What makes it special
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                {(details.amenities || []).map((amenity) => {

                  const Icon =
                    amenityIcons[amenity] || CheckCircle

                  return (
                    <div
                      key={amenity}
                      className="bg-white border border-latte/60 rounded-2xl p-5 flex flex-col items-center gap-3 text-center"
                    >

                      <Icon
                        size={25}
                        className="text-caramel"
                      />

                      <span className="text-sm font-medium">
                        {amenity}
                      </span>

                    </div>
                  )
                })}

              </div>

            </section>

            {/* Perfect For */}
            <section className="border-t border-latte pt-8 mb-10">

              <h2 className="font-heading text-3xl mb-5">
                Perfect for
              </h2>

              <div className="flex flex-wrap gap-3">

                {(cafe.moods || []).map((mood) => (

                  <Link
                    key={mood}
                    to={`/explore?mood=${mood}`}
                    className="bg-latte/60 px-5 py-2.5 rounded-full text-sm hover:bg-latte transition-colors"
                  >
                    {moodNames[mood] || mood}
                  </Link>

                ))}

              </div>

            </section>

            {/* Specialties */}
            <section className="border-t border-latte pt-8 mb-10">

              <h2 className="font-heading text-3xl mb-3">
                Something delicious
              </h2>

              <p className="text-espresso/60 text-sm mb-6">
                A few things you might enjoy here.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {(details.specialties || []).map((item) => (

                  <div
                    key={item}
                    className="bg-white border border-latte/60 rounded-xl p-4 flex items-center gap-3"
                  >

                    <div className="bg-latte/40 rounded-full p-3">

                      <Coffee
                        size={19}
                        className="text-caramel"
                      />

                    </div>

                    <span className="text-sm font-medium">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </section>

          </div>

          {/* Right Column */}
          <aside>

            <div className="lg:sticky lg:top-28 bg-white border border-latte rounded-3xl p-6 shadow-sm">

              <h2 className="font-heading text-2xl mb-6">
                Plan your visit
              </h2>

              {/* Location */}
              <div className="flex items-start gap-3 mb-6">

                <MapPin
                  size={21}
                  className="text-caramel shrink-0"
                />

                <div>

                  <p className="font-medium text-sm mb-1">
                    Location
                  </p>

                  <p className="text-sm text-espresso/60">
                    {cafe.address}
                  </p>

                  <p className="text-xs text-espresso/50 mt-1">
                    {cafe.distance} km away
                  </p>

                </div>

              </div>

              {/* Opening Status */}
              <div className="flex items-start gap-3 mb-6">

                <Clock
                  size={21}
                  className="text-caramel shrink-0"
                />

                <div>

                  <p className="font-medium text-sm mb-1">
                    Opening status
                  </p>

                  <p className={`text-sm ${
                    cafe.isOpen
                      ? 'text-green-700'
                      : 'text-red-600'
                  }`}>
                    {cafe.isOpen
                      ? 'Currently open'
                      : 'Currently closed'}
                  </p>

                </div>

              </div>

              {/* Best Time */}
              <div className="flex items-start gap-3 mb-6">

                <Coffee
                  size={21}
                  className="text-caramel shrink-0"
                />

                <div>

                  <p className="font-medium text-sm mb-1">
                    Suggested visit time
                  </p>

                  <p className="text-sm text-espresso/60">
                    {details.bestTime || 'Not available'}
                  </p>

                </div>

              </div>

              {/* Budget */}
              <div className="flex items-center justify-between border-t border-latte pt-5 mb-6">

                <span className="text-sm font-medium">
                  Budget
                </span>

                <span className="text-caramel font-semibold">
                  {'₹'.repeat(cafe.priceLevel)}
                </span>

              </div>

              {/* Favorite Button */}
              <button
                type="button"
                onClick={() => toggleFavorite(cafe.id)}
                aria-pressed={saved}
                className={`w-full rounded-full py-3.5 flex items-center justify-center gap-2 font-medium transition-colors ${
                  saved
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : 'bg-espresso text-ivory hover:bg-caramel'
                }`}
              >

                <Heart
                  size={19}
                  className={saved ? 'fill-red-500' : ''}
                />

                {saved
                  ? 'Saved to favorites'
                  : 'Save to favorites'}

              </button>

              {/* Share Button */}
              <button
                type="button"
                onClick={handleShare}
                className="w-full border border-latte rounded-full py-3.5 flex items-center justify-center gap-2 mt-3 text-sm font-medium hover:bg-latte/30 transition-colors"
              >

                <Share2 size={18} />
                Share this café

              </button>

              {/* Future Map Integration */}
              <div className="bg-latte/30 rounded-2xl p-5 mt-6 text-center">

                <MapPin
                  size={28}
                  className="mx-auto text-caramel mb-3"
                />

                <p className="font-medium text-sm mb-2">
                  Find your way here
                </p>

                <p className="text-xs text-espresso/60 leading-relaxed">
                  Live maps and directions will be available
                  after Google Maps integration.
                </p>

              </div>

            </div>

          </aside>

        </div>

        {/* Similar Cafes */}
        {similarCafes.length > 0 && (

          <section className="border-t border-latte pt-12 pb-12 mt-6">

            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">

              <div>

                <p className="text-caramel uppercase tracking-[0.2em] text-xs font-semibold mb-3">
                  Keep discovering
                </p>

                <h2 className="font-heading text-4xl mb-3">
                  You might also love
                </h2>

                <p className="text-espresso/60">
                  Other cafés with a similar vibe.
                </p>

              </div>

              <Link
                to="/explore"
                className="flex items-center gap-2 text-sm font-medium hover:text-caramel"
              >
                Explore more
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {similarCafes.map((item) => (

                <CafeCard
                  key={item.id}
                  cafe={item}
                  isFavorite={isFavorite(item.id)}
                  onToggleFavorite={toggleFavorite}
                />

              ))}

            </div>

          </section>

        )}

      </div>

    </main>
  )
}

export default CafeDetails
