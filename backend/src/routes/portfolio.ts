import type { Request, Response } from 'express'
import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'
import {
  calculatePortfolioStats,
  getRecentRecords,
  getDistribution,
  getRecordsByType,
  addInvestmentRecord,
  updateInvestmentRecord,
  deleteInvestmentRecord,
  getAllRecords,
  getRecordById,
} from '../services/investmentService.js'

const router: ExpressRouter = Router()

/**
 * GET /api/portfolio/stats - 獲取投資組合統計
 */
router.get('/api/portfolio/stats', async (_req: Request, res: Response) => {
  try {
    const stats = await calculatePortfolioStats()
    res.json({
      data: stats,
      message: 'Portfolio stats retrieved successfully',
    })
  } catch (error) {
    console.error('portfolio stats error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch portfolio stats',
    })
  }
})

/**
 * GET /api/portfolio/distribution - 獲取投資分布
 */
router.get('/api/portfolio/distribution', async (_req: Request, res: Response) => {
  try {
    const distribution = await getDistribution()
    res.json({
      data: distribution,
      message: 'Investment distribution retrieved successfully',
    })
  } catch (error) {
    console.error('distribution error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch distribution',
    })
  }
})

/**
 * GET /api/portfolio/records/recent - 獲取最近投資紀錄
 * Query: limit (default: 5)
 */
router.get('/api/portfolio/records/recent', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5
    const records = await getRecentRecords(Math.min(limit, 100)) // 最多100筆
    res.json({
      data: records,
      message: 'Recent records retrieved successfully',
    })
  } catch (error) {
    console.error('recent records error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch recent records',
    })
  }
})

/**
 * GET /api/portfolio/records/type/:type - 獲取特定類型的投資紀錄
 */
router.get('/api/portfolio/records/type/:type', async (req: Request, res: Response) => {
  try {
    const type = req.params.type as string | undefined
    const validTypes = ['stock', 'etf', 'fund', 'cash']

    if (!type || !validTypes.includes(type)) {
      return res.status(400).json({
        error: `Invalid type. Must be one of: ${validTypes.join(', ')}`,
      })
    }

    const records = await getRecordsByType(type)
    res.json({
      data: records,
      message: `Records of type '${type}' retrieved successfully`,
    })
  } catch (error) {
    console.error('records by type error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch records by type',
    })
  }
})

/**
 * POST /api/portfolio/records - 新增投資紀錄
 */
router.post('/api/portfolio/records', async (req: Request, res: Response) => {
  try {
    const { date, symbol, name, type, amount, currentValue, quantity, avgCost, currentPrice } =
      req.body

    // 驗證必填欄位
    if (!date || !symbol || !name || !type || !amount || currentValue === undefined) {
      return res.status(400).json({
        error: 'Missing required fields: date, symbol, name, type, amount, currentValue',
      })
    }

    // 驗證類型
    const validTypes = ['stock', 'etf', 'fund', 'cash']
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        error: `Invalid type. Must be one of: ${validTypes.join(', ')}`,
      })
    }

    // 計算損益
    const profitLoss = currentValue - amount
    const profitLossRate = (profitLoss / amount) * 100

    const newRecord = await addInvestmentRecord({
      date,
      symbol,
      name,
      type,
      amount,
      currentValue,
      profitLoss,
      profitLossRate,
      quantity,
      avgCost,
      currentPrice,
    })

    res.status(201).json({
      data: newRecord,
      message: 'Investment record added successfully',
    })
  } catch (error) {
    console.error('add record error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to add investment record',
    })
  }
})

/**
 * GET /api/portfolio/records - 獲取所有投資紀錄
 */
router.get('/api/portfolio/records', async (_req: Request, res: Response) => {
  try {
    const records = await getAllRecords()
    res.json({
      data: records,
      message: 'All records retrieved successfully',
    })
  } catch (error) {
    console.error('get all records error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch records',
    })
  }
})

/**
 * PUT /api/portfolio/records/:id - 更新投資紀錄
 */
router.put('/api/portfolio/records/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string
    const { date, symbol, name, type, amount, currentValue, quantity, avgCost, currentPrice } =
      req.body

    if (!id) {
      return res.status(400).json({
        error: 'Record ID is required',
      })
    }

    // 驗證類型
    const validTypes = ['stock', 'etf', 'fund', 'cash']
    if (type && !validTypes.includes(type)) {
      return res.status(400).json({
        error: `Invalid type. Must be one of: ${validTypes.join(', ')}`,
      })
    }

    // 構建更新數據
    const updateData: Record<string, any> = {
      date,
      symbol,
      name,
      type,
      amount,
      currentValue,
      quantity,
      avgCost,
      currentPrice,
    }

    // 移除未定義的值
    Object.keys(updateData).forEach((key) => updateData[key] === undefined && delete updateData[key])

    // 如果 amount 或 currentValue 更新了，重新計算損益
    if (updateData.amount !== undefined || updateData.currentValue !== undefined) {
      const existingRecord = await getRecordById(id)
      if (!existingRecord) {
        return res.status(404).json({
          error: 'Record not found',
        })
      }

      const finalAmount = updateData.amount ?? existingRecord.amount
      const finalCurrentValue = updateData.currentValue ?? existingRecord.currentValue
      updateData.profitLoss = finalCurrentValue - finalAmount
      updateData.profitLossRate = finalAmount > 0 ? (updateData.profitLoss / finalAmount) * 100 : 0
    }

    const updatedRecord = await updateInvestmentRecord(id, updateData)

    if (!updatedRecord) {
      return res.status(404).json({
        error: 'Record not found',
      })
    }

    res.json({
      data: updatedRecord,
      message: 'Investment record updated successfully',
    })
  } catch (error) {
    console.error('update record error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to update investment record',
    })
  }
})

/**
 * DELETE /api/portfolio/records/:id - 刪除投資紀錄
 */
router.delete('/api/portfolio/records/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string

    if (!id) {
      return res.status(400).json({
        error: 'Record ID is required',
      })
    }

    const success = await deleteInvestmentRecord(id)

    if (!success) {
      return res.status(404).json({
        error: 'Record not found',
      })
    }

    res.json({
      message: 'Investment record deleted successfully',
    })
  } catch (error) {
    console.error('delete record error:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to delete investment record',
    })
  }
})

export default router
