import type {
  InvestmentRecord,
  InvestmentDistribution,
  DashboardSummary,
  PortfolioStats,
} from '../types/index.js'
import { investmentRecordRepository } from '../repositories/investmentRecordRepository.js'

/**
 * 計算投資組合統計
 */
export async function calculatePortfolioStats(): Promise<PortfolioStats> {
  const records = await investmentRecordRepository.findAll()

  // 計算總數
  const totalInvested = records.reduce((sum, record) => sum + record.amount, 0)
  const totalValue = records.reduce((sum, record) => sum + record.currentValue, 0)
  const totalProfitLoss = records.reduce((sum, record) => sum + record.profitLoss, 0)
  const totalProfitLossRate = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0

  // 計算今日變化（演示用，實際應該基於時間變化）
  const dailyChange = 2150
  const dailyChangeRate = (dailyChange / totalValue) * 100

  const summary: DashboardSummary = {
    totalInvested,
    totalValue,
    totalProfitLoss,
    totalProfitLossRate,
    dailyChange,
    dailyChangeRate,
  }

  // 計算投資分布
  const distribution = calculateDistribution(records)

  // 最近記錄
  const recentRecords = await investmentRecordRepository.findRecent(10)

  return {
    summary,
    distribution,
    recentRecords,
  }
}

/**
 * 計算投資分布
 */
function calculateDistribution(records: InvestmentRecord[]): InvestmentDistribution[] {
  const distribution: Record<string, { value: number; count: number }> = {
    stock: { value: 0, count: 0 },
    etf: { value: 0, count: 0 },
    fund: { value: 0, count: 0 },
    cash: { value: 0, count: 0 },
  }

  records.forEach((record) => {
    const item = distribution[record.type]
    if (item) {
      item.value += record.currentValue
      item.count += 1
    }
  })

  const totalValue = Object.values(distribution).reduce((sum, item) => sum + item.value, 0)

  const typeLabels: Record<string, string> = {
    stock: '個股',
    etf: 'ETF',
    fund: '基金',
    cash: '現金',
  }

  return Object.entries(distribution).map(([type, data]) => {
    const label = typeLabels[type] || type
    return {
      type: type as 'stock' | 'etf' | 'fund' | 'cash',
      label,
      value: data.value,
      rate: totalValue > 0 ? (data.value / totalValue) * 100 : 0,
      count: data.count,
    }
  })
}

/**
 * 獲取最近投資記錄
 */
export async function getRecentRecords(limit: number = 5): Promise<InvestmentRecord[]> {
  return await investmentRecordRepository.findRecent(limit)
}

/**
 * 獲取投資分布
 */
export async function getDistribution(): Promise<InvestmentDistribution[]> {
  const records = await investmentRecordRepository.findAll()
  return calculateDistribution(records)
}

/**
 * 根據類型獲取投資記錄
 */
export async function getRecordsByType(type: string): Promise<InvestmentRecord[]> {
  return await investmentRecordRepository.findByType(type)
}

/**
 * 增加新投資記錄
 */
export async function addInvestmentRecord(
  record: Omit<InvestmentRecord, 'id'>,
): Promise<InvestmentRecord> {
  return await investmentRecordRepository.create(record)
}

/**
 * 更新投資記錄
 */
export async function updateInvestmentRecord(
  id: string,
  data: Partial<InvestmentRecord>,
): Promise<InvestmentRecord | null> {
  return await investmentRecordRepository.update(id, data)
}

/**
 * 刪除投資記錄
 */
export async function deleteInvestmentRecord(id: string): Promise<boolean> {
  return await investmentRecordRepository.delete(id)
}

/**
 * 獲取所有投資記錄
 */
export async function getAllRecords(): Promise<InvestmentRecord[]> {
  return await investmentRecordRepository.findAll()
}

/**
 * 根據 ID 獲取投資記錄
 */
export async function getRecordById(id: string): Promise<InvestmentRecord | null> {
  return await investmentRecordRepository.findById(id)
}
