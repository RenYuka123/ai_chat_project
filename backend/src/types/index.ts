export interface ChatRequest {
  message: string
}

export interface ChatResponse {
  reply: string
}

export interface StockData {
  date: string
  volume: string
  open: string
  high: string
  low: string
  close: string
}

export interface InvestmentRecord {
  id: string
  date: string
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
}

export interface InvestmentDistribution {
  type: 'stock' | 'etf' | 'fund' | 'cash'
  label: string
  value: number
  rate: number
  count: number
}

export interface DashboardSummary {
  totalInvested: number
  totalValue: number
  totalProfitLoss: number
  totalProfitLossRate: number
  dailyChange: number
  dailyChangeRate: number
}

export interface PortfolioStats {
  summary: DashboardSummary
  distribution: InvestmentDistribution[]
  recentRecords: InvestmentRecord[]
}

export interface ApiResponse<T> {
  data?: T
  message: string
  error?: string
}
