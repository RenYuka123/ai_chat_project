/**
 * 投資紀錄型別定義
 */
export interface InvestmentRecord {
  id: string
  date: string
  symbol: string // 股票代號或 ETF 代號
  name: string // 名稱
  type: 'stock' | 'etf' | 'fund' | 'cash' // 投資類型
  amount: number // 投入金額
  currentValue: number // 當前市值
  profitLoss: number // 損益
  profitLossRate: number // 損益率 (%)
  quantity?: number // 股數
  avgCost?: number // 平均成本
  currentPrice?: number // 當前價格
}

/**
 * 儀表板數據總結
 */
export interface DashboardSummary {
  totalInvested: number // 累積投入
  totalValue: number // 當前市值
  totalProfitLoss: number // 總損益
  totalProfitLossRate: number // 總損益率 (%)
  dailyChange: number // 今日變化金額
  dailyChangeRate: number // 今日變化率 (%)
}

/**
 * 投資分布統計
 */
export interface InvestmentDistribution {
  type: 'stock' | 'etf' | 'fund' | 'cash'
  label: string
  value: number // 金額
  rate: number // 比例 (%)
  count: number // 持有數量
}

/**
 * 投資組合統計
 */
export interface PortfolioStats {
  summary: DashboardSummary
  distribution: InvestmentDistribution[]
  recentRecords: InvestmentRecord[]
}
