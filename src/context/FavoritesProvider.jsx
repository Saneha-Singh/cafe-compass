
import { useState, useEffect } from 'react'
import { FavoritesContext } from './FavoritesContext'

const STORAGE_KEY = 'cafe-compass-favorites'

// Read previously saved favorites
function getStoredFavorites() {
  try {
    const storedFavorites = localStorage.getItem(STORAGE_KEY)

    if (!storedFavorites) {
      return []
    }

    const parsedFavorites = JSON.parse(storedFavorites)

    if (!Array.isArray(parsedFavorites)) {
      return []
    }

    return [...new Set(
      parsedFavorites.filter((id) => typeof id === 'string')
    )]

  } catch (error) {
    console.error('Could not load favorites:', error)
    return []
  }
}

function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState(
    getStoredFavorites
  )

  // Save favorites whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      )
    } catch (error) {
      console.error('Could not save favorites:', error)
    }
  }, [favorites])

  // Add or remove a cafe
  const toggleFavorite = (cafeId) => {

    setFavorites((previousFavorites) => {

      if (previousFavorites.includes(cafeId)) {
        return previousFavorites.filter(
          (id) => id !== cafeId
        )
      }

      return [...previousFavorites, cafeId]
    })
  }

  // Check whether a cafe is saved
  const isFavorite = (cafeId) => {
    return favorites.includes(cafeId)
  }

  // Remove a specific cafe
  const removeFavorite = (cafeId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.filter((id) => id !== cafeId)
    )
  }

  // Remove all saved cafes
  const clearFavorites = () => {
    setFavorites([])
  }

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
    removeFavorite,
    clearFavorites,
    favoriteCount: favorites.length
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider
