
const BASE_URL =
  'https://places.googleapis.com/v1/places:searchNearby'

export async function searchNearbyCafes(
  latitude,
  longitude,
  radius = 5000
) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY

  if (!apiKey) {
    throw new Error('Google Places API key is missing.')
  }

  const response = await fetch(BASE_URL, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',

      'X-Goog-Api-Key': apiKey,

      'X-Goog-FieldMask': [
        'places.id',
        'places.displayName',
        'places.formattedAddress',
        'places.location',
        'places.googleMapsUri',
        'places.attributions'
      ].join(',')
    },

    body: JSON.stringify({
      includedTypes: ['cafe'],

      maxResultCount: 10,

      rankPreference: 'DISTANCE',

      locationRestriction: {
        circle: {
          center: {
            latitude,
            longitude
          },
          radius
        }
      }
    }),

    signal: AbortSignal.timeout(15000)
  })

  const data = await response.json()

  if (!response.ok) {
    console.error(
      'Google Places error:',
      response.status,
      data.error?.message
    )

    throw new Error('Unable to retrieve nearby cafes.')
  }

  return data.places || []
}
