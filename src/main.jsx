
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

import FavoritesProvider from './context/FavoritesProvider'
import LocationProvider from './context/LocationProvider.jsx'

import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(

  <StrictMode>

    <BrowserRouter>

      <MotionConfig reducedMotion="user">

        <FavoritesProvider>

          <LocationProvider>
            <App />
          </LocationProvider>

        </FavoritesProvider>

      </MotionConfig>

    </BrowserRouter>

  </StrictMode>

)
