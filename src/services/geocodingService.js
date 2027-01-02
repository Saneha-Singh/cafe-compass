
const BASE_URL =
  'https://api.bigdatacloud.net/data/reverse-geocode-client'

export async function reverseGeocode(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en'
  })

  const response = await fetch(
    `${BASE_URL}?${params}`,
    {
      signal: AbortSignal.timeout(10000)
    }
  )

  if (!response.ok) {
    throw new Error('Unable to retrieve location name.')
  }

  const data = await response.json()

  const city = data.city || data.locality || ''
  const state = data.principalSubdivision || ''
  const country = data.countryName || ''

  const displayName =
    [...new Set([city, state].filter(Boolean))].join(', ') ||
    country ||
    'Current location'

  return {
    city,
    state,
    country,
    locality: data.locality || '',
    displayName
  }
}
