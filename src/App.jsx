
import { Routes, Route, useSearchParams } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

// Temporary component for upcoming pages
function ComingSoon({ title }) {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">

      <h1 className="font-heading text-5xl mb-4">
        {title}
      </h1>

      <p className="text-espresso/60">
        Something exciting is brewing!
      </p>

    </section>
  )
}

// Temporary Explore page
function ExplorePreview() {
  const [searchParams] = useSearchParams()

  const location = searchParams.get('location')
  const useLocation = searchParams.get('useLocation')
  const mood = searchParams.get('mood')

  const moodNames = {
    work: 'Work & Study',
    date: 'Coffee Date',
    aesthetic: 'Aesthetic',
    outdoor: 'Outdoor',
    alone: 'Me Time',
    hangout: 'Hangout'
  }

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">

      <h1 className="font-heading text-5xl mb-4">
        Explore Cafés
      </h1>

      {/* Selected Mood */}
      {mood && (
        <p className="text-caramel mb-3">
          Selected mood: {moodNames[mood] || mood}
        </p>
      )}

      {/* Searched Location */}
      {location && (
        <p className="text-caramel mb-3">
          Searching for cafés in {location}
        </p>
      )}

      {/* Current Location */}
      {useLocation === 'true' && (
        <p className="text-caramel mb-3">
          Current location discovery coming soon.
        </p>
      )}

      <p className="text-espresso/60">
        Real café discovery is coming soon!
      </p>

    </section>
  )
}

// Application Routes
function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="explore"
          element={<ExplorePreview />}
        />

        <Route
          path="find-my-vibe"
          element={<ComingSoon title="Find My Vibe" />}
        />

        <Route
          path="favorites"
          element={<ComingSoon title="Your Favorites" />}
        />

        <Route
          path="login"
          element={<ComingSoon title="Welcome Back" />}
        />

        <Route
          path="*"
          element={<ComingSoon title="Page Not Found" />}
        />

      </Route>

    </Routes>
  )
}

export default App
