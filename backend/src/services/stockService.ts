import type { StockData } from '../types/index.js'

export async function getStockData(symbol: string): Promise<StockData> {
  if (!symbol) {
    throw new Error('symbol is required')
  }

  const today = new Date()
  const dateStr = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}01`

  const url = `https://www.twse.com.tw/exchangeReport/STOCK_DAY?response=json&date=${dateStr}&stockNo=${symbol}`

  const response = await fetch(url)
  const data = await response.json()

  if (!data?.data || data.data.length === 0) {
    throw new Error('No data found')
  }

  // 取最新一筆
  const latest = data.data[data.data.length - 1]

  const stockData: StockData = {
    date: latest[0],
    volume: latest[1],
    open: latest[3],
    high: latest[4],
    low: latest[5],
    close: latest[6],
  }

  return stockData
}
