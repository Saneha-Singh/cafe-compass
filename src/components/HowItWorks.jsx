
import {
  MapPin,
  SlidersHorizontal,
  Coffee
} from 'lucide-react'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    icon: MapPin,
    title: 'Discover',
    description:
      'Explore cafés and uncover beautiful coffee spots worth visiting.'
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Personalize',
    description:
      'Filter by your mood, budget and preferences to find your perfect match.'
  },
  {
    number: '03',
    icon: Coffee,
    title: 'Sip & Enjoy',
    description:
      'Save the places you love and make every coffee outing a little more special.'
  }
]

function HowItWorks() {

  return (
    <section className="bg-ivory py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
            Simple by design
          </p>

          <h2 className="font-heading text-4xl md:text-5xl mb-5">
            Good coffee is three steps away.
          </h2>

          <p className="text-espresso/60">
            Less searching. More sipping.
          </p>

        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {steps.map((step, index) => {

            const Icon = step.icon

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15
                }}
                className="relative bg-white border border-latte/60 rounded-3xl p-8 text-center"
              >

                <span className="absolute top-5 right-6 font-heading text-4xl text-latte">
                  {step.number}
                </span>

                <div className="bg-latte/60 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">

                  <Icon
                    size={30}
                    className="text-espresso"
                  />

                </div>

                <h3 className="font-heading text-2xl mb-4">
                  {step.title}
                </h3>

                <p className="text-espresso/60 text-sm leading-relaxed">
                  {step.description}
                </p>

              </motion.div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default HowItWorks
