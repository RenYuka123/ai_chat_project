import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const port = process.env.PORT || 3001

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
})

app.use(cors())
app.use(express.json())

app.get('/health', (_, res) => {
  res.json({ ok: true })
})

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body ?? {}

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'message is required' })
    }

    const completion = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: '你是一位專業投資分析助手，回答精簡、條列。',
        },
        {
          role: 'user',
          content: message,
        },
      ],
    })

    const reply  = completion.choices?.[0]?.message?.content || ''
    return res.json({ reply  })
  } catch (error) {
    console.error('chat error:', error)
    return res.status(500).json({ message: 'AI failed' })
  }
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})