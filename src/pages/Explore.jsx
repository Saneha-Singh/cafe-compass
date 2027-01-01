
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  Coffee
} from 'lucide-react'

import CafeCard from '../components/CafeCard'
import FilterSidebar from '../components/FilterSidebar'

import { cafes } from '../data/cafes'
import {
  defaultFilters,
  filterCafes
} from '../utils/cafeFilters'

function Explore() {

  const [searchParams, setSearchParams] = useSearchParams()

  const location = searchParams.get('location')
  const useLocation = searchParams.get('useLocation')
  const selectedMood = searchParams.get('mood') || 'all'

  // Search state
  const [search, setSearch] = useState('')

  // Filter state
  const [filterValues, setFilterValues] = useState({
    ...defaultFilters
  })

  const filters = {
    ...filterValues,
    mood: selectedMood
  }

  // Sorting state
  const [sortBy, setSortBy] = useState('recommended')

  // Mobile sidebar state
  const [showFilters, setShowFilters] = useState(false)

  // Temporary favorites state
  const [favorites, setFavorites] = useState([])

  // Update individual filters
  const handleFilterChange = (name, value) => {

    if (name === 'mood') {

      setSearchParams((previousParams) => {
        const params = new URLSearchParams(previousParams)

        if (value === 'all') {
          params.delete('mood')
        } else {
          params.set('mood', value)
        }

        return params
      })

      return
    }

    setFilterValues((previousFilters) => ({
      ...previousFilters,
      [name]: value
    }))
  }

  // Reset all filters
  const resetFilters = () => {
    setFilterValues({ ...defaultFilters })
    setSearch('')
    setSortBy('recommended')

    setSearchParams((previousParams) => {
      const params = new URLSearchParams(previousParams)
      params.delete('mood')
      return params
    })
  }

  // Toggle favorites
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

  // Get filtered and sorted results
  const filteredCafes = filterCafes(
    cafes,
    search,
    filters,
    sortBy
  )

  return (
    <div className="min-h-screen bg-ivory">

      {/* Explore Header */}
      <section className="bg-latte/40 border-b border-latte">

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

          <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
            Discover somewhere new
          </p>

          <h1 className="font-heading text-5xl md:text-6xl mb-4">
            Explore cafés.
          </h1>

          <p className="text-espresso/60 mb-7">
            Your next favourite spot is waiting to be discovered.
          </p>

          {/* Selected Location */}
          {(location || useLocation === 'true') && (

            <div className="flex items-center gap-2 text-sm text-espresso/70 mb-5">

              <MapPin size={17} className="text-caramel" />

              {location
                ? `Selected location: ${location}`
                : 'Current location selected'}

            </div>
          )}

          {/* Search Bar */}
          <div className="max-w-2xl bg-white border border-latte rounded-full flex items-center px-5 py-3 shadow-sm">

            <Search
              size={21}
              className="text-caramel shrink-0"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search cafés, places or vibes..."
              aria-label="Search cafés"
              className="flex-1 min-w-0 bg-transparent px-3 py-1 outline-none text-sm md:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="text-espresso/50 hover:text-espresso"
              >
                <X size={20} />
              </button>
            )}

          </div>

        </div>

      </section>

      {/* Main Explore Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">

        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls="explore-filters"
          className="lg:hidden flex items-center gap-2 bg-white border border-latte rounded-xl px-5 py-3 mb-6"
        >

          {showFilters
            ? <X size={18} />
            : <SlidersHorizontal size={18} />
          }

          {showFilters ? 'Hide filters' : 'Show filters'}

        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Filters Sidebar */}
          <div
            id="explore-filters"
            className={`w-full lg:w-64 shrink-0 ${
              showFilters ? 'block' : 'hidden lg:block'
            }`}
          >

            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={resetFilters}
            />

          </div>

          {/* Search Results */}
          <section className="flex-1 min-w-0 w-full">

            {/* Results Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

              <div>

                <h2 className="font-heading text-2xl">
                  {filteredCafes.length}{' '}
                  {filteredCafes.length === 1
                    ? 'café found'
                    : 'cafés found'}
                </h2>

                <p className="text-xs text-espresso/50 mt-1">
                  Sample data · Live discovery coming soon
                </p>

              </div>

              {/* Sorting Dropdown */}
              <div className="flex items-center gap-2">

                <label
                  htmlFor="sort"
                  className="text-sm text-espresso/60"
                >
                  Sort by:
                </label>

                <select
                  id="sort"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value)
                  }
                  className="bg-white border border-latte rounded-lg px-3 py-2.5 text-sm outline-none cursor-pointer"
                >

                  <option value="recommended">
                    Recommended
                  </option>

                  <option value="rating">
                    Highest rated
                  </option>

                  <option value="distance">
                    Nearest first
                  </option>

                  <option value="popular">
                    Most popular
                  </option>

                  <option value="price-low">
                    Price: Low to high
                  </option>

                  <option value="price-high">
                    Price: High to low
                  </option>

                </select>

              </div>

            </div>

            {/* Cafe Results */}
            {filteredCafes.length > 0 ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {filteredCafes.map((cafe) => (

                  <CafeCard
                    key={cafe.id}
                    cafe={cafe}
                    isFavorite={favorites.includes(cafe.id)}
                    onToggleFavorite={toggleFavorite}
                  />

                ))}

              </div>

            ) : (

              /* Empty Results State */
              <div className="bg-white rounded-2xl border border-latte/60 py-20 px-6 text-center">

                <div className="w-20 h-20 bg-latte/50 rounded-full flex items-center justify-center mx-auto mb-6">

                  <Coffee
                    size={36}
                    className="text-caramel"
                  />

                </div>

                <h3 className="font-heading text-3xl mb-3">
                  No cafés found
                </h3>

                <p className="text-espresso/60 max-w-sm mx-auto mb-6">
                  We couldn't find cafés matching your preferences.
                  Try adjusting your search or filters.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-espresso text-ivory px-6 py-3 rounded-full hover:bg-caramel transition-colors"
                >
                  Clear all filters
                </button>

              </div>

            )}

          </section>

        </div>

      </div>

    </div>
  )
}

export default Explore
