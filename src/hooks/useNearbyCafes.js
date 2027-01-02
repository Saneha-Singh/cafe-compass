
import { useQuery } from '@tanstack/react-query'
import { fetchNearbyCafes } from '../services/cafeService.js'

export default function useNearbyCafes(
  latitude,
  longitude,
  radius = 5000
) {
  return useQuery({
    queryKey: [
      'nearbyCafes',
      latitude,
      longitude,
      radius
    ],

    queryFn: ({ signal }) =>
      fetchNearbyCafes(
        latitude,
        longitude,
        radius,
        signal
      ),

    enabled:
      Number.isFinite(latitude) &&
      Number.isFinite(longitude) &&
      latitude >= -90 &&
      latitude <= 90 &&
      longitude >= -180 &&
      longitude <= 180 &&
      Number.isFinite(radius) &&
      radius >= 100 &&
      radius <= 20000
  })
}
