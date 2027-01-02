
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MapPin,
  Search,
  LocateFixed,
  ArrowDown,
  LoaderCircle
} from 'lucide-react'
import { motion } from 'framer-motion'
import useLocationContext from '../hooks/useLocationContext'

import heroImage from '../assets/hero-cafe.jpg'

function Hero() {
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  const {
    detectLocation,
    loading,
    error
  } = useLocationContext()

  // Manual location search
  const handleSearch = (event) => {
    event.preventDefault()

    if (!location.trim()) return

    navigate(
      `/explore?location=${encodeURIComponent(location.trim())}`
    )
  }

  // Detect user's current location
  const handleCurrentLocation = async () => {
    const detectedLocation = await detectLocation()

    if (detectedLocation) {
      navigate('/explore?location=current')
    }
  }

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center text-ivory"
      >

        <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-latte mb-6">
          Your coffee journey starts here
        </p>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl leading-tight mb-6">

          Life happens.

          <span className="block italic text-latte">
            Coffee helps.
          </span>

        </h1>

        <p className="text-base md:text-lg text-ivory/80 max-w-xl mx-auto leading-relaxed mb-10">
          Discover beautiful cafés that match your mood,
          your taste, and your lifestyle — wherever you are.
        </p>

        {/* Location Search */}
        <form
          onSubmit={handleSearch}
          className="max-w-xl mx-auto bg-white rounded-full flex items-center p-2 shadow-xl"
        >

          <MapPin
            size={22}
            className="text-caramel ml-3 shrink-0"
          />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Enter your city or location"
            aria-label="City or location"
            required
            className="flex-1 min-w-0 px-3 py-3 bg-transparent text-espresso outline-none text-sm md:text-base"
          />

          <button
            type="submit"
            aria-label="Search cafes"
            disabled={loading}
            className="bg-espresso text-white rounded-full p-4 hover:bg-caramel transition-colors disabled:opacity-50"
          >
            <Search size={21} />
          </button>

        </form>

        {/* Current Location Button */}
        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={loading}
          aria-describedby="location-disclosure"
          className="inline-flex items-center gap-2 mt-6 text-sm text-ivory/90 hover:text-white transition-colors disabled:opacity-60"
        >

          {loading ? (
            <>
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
              Detecting location...
            </>
          ) : (
            <>
              <LocateFixed size={17} />
              Use my current location
            </>
          )}

        </button>

        {/* Location Privacy Notice */}
        <p
          id="location-disclosure"
          className="text-xs text-white/70 mt-2"
        >
          Your coordinates are shared with BigDataCloud
          to identify your city when you use your current location.
        </p>

        {/* Location Error Message */}
        {error && (
          <p
            role="alert"
            className="text-sm text-red-200 mt-3"
          >
            {error}
          </p>
        )}

      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={() =>
          document.getElementById('discover')?.scrollIntoView({
            behavior: 'smooth'
          })
        }
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll to discover"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-white"
      >
        <ArrowDown size={25} />
      </motion.button>

    </section>
  )
}

export default Hero
