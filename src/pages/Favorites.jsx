
import { Link } from 'react-router-dom'
import {
  Heart,
  ArrowRight,
  Trash2,
  Coffee
} from 'lucide-react'

import { motion } from 'framer-motion'

import CafeCard from '../components/CafeCard'
import { cafes } from '../data/cafes'
import { useFavorites } from '../hooks/useFavorites'

function Favorites() {

  const {
    favorites,
    toggleFavorite,
    clearFavorites
  } = useFavorites()

  // Find saved cafes, newest saved first
  const savedCafes = [...favorites]
    .reverse()
    .map((cafeId) =>
      cafes.find((cafe) => cafe.id === cafeId)
    )
    .filter(Boolean)

  const handleClearFavorites = () => {

    const confirmed = window.confirm(
      'Are you sure you want to remove all your saved cafés?'
    )

    if (confirmed) {
      clearFavorites()
    }
  }

  return (
    <div className="min-h-screen bg-ivory">

      {/* Page Header */}
      <section className="bg-latte/40 border-b border-latte">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 lg:px-12 py-16"
        >

          <div className="flex items-center gap-2 text-caramel mb-5">

            <Heart size={18} />

            <p className="uppercase tracking-[0.25em] text-xs font-semibold">
              Your little coffee collection
            </p>

          </div>

          <h1 className="font-heading text-5xl md:text-6xl mb-5">
            Places you love.
          </h1>

          <p className="text-espresso/60 max-w-xl leading-relaxed">
            All your favourite cafés, together in one place.
            Save the spots you love and revisit them whenever
            you're in the mood for a good cup of coffee.
          </p>

        </motion.div>

      </section>

      {/* Favorites Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {savedCafes.length > 0 ? (

          <>

            {/* Favorites Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

              <div>

                <h2 className="font-heading text-2xl">
                  {savedCafes.length}{' '}
                  {savedCafes.length === 1
                    ? 'saved café'
                    : 'saved cafés'}
                </h2>

                <p className="text-sm text-espresso/50 mt-1">
                  Your favourites are saved on this device.
                </p>

              </div>

              <button
                type="button"
                onClick={handleClearFavorites}
                className="inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-800 transition-colors"
              >
                <Trash2 size={17} />
                Clear all
              </button>

            </div>

            {/* Saved Cafe Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {savedCafes.map((cafe) => (

                <CafeCard
                  key={cafe.id}
                  cafe={cafe}
                  isFavorite={true}
                  onToggleFavorite={toggleFavorite}
                />

              ))}

            </div>

            {/* Continue Exploring */}
            <div className="text-center mt-12">

              <Link
                to="/explore"
                className="inline-flex items-center gap-2 text-espresso font-medium hover:text-caramel transition-colors"
              >
                Discover more cafés
                <ArrowRight size={18} />
              </Link>

            </div>

          </>

        ) : (

          /* Empty Favorites State */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >

            <div className="relative w-28 h-28 bg-latte/50 rounded-full flex items-center justify-center mx-auto mb-8">

              <Heart
                size={48}
                className="text-caramel"
              />

              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-3 shadow-sm">

                <Coffee
                  size={20}
                  className="text-espresso"
                />

              </div>

            </div>

            <h2 className="font-heading text-4xl mb-4">
              Your collection is empty.
            </h2>

            <p className="text-espresso/60 max-w-md mx-auto leading-relaxed mb-8">
              Every great coffee journey starts somewhere.
              Explore cafés, tap the heart on your favourite
              spots, and we'll keep them here for you.
            </p>

            <Link
              to="/explore"
              className="inline-flex items-center gap-3 bg-espresso text-ivory px-7 py-4 rounded-full hover:bg-caramel transition-colors"
            >
              Explore cafés
              <ArrowRight size={19} />
            </Link>

          </motion.div>

        )}

      </section>

    </div>
  )
}

export default Favorites
