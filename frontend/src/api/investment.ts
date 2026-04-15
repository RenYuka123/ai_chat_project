import type { PortfolioStats, InvestmentRecord } from '@/types/investment'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

/**
 * 獲取投資組合統計數據
 */
export async function getPortfolioStats(): Promise<PortfolioStats> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/stats`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as PortfolioStats
  } catch (error) {
    console.error('Failed to fetch portfolio stats:', error)
    throw new Error('Failed to load portfolio data')
  }
}

/**
 * 獲取近期投資紀錄
 */
export async function getRecentRecords(limit: number = 10): Promise<InvestmentRecord[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records/recent?limit=${limit}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as InvestmentRecord[]
  } catch (error) {
    console.error('Failed to fetch recent records:', error)
    throw new Error('Failed to load recent records')
  }
}

/**
 * 根據類型獲取投資紀錄
 */
export async function getRecordsByType(type: string): Promise<InvestmentRecord[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records/type/${type}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as InvestmentRecord[]
  } catch (error) {
    console.error(`Failed to fetch records of type ${type}:`, error)
    throw new Error(`Failed to load ${type} records`)
  }
}

/**
 * 新增投資紀錄
 */
export async function addInvestmentRecord(
  record: Omit<InvestmentRecord, 'id'>,
): Promise<InvestmentRecord> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as InvestmentRecord
  } catch (error) {
    console.error('Failed to add investment record:', error)
    throw new Error('Failed to add investment record')
  }
}

/**
 * 獲取所有投資紀錄
 */
export async function getAllRecords(): Promise<InvestmentRecord[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as InvestmentRecord[]
  } catch (error) {
    console.error('Failed to fetch all records:', error)
    throw new Error('Failed to load all records')
  }
}

/**
 * 更新投資紀錄
 */
export async function updateInvestmentRecord(
  id: string,
  record: Partial<InvestmentRecord>,
): Promise<InvestmentRecord> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return result.data as InvestmentRecord
  } catch (error) {
    console.error('Failed to update investment record:', error)
    throw new Error('Failed to update investment record')
  }
}

/**
 * 刪除投資紀錄
 */
export async function deleteInvestmentRecord(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio/records/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error('Failed to delete investment record:', error)
    throw new Error('Failed to delete investment record')
  }
}
