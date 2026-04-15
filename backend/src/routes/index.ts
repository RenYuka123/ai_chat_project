import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'
import healthRoutes from './health.js'
import chatRoutes from './chat.js'
import stockRoutes from './stock.js'
import portfolioRoutes from './portfolio.js'

const router: ExpressRouter = Router()

// 健康檢查路由
router.use(healthRoutes)

// 聊天 API 路由
router.use(chatRoutes)

// 股票 API 路由
router.use(stockRoutes)

// 投資組合 API 路由
router.use(portfolioRoutes)

export default router
