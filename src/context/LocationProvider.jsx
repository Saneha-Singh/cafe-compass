
import { LocationContext } from './LocationContext'
import useGeolocation from '../hooks/useGeolocation'

export default function LocationProvider({ children }) {
  const {
    location,
    loading,
    error,
    detectLocation
  } = useGeolocation()

  return (
    <LocationContext.Provider
      value={{
        location,
        loading,
        error,
        detectLocation
      }}
    >
      {children}
    </LocationContext.Provider>
  )
}
