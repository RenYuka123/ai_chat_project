import type { Request, Response } from 'express'
import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'
import { getStockData } from '../services/stockService.js'

const router: ExpressRouter = Router()

router.get('/api/stock', async (req: Request, res: Response) => {
  try {
    const { symbol } = req.query

    if (!symbol || typeof symbol !== 'string') {
      return res.status(400).json({ error: 'symbol is required and must be a string' })
    }

    const result = await getStockData(symbol)
    res.json(result)
  } catch (error) {
    console.error('stock error:', error)
    const message = error instanceof Error ? error.message : 'Failed to fetch stock data'
    res.status(500).json({ error: message })
  }
})

export default router
