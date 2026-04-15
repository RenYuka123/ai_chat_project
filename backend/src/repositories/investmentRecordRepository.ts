import { InvestmentRecord } from '../models/investmentRecord.js'
import type { InvestmentRecordDocument } from '../models/investmentRecord.js'
import type { InvestmentRecord as IInvestmentRecord } from '../types/index.js'

/**
 * 投資記錄數據存儲庫
 */
export class InvestmentRecordRepository {
  /**
   * 創建新投資記錄
   */
  async create(data: Omit<IInvestmentRecord, 'id'>): Promise<IInvestmentRecord> {
    try {
      const record = new InvestmentRecord(data)
      await record.save()
      return this.documentToRecord(record)
    } catch (error) {
      console.error('Failed to create investment record:', error)
      throw error
    }
  }

  /**
   * 獲取所有投資記錄
   */
  async findAll(): Promise<IInvestmentRecord[]> {
    try {
      const records = await InvestmentRecord.find().sort({ date: -1 }).exec()
      return records.map((record) => this.documentToRecord(record))
    } catch (error) {
      console.error('Failed to fetch all records:', error)
      throw error
    }
  }

  /**
   * 獲取最近的投資記錄
   */
  async findRecent(limit: number = 5): Promise<IInvestmentRecord[]> {
    try {
      const records = await InvestmentRecord.find()
        .sort({ date: -1 })
        .limit(Math.min(limit, 100))
        .exec()
      return records.map((record) => this.documentToRecord(record))
    } catch (error) {
      console.error('Failed to fetch recent records:', error)
      throw error
    }
  }

  /**
   * 根據類型獲取投資記錄
   */
  async findByType(type: string): Promise<IInvestmentRecord[]> {
    try {
      const records = await InvestmentRecord.find({ type })
        .sort({ date: -1 })
        .exec()
      return records.map((record) => this.documentToRecord(record))
    } catch (error) {
      console.error(`Failed to fetch records by type ${type}:`, error)
      throw error
    }
  }

  /**
   * 根據 ID 獲取投資記錄
   */
  async findById(id: string): Promise<IInvestmentRecord | null> {
    try {
      const record = await InvestmentRecord.findById(id).exec()
      return record ? this.documentToRecord(record) : null
    } catch (error) {
      console.error(`Failed to fetch record by id ${id}:`, error)
      throw error
    }
  }

  /**
   * 更新投資記錄
   */
  async update(id: string, data: Partial<IInvestmentRecord>): Promise<IInvestmentRecord | null> {
    try {
      const record = await InvestmentRecord.findByIdAndUpdate(id, data, { new: true }).exec()
      return record ? this.documentToRecord(record) : null
    } catch (error) {
      console.error(`Failed to update record ${id}:`, error)
      throw error
    }
  }

  /**
   * 刪除投資記錄
   */
  async delete(id: string): Promise<boolean> {
    try {
      const result = await InvestmentRecord.findByIdAndDelete(id).exec()
      return !!result
    } catch (error) {
      console.error(`Failed to delete record ${id}:`, error)
      throw error
    }
  }

  /**
   * 獲取統計數據
   */
  async getStats(): Promise<{
    totalRecords: number
    byType: Record<string, number>
    totalInvested: number
    totalValue: number
  }> {
    try {
      const records = await InvestmentRecord.find().exec()

      const stats = {
        totalRecords: records.length,
        byType: {
          stock: 0,
          etf: 0,
          fund: 0,
          cash: 0,
        },
        totalInvested: 0,
        totalValue: 0,
      }

      records.forEach((record) => {
        stats.byType[record.type as keyof typeof stats.byType]++
        stats.totalInvested += record.amount
        stats.totalValue += record.currentValue
      })

      return stats
    } catch (error) {
      console.error('Failed to get stats:', error)
      throw error
    }
  }

  /**
   * 刪除所有記錄（僅用於測試）
   */
  async deleteAll(): Promise<void> {
    try {
      await InvestmentRecord.deleteMany({}).exec()
      console.log('✓ 已清除所有投資記錄')
    } catch (error) {
      console.error('Failed to delete all records:', error)
      throw error
    }
  }

  /**
   * 將 Mongoose Document 轉換為業務層類型
   */
  private documentToRecord(doc: InvestmentRecordDocument): IInvestmentRecord {
    // 轉換日期格式
    let dateStr: string
    if (doc.date) {
      const isoString = doc.date.toISOString()
      dateStr = isoString.split('T')[0]!
    } else {
      const isoString = new Date().toISOString()
      dateStr = isoString.split('T')[0]!
    }

    // 構建基礎對象
    const record: IInvestmentRecord = {
      id: doc._id.toString(),
      date: dateStr,
      symbol: doc.symbol,
      name: doc.name,
      type: doc.type,
      amount: doc.amount,
      currentValue: doc.currentValue,
      profitLoss: doc.profitLoss,
      profitLossRate: doc.profitLossRate,
    }

    // 添加可選屬性（僅當存在時）
    if (doc.quantity !== undefined) {
      record.quantity = doc.quantity
    }
    if (doc.avgCost !== undefined) {
      record.avgCost = doc.avgCost
    }
    if (doc.currentPrice !== undefined) {
      record.currentPrice = doc.currentPrice
    }

    return record
  }
}

export const investmentRecordRepository = new InvestmentRecordRepository()
