import mongoose from 'mongoose'
import type { Document } from 'mongoose'

interface InvestmentRecordDocument extends Document {
  date: Date
  symbol: string
  name: string
  type: 'stock' | 'etf' | 'fund' | 'cash'
  amount: number
  currentValue: number
  profitLoss: number
  profitLossRate: number
  quantity?: number
  avgCost?: number
  currentPrice?: number
  createdAt: Date
  updatedAt: Date
}

const investmentRecordSchema = new mongoose.Schema<InvestmentRecordDocument>(
  {
    date: {
      type: Date,
      required: true,
      index: true,
    },
    symbol: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['stock', 'etf', 'fund', 'cash'],
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currentValue: {
      type: Number,
      required: true,
      min: 0,
    },
    profitLoss: {
      type: Number,
      required: true,
    },
    profitLossRate: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      min: 0,
    },
    avgCost: {
      type: Number,
      min: 0,
    },
    currentPrice: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
    collection: 'investment_records',
  },
)

// 創建複合索引以提高查詢性能
investmentRecordSchema.index({ type: 1, date: -1 })
investmentRecordSchema.index({ symbol: 1, date: -1 })

export const InvestmentRecord =
  mongoose.models.InvestmentRecord ||
  mongoose.model<InvestmentRecordDocument>('InvestmentRecord', investmentRecordSchema)

export type { InvestmentRecordDocument }
