
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

import FavoritesProvider from './context/FavoritesProvider'
import LocationProvider from './context/LocationProvider.jsx'

import App from './App.jsx'
import './index.css'

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      gcTime: 0,
      retry: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false
    }
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <LocationProvider>
          <FavoritesProvider>
            <MotionConfig reducedMotion="user">
              <App />
            </MotionConfig>
          </FavoritesProvider>
        </LocationProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)