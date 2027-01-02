
import { useContext } from 'react'
import { LocationContext } from '../context/LocationContext'

export default function useLocationContext() {
  const context = useContext(LocationContext)

  if (!context) {
    throw new Error(
      'useLocationContext must be used within LocationProvider'
    )
  }

  return context
}
