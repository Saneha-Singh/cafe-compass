
import express from 'express'
import { searchNearbyCafes } from '../services/placesService.js'

const router = express.Router()

router.post('/nearby', async (req, res) => {
  try {
    const {
      latitude,
      longitude,
      radius = 5000
    } = req.body || {}

    // Validate coordinates
    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({
        success: false,
        error: 'Invalid geographical coordinates.'
      })
    }

    // Validate radius
    if (
      !Number.isFinite(radius) ||
      radius < 100 ||
      radius > 20000
    ) {
      return res.status(400).json({
        success: false,
        error: 'Radius must be between 100 and 20000 metres.'
      })
    }

    // Retrieve cafes from Google
    const cafes = await searchNearbyCafes(
      latitude,
      longitude,
      radius
    )

    // Send response to frontend
    res.json({
      success: true,
      count: cafes.length,
      cafes
    })

  } catch (error) {
    console.error(error.message)

    res.status(502).json({
      success: false,
      error: 'Unable to fetch nearby cafes.'
    })
  }
})

export default router
