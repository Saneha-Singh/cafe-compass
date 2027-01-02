
function toRadians(degrees) {
  return degrees * (Math.PI / 180)
}

export function calculateDistance(
  lat1,
  lon1,
  lat2,
  lon2
) {
  if (![lat1, lon1, lat2, lon2].every(Number.isFinite)) {
    return null
  }

  const R = 6371

  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
    Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) ** 2

  const c = 2 * Math.atan2(
    Math.sqrt(a),
    Math.sqrt(Math.max(0, 1 - a))
  )

  return R * c
}
