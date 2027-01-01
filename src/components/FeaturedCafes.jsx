
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import CafeCard from './CafeCard'
import { cafes } from '../data/cafes'

function FeaturedCafes() {
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (cafeId) => {
    setFavorites((previousFavorites) => {
      if (previousFavorites.includes(cafeId)) {
        return previousFavorites.filter(
          (id) => id !== cafeId
        )
      }

      return [...previousFavorites, cafeId]
    })
  }

  return (
    <section className="bg-latte/25 py-20">

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">

          <div>

            <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              A little inspiration
            </p>

            <h2 className="font-heading text-4xl md:text-5xl mb-4">
              Cafés worth discovering
            </h2>

            <p className="text-espresso/60">
              Find your next favourite coffee spot.
            </p>

          </div>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-caramel transition-colors"
          >
            Explore all cafés
            <ArrowRight size={18} />
          </Link>

        </div>

        <p className="text-xs text-espresso/50 mb-5">
          Preview cafés · Sample data
        </p>

        {/* Cafe Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {cafes.map((cafe) => (
            <CafeCard
              key={cafe.id}
              cafe={cafe}
              isFavorite={favorites.includes(cafe.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default FeaturedCafes
