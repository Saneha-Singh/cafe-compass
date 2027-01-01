
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Laptop,
  Heart,
  Camera,
  Trees,
  BookOpen,
  Users,
  ArrowUpRight
} from 'lucide-react'

import workImage from '../assets/moods/work.jpg'
import dateImage from '../assets/moods/date.jpg'
import aestheticImage from '../assets/moods/aesthetic.jpg'
import outdoorImage from '../assets/moods/outdoor.jpg'
import aloneImage from '../assets/moods/alone.jpg'
import hangoutImage from '../assets/moods/hangout.jpg'

const moods = [
  {
    id: 'work',
    name: 'Work & Study',
    description: 'Focus, coffee and Wi-Fi',
    image: workImage,
    icon: Laptop
  },
  {
    id: 'date',
    name: 'Coffee Date',
    description: 'A little romance',
    image: dateImage,
    icon: Heart
  },
  {
    id: 'aesthetic',
    name: 'Aesthetic',
    description: 'Picture-perfect places',
    image: aestheticImage,
    icon: Camera
  },
  {
    id: 'outdoor',
    name: 'Outdoor',
    description: 'Fresh air and fresh coffee',
    image: outdoorImage,
    icon: Trees
  },
  {
    id: 'alone',
    name: 'Me Time',
    description: 'Peaceful little corners',
    image: aloneImage,
    icon: BookOpen
  },
  {
    id: 'hangout',
    name: 'Hangout',
    description: 'Better with friends',
    image: hangoutImage,
    icon: Users
  }
]

function MoodCategories() {
  return (
    <section
      id="discover"
      className="max-w-7xl mx-auto px-6 lg:px-12 py-20 scroll-mt-20"
    >

      {/* Section Heading */}
      <div className="text-center mb-12">

        <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          Find your kind of place
        </p>

        <h2 className="font-heading text-4xl md:text-5xl mb-4">
          What's your mood today?
        </h2>

        <p className="text-espresso/60">
          There's a perfect café for every kind of day.
        </p>

      </div>

      {/* Mood Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

        {moods.map((mood, index) => {
          const Icon = mood.icon

          return (
            <motion.div
              key={mood.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08
              }}
            >

              <Link
                to={`/explore?mood=${mood.id}`}
                className="group relative block h-64 rounded-2xl overflow-hidden"
              >

                <img
                  src={mood.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                  <Icon size={20} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="absolute top-5 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <div className="absolute bottom-5 left-4 right-3 text-white">

                  <h3 className="font-heading text-xl mb-1">
                    {mood.name}
                  </h3>

                  <p className="text-white/75 text-xs">
                    {mood.description}
                  </p>

                </div>

              </Link>

            </motion.div>
          )
        })}

      </div>

    </section>
  )
}

export default MoodCategories
