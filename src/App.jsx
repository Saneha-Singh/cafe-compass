
import { Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Explore from './pages/Explore'
import Favorites from './pages/Favorites'
import CafeDetails from './pages/CafeDetails'
import Surprise from './pages/Surprise'
import NotFound from './pages/NotFound'

function ComingSoon({ title }) {

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">

      <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
        Coming soon
      </p>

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
          path="favorites"
          element={<Favorites />}
        />

        <Route
          path="surprise"
          element={<Surprise />}
        />

        <Route
          path="find-my-vibe"
          element={<ComingSoon title="Find My Vibe" />}
        />

        <Route
          path="login"
          element={<ComingSoon title="Welcome Back" />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Route>

    </Routes>
  )
}

export default App
