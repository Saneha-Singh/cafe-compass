
import {
  MapPin,
  LocateFixed,
  LoaderCircle,
  AlertCircle
} from 'lucide-react'

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import useLocationContext from '../hooks/useLocationContext'

export default function LocationBanner() {
  const {
    location,
    loading,
    error,
    detectLocation
  } = useLocationContext()

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="bg-latte/40 border border-latte rounded-3xl p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

          <div className="flex items-start gap-4">
            <div className="bg-ivory rounded-2xl p-4 shrink-0">
              <MapPin size={28} className="text-caramel" />
            </div>

            <div aria-live="polite">
              <p className="text-xs uppercase tracking-widest text-caramel font-semibold mb-2">
                {location
                  ? 'Your current location'
                  : 'Discover locally'}
              </p>

              <h2 className="text-2xl md:text-3xl text-espresso mb-2">
                {location
                  ? location.displayName
                  : 'Find cafés near you'}
              </h2>

              <p className="text-espresso/60 text-sm">
                {location
                  ? 'Your next favourite café awaits.'
                  : 'Enable your location to discover nearby cafés.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            <button
              onClick={detectLocation}
              disabled={loading}
              className="border border-espresso/20 text-espresso rounded-full px-5 py-3 flex items-center justify-center gap-2 hover:bg-ivory transition-colors disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                  Detecting...
                </>
              ) : (
                <>
                  <LocateFixed size={18} />
                  {location
                    ? 'Refresh location'
                    : 'Use my location'}
                </>
              )}
            </button>

            {location && (
              <Link
                to="/explore?location=current"
                className="bg-espresso text-ivory rounded-full px-5 py-3 hover:bg-caramel transition-colors"
              >
                Explore cafés
              </Link>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs text-espresso/60">
          Location coordinates are shared with BigDataCloud
          to identify your city when you request location access.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-3 bg-red-50 text-red-700 rounded-xl p-4 text-sm"
          >
            <AlertCircle size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </motion.div>
    </section>
  )
}
