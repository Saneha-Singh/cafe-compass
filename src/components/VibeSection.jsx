
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

import vibeImage from '../assets/vibe-cafe.jpg'

function VibeSection() {
  return (
    <section className="py-20 md:py-28 bg-ivory">

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >

            <img
              src={vibeImage}
              alt="A peaceful moment inside a cozy café"
              loading="lazy"
              className="w-full h-[350px] md:h-[500px] object-cover rounded-3xl"
            />

            <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg">

              <div className="flex items-center gap-3">

                <div className="bg-latte rounded-full p-3">
                  <Sparkles
                    size={23}
                    className="text-espresso"
                  />
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    Made for your mood
                  </p>

                  <p className="text-xs text-espresso/60 mt-1">
                    Every coffee moment is different.
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-5">
              A little more you
            </p>

            <h2 className="font-heading text-4xl md:text-6xl leading-tight mb-6">
              Your mood.
              <br />
              Your coffee.
              <br />
              <span className="italic text-caramel">
                Your place.
              </span>
            </h2>

            <p className="text-espresso/65 leading-relaxed mb-6">
              Some days call for a quiet corner and a good
              book. Others deserve laughter, conversations
              and endless cups of coffee.
            </p>

            <p className="text-espresso/65 leading-relaxed mb-8">
              Tell us a little about yourself, and we'll
              help you discover cafés that match your vibe.
            </p>

            <Link
              to="/find-my-vibe"
              className="inline-flex items-center gap-3 bg-espresso text-ivory px-7 py-4 rounded-full hover:bg-caramel transition-colors"
            >
              Find my vibe
              <ArrowRight size={19} />
            </Link>

            <p className="text-xs text-espresso/50 mt-4">
              Personalized discovery · Coming soon
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  )
}

export default VibeSection
