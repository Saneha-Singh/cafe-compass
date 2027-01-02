
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api'

export async function fetchNearbyCafes(
  latitude,
  longitude,
  radius = 5000,
  signal
) {
  const response = await fetch(
    `${API_BASE_URL}/cafes/nearby`,
    {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        latitude,
        longitude,
        radius
      }),

      signal
    }
  )

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(
      data.error || 'Failed to fetch nearby cafes.'
    )
  }

  return data.cafes || []
}
