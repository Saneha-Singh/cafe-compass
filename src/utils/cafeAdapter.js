
import { calculateDistance } from './distance.js'

export function adaptGoogleCafe(
  place,
  userLatitude,
  userLongitude
) {
  const latitude = place.location?.latitude
  const longitude = place.location?.longitude

  const distance = calculateDistance(
    userLatitude,
    userLongitude,
    latitude,
    longitude
  )

  return {
    id: place.id,

    name: place.displayName?.text || 'Unnamed Cafe',

    address: place.formattedAddress || 'Address unavailable',

    latitude,
    longitude,

    distance:
      distance === null
        ? null
        : Number(distance.toFixed(2)),

    rating: null,

    price: null,

    image: null,

    moods: [],

    description: null,

    googleMapsUri: place.googleMapsUri || null,

    attributions: place.attributions || [],

    source: 'google'
  }
}

export function adaptGoogleCafes(
  places,
  userLatitude,
  userLongitude
) {
  return places.map(place =>
    adaptGoogleCafe(
      place,
      userLatitude,
      userLongitude
    )
  )
}
