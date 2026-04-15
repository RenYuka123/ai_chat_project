import type { Request, Response } from 'express'
import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'

const router: ExpressRouter = Router()

router.get('/health', (_req: Request, res: Response) => {
  res.json({ ok: true })
})

export default router
