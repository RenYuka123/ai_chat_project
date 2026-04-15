import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { initializeOpenAIClient } from './config/openai.js'
import { connectToDatabase } from './config/mongodb.js'
import routes from './routes/index.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3001

// Initialize OpenAI client
initializeOpenAIClient()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/', routes)

// Start server with database connection
async function start() {
  try {
    // 連接到 MongoDB
    await connectToDatabase()

    app.listen(port, () => {
      console.log(`✅ Server running at http://localhost:${port}`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

start()