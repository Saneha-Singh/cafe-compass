
import { Link } from 'react-router-dom'

import {
  Coffee,
  Code2,
  Heart,
  ArrowUpRight
} from 'lucide-react'

const footerGroups = [
  {
    title: 'Discover',
    links: [
      { name: 'Home', path: '/' },
      { name: 'Explore cafés', path: '/explore' },
      { name: 'Surprise me', path: '/surprise' }
    ]
  },
  {
    title: 'Personalize',
    links: [
      { name: 'Find my vibe', path: '/find-my-vibe' },
      { name: 'My favorites', path: '/favorites' }
    ]
  },
  {
    title: 'Account',
    links: [
      { name: 'Sign in', path: '/login' }
    ]
  }
]

function Footer() {

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-ivory">

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8">

        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">

            <Link
              to="/"
              className="inline-flex items-center gap-2 mb-5"
            >

              <Coffee size={30} />

              <span className="font-heading text-2xl font-bold">
                café compass
                <span className="text-caramel">.</span>
              </span>

            </Link>

            <p className="text-ivory/60 text-sm leading-relaxed max-w-xs mb-6">
              Helping you find your little corner of
              happiness, one café at a time.
            </p>

            <a
              href="https://github.com/Saneha-Singh/cafe-compass"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-latte hover:text-white transition-colors"
            >

              <Code2 size={19} />
              View project on GitHub
              <ArrowUpRight size={15} />

            </a>

          </div>

          {/* Footer Navigation */}
          {footerGroups.map((group) => (

            <div key={group.title}>

              <h3 className="font-body font-semibold text-sm mb-5">
                {group.title}
              </h3>

              <div className="flex flex-col gap-4">

                {group.links.map((link) => (

                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm text-ivory/60 hover:text-ivory transition-colors"
                  >
                    {link.name}
                  </Link>

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ivory/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-ivory/50">
            © {currentYear} Café Compass.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-ivory/60">

            Made with

            <Heart
              size={14}
              className="fill-caramel text-caramel"
            />

            for coffee lovers.

          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
