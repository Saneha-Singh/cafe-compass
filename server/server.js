
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import cafeRoutes from './routes/cafeRoutes.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
  })
)

app.use(express.json({ limit: '10kb' }))

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    error: 'Too many requests. Please try again later.'
  }
})

app.use('/api', apiLimiter)

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Cafe Compass backend is running!'
  })
})

// Cafe routes
app.use('/api/cafes', cafeRoutes)

// Start the server
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
