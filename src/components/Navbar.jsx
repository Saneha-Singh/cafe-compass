
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Coffee, Heart, Menu, X } from 'lucide-react'

import { useFavorites } from '../hooks/useFavorites'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Explore', path: '/explore' },
  { name: 'Find My Vibe', path: '/find-my-vibe' },
  { name: 'Surprise Me', path: '/surprise' }
]

function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { favoriteCount } = useFavorites()

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-latte">

      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2"
        >

          <Coffee size={30} />

          <span className="font-heading text-2xl font-bold">
            café compass<span className="text-caramel">.</span>
          </span>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-caramel'
                    : 'text-espresso/70 hover:text-espresso'
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">

          {/* Favorites with Counter */}
          <NavLink
            to="/favorites"
            aria-label={`Favorites, ${favoriteCount} saved cafés`}
            className={({ isActive }) =>
              `relative hover:text-caramel transition-colors ${
                isActive ? 'text-caramel' : 'text-espresso'
              }`
            }
          >

            <Heart size={23} />

            {favoriteCount > 0 && (

              <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 bg-caramel text-white text-[10px] font-semibold rounded-full flex items-center justify-center">

                {favoriteCount > 99 ? '99+' : favoriteCount}

              </span>

            )}

          </NavLink>

          <Link
            to="/login"
            className="bg-espresso text-ivory px-6 py-2.5 rounded-full text-sm font-medium hover:bg-caramel transition-colors"
          >
            Sign in
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >

          {isMenuOpen
            ? <X size={26} />
            : <Menu size={26} />
          }

        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (

        <div
          id="mobile-menu"
          className="md:hidden bg-ivory border-t border-latte px-6 py-5 flex flex-col gap-5"
        >

          {navLinks.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? 'text-caramel' : 'text-espresso'
              }
            >
              {link.name}
            </NavLink>

          ))}

          <NavLink
            to="/favorites"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-between"
          >

            <span className="flex items-center gap-2">
              <Heart size={19} />
              Favorites
            </span>

            {favoriteCount > 0 && (

              <span className="bg-caramel text-white text-xs px-2.5 py-1 rounded-full">

                {favoriteCount}

              </span>

            )}

          </NavLink>

          <Link
            to="/login"
            onClick={() => setIsMenuOpen(false)}
            className="bg-espresso text-ivory rounded-full py-3 text-center"
          >
            Sign in
          </Link>

        </div>

      )}

    </header>
  )
}

export default Navbar
