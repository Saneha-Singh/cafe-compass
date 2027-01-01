
import { Link } from 'react-router-dom'
import { Shuffle, Sparkles, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

function SurpriseSection() {

  return (
    <section className="bg-latte/60 py-20 md:py-24 relative overflow-hidden">

      {/* Decorative Elements */}
      <Sparkles
        aria-hidden="true"
        size={160}
        className="absolute -top-8 -right-8 text-caramel/10 pointer-events-none"
      />

      <Shuffle
        aria-hidden="true"
        size={150}
        className="absolute -bottom-8 -left-8 text-caramel/10 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto px-6 text-center"
      >

        <div className="bg-ivory w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">

          <Shuffle
            size={28}
            className="text-caramel"
          />

        </div>

        <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          A little spontaneity
        </p>

        <h2 className="font-heading text-4xl md:text-6xl mb-6">
          Leave it up to coffee.
        </h2>

        <p className="text-espresso/65 leading-relaxed max-w-lg mx-auto mb-8">
          Can't decide where to go? Let us surprise you
          with a little coffee adventure. Your next
          favourite place might be one click away.
        </p>

        <Link
          to="/surprise"
          className="inline-flex items-center gap-3 bg-espresso text-ivory px-8 py-4 rounded-full hover:bg-caramel transition-colors"
        >

          <Sparkles size={19} />
          Surprise me
          <ArrowRight size={19} />

        </Link>

      </motion.div>

    </section>
  )
}

export default SurpriseSection
