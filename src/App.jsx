
import { Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Explore from './pages/Explore'
import Favorites from './pages/Favorites'
import CafeDetails from './pages/CafeDetails'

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

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="explore"
          element={<Explore />}
        />

        <Route
          path="cafe/:id"
          element={<CafeDetails />}
        />

        <Route
          path="find-my-vibe"
          element={<ComingSoon title="Find My Vibe" />}
        />

        <Route
          path="favorites"
          element={<Favorites />}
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
