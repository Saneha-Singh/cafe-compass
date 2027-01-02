
export function getRandomCafe(cafes, excludeId = null) {

  if (!Array.isArray(cafes) || cafes.length === 0) {
    return null
  }

  const availableCafes = cafes.filter(
    (cafe) => cafe.id !== excludeId
  )

  const pool = availableCafes.length > 0
    ? availableCafes
    : cafes

  const randomIndex = Math.floor(
    Math.random() * pool.length
  )

  return pool[randomIndex]
}
