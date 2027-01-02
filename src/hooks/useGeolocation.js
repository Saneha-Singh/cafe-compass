
import { useState, useCallback, useRef } from 'react'
import { reverseGeocode } from '../services/geocodingService'

function getCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(
        new Error('Geolocation is not supported by your browser.')
      )
      return
    }

    navigator.geolocation.getCurrentPosition(
      resolve,
      reject,
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    )
  })
}

export default function useGeolocation() {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const pendingRequest = useRef(null)

  const detectLocation = useCallback(() => {
    if (pendingRequest.current) {
      return pendingRequest.current
    }

    setLoading(true)
    setError(null)

    const request = (async () => {
      try {
        const position = await getCoordinates()

        const coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        }

        let address

        try {
          address = await reverseGeocode(
            coordinates.latitude,
            coordinates.longitude
          )
        } catch {
          address = {
            city: '',
            state: '',
            country: '',
            locality: '',
            displayName: 'Current location'
          }
        }

        const completeLocation = {
          ...coordinates,
          ...address
        }

        setLocation(completeLocation)

        return completeLocation

      } catch (err) {
        switch (err.code) {
          case 1:
            setError(
              'Location permission denied. Please allow location access.'
            )
            break

          case 2:
            setError('Your location is currently unavailable.')
            break

          case 3:
            setError('Location request timed out. Please try again.')
            break

          default:
            setError(err.message || 'Unable to detect location.')
        }

        return null

      } finally {
        setLoading(false)
        pendingRequest.current = null
      }
    })()

    pendingRequest.current = request

    return request
  }, [])

  return {
    location,
    loading,
    error,
    detectLocation
  }
}
