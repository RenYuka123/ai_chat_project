import type { Request, Response } from 'express'
import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'
import { sendChatMessage } from '../services/chatService.js'

const router: ExpressRouter = Router()

router.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const result = await sendChatMessage(req.body)
    res.json(result)
  } catch (error) {
    console.error('chat error:', error)
    const message = error instanceof Error ? error.message : 'AI failed'
    res.status(500).json({ error: message })
  }
})

export default router
