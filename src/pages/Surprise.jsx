
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Shuffle,
  Sparkles,
  ArrowRight,
  Coffee
} from 'lucide-react'

import {
  motion,
  AnimatePresence
} from 'framer-motion'

import { cafes } from '../data/cafes'
import { getRandomCafe } from '../utils/randomCafe'
import { useFavorites } from '../hooks/useFavorites'
import CafeCard from '../components/CafeCard'

function Surprise() {

  const [selectedCafe, setSelectedCafe] = useState(
    () => getRandomCafe(cafes)
  )

  const { isFavorite, toggleFavorite } = useFavorites()

  const handleSurprise = () => {

    setSelectedCafe((previousCafe) =>
      getRandomCafe(cafes, previousCafe?.id)
    )

  }

  return (
    <section className="min-h-screen bg-ivory py-16 md:py-24">

      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Heading */}
        <div className="w-20 h-20 rounded-full bg-latte flex items-center justify-center mx-auto mb-6">

          <Sparkles
            size={35}
            className="text-caramel"
          />

        </div>

        <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          A little spontaneity
        </p>

        <h1 className="font-heading text-5xl md:text-7xl mb-6">
          Let coffee decide.
        </h1>

        <p className="text-espresso/60 max-w-xl mx-auto leading-relaxed mb-12">
          Sometimes the best memories happen without a plan.
          Discover a randomly selected café and give yourself
          a little adventure.
        </p>

        {selectedCafe ? (

          <>

            <p className="text-sm font-medium text-caramel mb-5">
              Today's little discovery
            </p>

            {/* Animated Cafe Card */}
            <div className="max-w-sm mx-auto text-left">

              <AnimatePresence mode="wait">

                <motion.div
                  key={selectedCafe.id}
                  initial={{
                    opacity: 0,
                    y: 20,
                    scale: 0.96
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                    scale: 0.96
                  }}
                  transition={{ duration: 0.25 }}
                >

                  <CafeCard
                    cafe={selectedCafe}
                    isFavorite={isFavorite(selectedCafe.id)}
                    onToggleFavorite={toggleFavorite}
                  />

                </motion.div>

              </AnimatePresence>

            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

              <button
                type="button"
                onClick={handleSurprise}
                disabled={cafes.length < 2}
                className="inline-flex items-center justify-center gap-3 bg-espresso text-ivory px-7 py-4 rounded-full hover:bg-caramel transition-colors disabled:opacity-50"
              >

                <Shuffle size={19} />
                Try another café

              </button>

              <Link
                to={`/cafe/${selectedCafe.id}`}
                className="inline-flex items-center gap-3 border border-espresso/20 px-7 py-4 rounded-full hover:bg-latte/40 transition-colors"
              >

                Explore this café
                <ArrowRight size={19} />

              </Link>

            </div>

            <p className="text-xs text-espresso/50 mt-8">
              Random discovery · Currently using sample cafés
            </p>

          </>

        ) : (

          <div className="py-12">

            <Coffee
              size={50}
              className="mx-auto text-caramel mb-5"
            />

            <h2 className="font-heading text-3xl mb-4">
              Nothing brewing yet.
            </h2>

            <p className="text-espresso/60 mb-6">
              No cafés are currently available.
            </p>

            <Link
              to="/explore"
              className="text-caramel font-medium"
            >
              Back to explore
            </Link>

          </div>

        )}

      </div>

    </section>
  )
}

export default Surprise
