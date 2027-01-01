
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Coffee, Heart, Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Explore', path: '/explore' },
  { name: 'Find My Vibe', path: '/find-my-vibe' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-latte">

      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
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
                `text-sm font-medium transition-colors
                ${isActive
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

          <Link
            to="/favorites"
            aria-label="Favorites"
            className="hover:text-caramel transition-colors"
          >
            <Heart size={22} />
          </Link>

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
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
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

          <Link
            to="/favorites"
            onClick={() => setIsMenuOpen(false)}
          >
            Favorites
          </Link>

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
