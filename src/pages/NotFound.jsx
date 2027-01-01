
import { Link } from 'react-router-dom'
import { Coffee, ArrowLeft, Compass } from 'lucide-react'
import { motion } from 'framer-motion'

function NotFound() {

  return (
    <section className="min-h-[75vh] bg-ivory flex items-center justify-center px-6 py-16">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl text-center"
      >

        <div className="relative mb-6">

          <span className="font-heading text-[110px] md:text-[160px] leading-none text-latte">
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">

            <Coffee
              size={55}
              className="text-caramel"
            />

          </div>

        </div>

        <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          A little lost?
        </p>

        <h1 className="font-heading text-4xl md:text-5xl mb-5">
          Looks like we spilled the coffee.
        </h1>

        <p className="text-espresso/60 leading-relaxed mb-8">
          The page you're looking for doesn't exist or
          may have been moved. But there's still plenty
          of good coffee waiting to be discovered.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-espresso text-ivory px-6 py-3.5 rounded-full hover:bg-caramel transition-colors"
          >

            <ArrowLeft size={18} />
            Back to home

          </Link>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 border border-espresso/20 px-6 py-3.5 rounded-full hover:bg-latte/40 transition-colors"
          >

            <Compass size={18} />
            Explore cafés

          </Link>

        </div>

      </motion.div>

    </section>
  )
}

export default NotFound
