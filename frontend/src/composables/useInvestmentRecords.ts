import { ref, computed } from 'vue'
import type { InvestmentRecord } from '@/types/investment'
import {
  getAllRecords,
  addInvestmentRecord,
  updateInvestmentRecord,
  deleteInvestmentRecord,
} from '@/api/investment'

export interface RecordFilter {
  type?: 'stock' | 'etf' | 'fund' | 'cash'
  searchText?: string
  sortBy?: 'date' | 'profitLoss' | 'amount'
}

/**
 * 投資記錄管理 Composable
 */
export function useInvestmentRecords() {
  const records = ref<InvestmentRecord[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const filter = ref<RecordFilter>({})

  const typeLabels: Record<string, string> = {
    stock: '個股',
    etf: 'ETF',
    fund: '基金',
    cash: '現金',
  }

  /**
   * 獲取所有投資紀錄
   */
  async function fetchRecords() {
    isLoading.value = true
    error.value = null

    try {
      records.value = await getAllRecords()
    } catch (err) {
      console.error('Failed to fetch records:', err)
      error.value = err instanceof Error ? err.message : 'Failed to load records'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 新增投資紀錄
   */
  async function addRecord(record: Omit<InvestmentRecord, 'id'>) {
    try {
      const newRecord = await addInvestmentRecord(record)
      records.value.unshift(newRecord)
      return newRecord
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to add record'
      throw err
    }
  }

  /**
   * 更新投資紀錄
   */
  async function updateRecord(id: string, updates: Partial<InvestmentRecord>) {
    try {
      const updated = await updateInvestmentRecord(id, updates)
      const index = records.value.findIndex((r) => r.id === id)
      if (index !== -1) {
        records.value[index] = updated
      }
      return updated
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update record'
      throw err
    }
  }

  /**
   * 刪除投資紀錄
   */
  async function deleteRecord(id: string) {
    try {
      await deleteInvestmentRecord(id)
      records.value = records.value.filter((r) => r.id !== id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to delete record'
      throw err
    }
  }

  /**
   * 過濾的記錄
   */
  const filteredRecords = computed(() => {
    let result = records.value

    // 按類型過濾
    if (filter.value.type) {
      result = result.filter((r) => r.type === filter.value.type)
    }

    // 按搜尋文本過濾
    if (filter.value.searchText) {
      const text = filter.value.searchText.toLowerCase()
      result = result.filter(
        (r) =>
          r.symbol.toLowerCase().includes(text) ||
          r.name.toLowerCase().includes(text) ||
          r.date.toLowerCase().includes(text),
      )
    }

    // 排序
    if (filter.value.sortBy === 'date') {
      result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else if (filter.value.sortBy === 'profitLoss') {
      result.sort((a, b) => b.profitLoss - a.profitLoss)
    } else if (filter.value.sortBy === 'amount') {
      result.sort((a, b) => b.amount - a.amount)
    }

    return result
  })

  /**
   * 統計信息
   */
  const statistics = computed(() => {
    const data = filteredRecords.value

    return {
      total: data.length,
      totalAmount: data.reduce((sum, r) => sum + r.amount, 0),
      totalValue: data.reduce((sum, r) => sum + r.currentValue, 0),
      totalProfitLoss: data.reduce((sum, r) => sum + r.profitLoss, 0),
      avgProfitLossRate:
        data.length > 0
          ? data.reduce((sum, r) => sum + r.profitLossRate, 0) / data.length
          : 0,
      byType: {
        stock: data.filter((r) => r.type === 'stock').length,
        etf: data.filter((r) => r.type === 'etf').length,
        fund: data.filter((r) => r.type === 'fund').length,
        cash: data.filter((r) => r.type === 'cash').length,
      },
    }
  })

  /**
   * 設置過濾條件
   */
  function setFilter(newFilter: Partial<RecordFilter>) {
    filter.value = { ...filter.value, ...newFilter }
  }

  /**
   * 清除過濾條件
   */
  function clearFilter() {
    filter.value = {}
  }

  /**
   * 獲取類型標籤
   */
  function getTypeLabel(type: string): string {
    return typeLabels[type] || type
  }

  return {
    // state
    records,
    isLoading,
    error,
    filter,

    // computed
    filteredRecords,
    statistics,

    // methods
    fetchRecords,
    addRecord,
    updateRecord,
    deleteRecord,
    setFilter,
    clearFilter,
    getTypeLabel,
  }
}
