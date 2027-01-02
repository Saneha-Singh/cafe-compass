
export const defaultFilters = {
  mood: 'all',
  rating: 0,
  priceLevel: 'all',
  distance: 20,
  openNow: false
}

export function filterCafes(cafes, search, filters, sortBy) {

  const searchTerm = search.trim().toLowerCase()

  const filteredCafes = cafes.filter((cafe) => {

    // Search by name, category, address or tags
    const matchesSearch =
      cafe.name.toLowerCase().includes(searchTerm) ||
      cafe.category.toLowerCase().includes(searchTerm) ||
      cafe.address.toLowerCase().includes(searchTerm) ||
      cafe.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm)
      )

    // Mood filter
    const matchesMood =
      filters.mood === 'all' ||
      cafe.moods.includes(filters.mood)

    // Rating filter
    const matchesRating =
      cafe.rating >= filters.rating

    // Budget filter
    const matchesPrice =
      filters.priceLevel === 'all' ||
      cafe.priceLevel === Number(filters.priceLevel)

    // Distance filter
    const matchesDistance =
      cafe.distance <= filters.distance

    // Opening status filter
    const matchesOpen =
      !filters.openNow || cafe.isOpen

    return (
      matchesSearch &&
      matchesMood &&
      matchesRating &&
      matchesPrice &&
      matchesDistance &&
      matchesOpen
    )
  })

  // Sort the filtered results
  switch (sortBy) {

    case 'rating':
      return filteredCafes.sort(
        (a, b) => b.rating - a.rating
      )

    case 'distance':
      return filteredCafes.sort(
        (a, b) => a.distance - b.distance
      )

    case 'price-low':
      return filteredCafes.sort(
        (a, b) => a.priceLevel - b.priceLevel
      )

    case 'price-high':
      return filteredCafes.sort(
        (a, b) => b.priceLevel - a.priceLevel
      )

    case 'popular':
      return filteredCafes.sort(
        (a, b) => b.reviewCount - a.reviewCount
      )

    default:
      return filteredCafes
  }
}
