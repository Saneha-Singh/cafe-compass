
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'

import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  Coffee,
  LoaderCircle
} from 'lucide-react'

import CafeCard from '../components/CafeCard'
import FilterSidebar from '../components/FilterSidebar'

import { cafes } from '../data/cafes'

import {
  defaultFilters,
  filterCafes
} from '../utils/cafeFilters'

import useLocationContext from '../hooks/useLocationContext'
import useNearbyCafes from '../hooks/useNearbyCafes'
import { adaptGoogleCafes } from '../utils/cafeAdapter'

function Explore() {

  const [searchParams, setSearchParams] = useSearchParams()

  // Search mode
  const searchedLocation = searchParams.get('location')
  const useLocation = searchParams.get('useLocation')

  const isLiveMode =
    searchedLocation === 'current' ||
    useLocation === 'true'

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

  // Global favorites state
  const { isFavorite, toggleFavorite } = useFavorites()

  // Global location state
  const {
    location,
    detectLocation,
    loading: locationLoading,
    error: locationError
  } = useLocationContext()

  // Only provide coordinates in live mode
  const latitude = isLiveMode
    ? location?.latitude
    : undefined

  const longitude = isLiveMode
    ? location?.longitude
    : undefined

  const hasCoordinates =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude)

  // Fetch real nearby cafes
  const {
    data: nearbyCafes = [],
    isLoading,
    isError,
    isFetching,
    error,
    refetch
  } = useNearbyCafes(
    latitude,
    longitude,
    5000
  )

  // Transform Google's response
  const liveCafes = adaptGoogleCafes(
    nearbyCafes,
    latitude,
    longitude
  )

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

  // Enable live discovery
  const handleUseCurrentLocation = async () => {

    const detectedLocation = await detectLocation()

    if (detectedLocation) {
      setSearchParams((previousParams) => {
        const params = new URLSearchParams(previousParams)

        params.set('location', 'current')
        params.delete('useLocation')
        params.delete('mood')

        return params
      })
    }
  }

  // Search live cafes using name and address
  const searchTerm = search.trim().toLowerCase()

  const filteredLiveCafes = liveCafes.filter(
    (cafe) =>
      cafe.name.toLowerCase().includes(searchTerm) ||
      cafe.address.toLowerCase().includes(searchTerm)
  )

  // Sort live cafes by distance
  if (sortBy === 'distance') {
    filteredLiveCafes.sort(
      (a, b) =>
        (a.distance ?? Infinity) -
        (b.distance ?? Infinity)
    )
  }

  // Choose between real and sample data
  const filteredCafes = isLiveMode
    ? filteredLiveCafes
    : filterCafes(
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
          {(isLiveMode || searchedLocation) && (

            <div className="flex items-center gap-2 text-sm text-espresso/70 mb-5">

              <MapPin
                size={17}
                className="text-caramel"
              />

              {isLiveMode
                ? location?.displayName || 'Location not detected'
                : searchedLocation}

            </div>

          )}

          {/* Enable Live Discovery */}
          {!isLiveMode && (

            <div className="mb-5">

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locationLoading}
                className="flex items-center gap-2 text-sm font-medium text-caramel hover:text-espresso transition-colors disabled:opacity-50"
              >

                {locationLoading ? (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                ) : (
                  <MapPin size={18} />
                )}

                {locationLoading
                  ? 'Detecting your location...'
                  : 'Discover cafés near me'}

              </button>

              <p className="text-xs text-espresso/50 mt-2">
                Your coordinates will be sent to our location
                and café discovery services.
              </p>

              {locationError && (
                <p className="text-sm text-red-600 mt-2">
                  {locationError}
                </p>
              )}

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
              placeholder={
                isLiveMode
                  ? 'Search nearby cafés or addresses...'
                  : 'Search cafés, places or vibes...'
              }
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

          {isLiveMode
            ? showFilters
              ? 'Hide search information'
              : 'Show search information'
            : showFilters
              ? 'Hide filters'
              : 'Show filters'}

        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Filters Sidebar */}
          <div
            id="explore-filters"
            className={`w-full lg:w-64 shrink-0 ${
              showFilters ? 'block' : 'hidden lg:block'
            }`}
          >

            {isLiveMode ? (

              <div className="bg-white border border-latte rounded-2xl p-5">

                <h3 className="font-heading text-xl mb-3">
                  Live discovery
                </h3>

                <p className="text-sm text-espresso/60 mb-4">
                  Discover real cafés within 5 km of your
                  current location.
                </p>

                <div className="flex items-center gap-2 text-sm mb-5">

                  <MapPin
                    size={16}
                    className="text-caramel shrink-0"
                  />

                  <span>
                    {location?.displayName || 'Location unavailable'}
                  </span>

                </div>

                <div className="border-t border-latte pt-4">

                  <p className="text-sm font-medium mb-2">
                    More filters coming soon
                  </p>

                  <p className="text-xs text-espresso/50 leading-relaxed">
                    Rating, budget and mood filters are
                    currently available for sample cafés only.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetFilters()

                    setSearchParams((previousParams) => {
                      const params = new URLSearchParams(previousParams)

                      params.delete('location')
                      params.delete('useLocation')
                      params.delete('mood')

                      return params
                    })
                  }}
                  className="mt-5 text-sm text-caramel font-medium hover:text-espresso transition-colors"
                >
                  Explore sample cafés instead
                </button>

              </div>

            ) : (

              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={resetFilters}
              />

            )}

          </div>

          {/* Search Results */}
          <section className="flex-1 min-w-0 w-full">

            {/* Results Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

              <div>

                <h2 className="font-heading text-2xl">

                  {isLiveMode && !hasCoordinates
                    ? 'Select your location'
                    : isLiveMode && isLoading
                      ? 'Discovering cafés...'
                      : isLiveMode && isError
                        ? 'Discovery unavailable'
                        : `${filteredCafes.length} ${
                            filteredCafes.length === 1
                              ? 'café found'
                              : 'cafés found'
                          }`}

                </h2>

                <p className="text-xs text-espresso/50 mt-1">

                  {isLiveMode
                    ? 'Live discovery · Within 5 km'
                    : 'Sample data · Illustrative cafés'}

                </p>

                {!isLiveMode && searchedLocation && (
                  <p className="text-xs text-espresso/50 mt-1">
                    Live city search is coming soon.
                  </p>
                )}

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
                  value={
                    isLiveMode && sortBy !== 'distance'
                      ? 'recommended'
                      : sortBy
                  }
                  onChange={(event) =>
                    setSortBy(event.target.value)
                  }
                  className="bg-white border border-latte rounded-lg px-3 py-2.5 text-sm outline-none cursor-pointer"
                >

                  <option value="recommended">
                    {isLiveMode
                      ? 'Default order'
                      : 'Recommended'}
                  </option>

                  <option value="distance">
                    Nearest first
                  </option>

                  {!isLiveMode && (
                    <>

                      <option value="rating">
                        Highest rated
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

                    </>
                  )}

                </select>

              </div>

            </div>

            {/* Google Maps Attribution */}
            {isLiveMode && nearbyCafes.length > 0 && (

              <div className="mb-4">

                <span className="text-sm font-medium text-[#5F6368]">
                  Google Maps
                </span>

              </div>

            )}

            {/* Cafe Results */}
            {isLiveMode && !hasCoordinates ? (

              /* Location Required State */
              <div className="bg-white border border-latte rounded-2xl py-16 px-6 text-center">

                <MapPin
                  size={40}
                  className="mx-auto text-caramel mb-5"
                />

                <h3 className="font-heading text-3xl mb-3">
                  Where are you exploring?
                </h3>

                <p className="text-espresso/60 mb-6">
                  Enable your location to discover nearby cafés.
                </p>

                {locationError && (

                  <p className="text-red-600 text-sm mb-4">
                    {locationError}
                  </p>

                )}

                <button
                  type="button"
                  disabled={locationLoading}
                  onClick={handleUseCurrentLocation}
                  className="bg-espresso text-ivory px-6 py-3 rounded-full hover:bg-caramel transition-colors disabled:opacity-50"
                >

                  {locationLoading
                    ? 'Detecting location...'
                    : 'Use current location'}

                </button>

                <p className="text-xs text-espresso/50 mt-4">
                  Your coordinates will be shared with our
                  location and café discovery services.
                </p>

              </div>

            ) : isLiveMode && isLoading ? (

              /* Loading State */
              <div
                role="status"
                className="bg-white border border-latte rounded-2xl py-20 px-6 text-center"
              >

                <LoaderCircle
                  size={40}
                  className="animate-spin text-caramel mx-auto mb-5"
                />

                <h3 className="font-heading text-3xl mb-3">
                  Finding your next favourite café...
                </h3>

                <p className="text-espresso/60">
                  Searching for cafés near your location.
                </p>

              </div>

            ) : isLiveMode && isError ? (

              /* Error State */
              <div
                role="alert"
                className="bg-white border border-latte rounded-2xl py-16 px-6 text-center"
              >

                <Coffee
                  size={40}
                  className="text-caramel mx-auto mb-5"
                />

                <h3 className="font-heading text-3xl mb-3">
                  Something went wrong
                </h3>

                <p className="text-espresso/60 mb-6">

                  {error?.message ||
                    'Unable to retrieve nearby cafés.'}

                </p>

                <button
                  type="button"
                  disabled={isFetching}
                  onClick={() => refetch()}
                  className="bg-espresso text-ivory px-6 py-3 rounded-full hover:bg-caramel transition-colors disabled:opacity-50"
                >

                  {isFetching
                    ? 'Retrying...'
                    : 'Try again'}

                </button>

              </div>

            ) : filteredCafes.length > 0 ? (

              /* Successful Results */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {filteredCafes.map((cafe) => (

                  <CafeCard
                    key={cafe.id}
                    cafe={cafe}
                    isFavorite={
                      !isLiveMode && isFavorite(cafe.id)
                    }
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

                  {isLiveMode
                    ? nearbyCafes.length === 0
                      ? 'No cafés were returned within your search radius.'
                      : 'No nearby cafés match your search. Try a different name or address.'
                    : "We couldn't find cafés matching your preferences. Try adjusting your search or filters."}

                </p>

                {(!isLiveMode || search) && (

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="bg-espresso text-ivory px-6 py-3 rounded-full hover:bg-caramel transition-colors"
                  >

                    {isLiveMode
                      ? 'Clear search'
                      : 'Clear all filters'}

                  </button>

                )}

              </div>

            )}

          </section>

        </div>

      </div>

    </div>
  )
}

export default Explore
