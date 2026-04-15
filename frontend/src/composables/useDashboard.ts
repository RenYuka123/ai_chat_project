import { ref, computed } from 'vue'
import type { PortfolioStats } from '@/types/investment'
import { getPortfolioStats } from '@/api/investment'

/**
 * 儀表板業務邏輯 Composable
 */
export function useDashboard() {
  const stats = ref<PortfolioStats | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  /**
   * 獲取投資組合數據
   */
  async function fetchPortfolioStats() {
    isLoading.value = true
    error.value = null

    try {
      stats.value = await getPortfolioStats()
    } catch (err) {
      console.error('Failed to fetch portfolio stats:', err)
      error.value = err instanceof Error ? err.message : 'Failed to load dashboard data'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 計算總投入（多個來源的驗算）
   */
  const totalInvested = computed(() => stats.value?.summary.totalInvested ?? 0)

  /**
   * 計算當前市值
   */
  const totalValue = computed(() => stats.value?.summary.totalValue ?? 0)

  /**
   * 計算總損益
   */
  const totalProfitLoss = computed(() => stats.value?.summary.totalProfitLoss ?? 0)

  /**
   * 計算總損益率
   */
  const totalProfitLossRate = computed(() => stats.value?.summary.totalProfitLossRate ?? 0)

  /**
   * 今日變化
   */
  const dailyChange = computed(() => stats.value?.summary.dailyChange ?? 0)

  /**
   * 今日變化率
   */
  const dailyChangeRate = computed(() => stats.value?.summary.dailyChangeRate ?? 0)

  /**
   * 投資分布數據
   */
  const distribution = computed(() => stats.value?.distribution ?? [])

  /**
   * 最近紀錄
   */
  const recentRecords = computed(() => stats.value?.recentRecords ?? [])

  /**
   * 判斷損益是否為正
   */
  const isProfitable = computed(() => totalProfitLoss.value >= 0)

  /**
   * 判斷今日變化是否為正
   */
  const isDailyPositive = computed(() => dailyChange.value >= 0)

  /**
   * 刷新數據
   */
  async function refresh() {
    await fetchPortfolioStats()
  }

  return {
    // state
    stats,
    isLoading,
    error,

    // computed
    totalInvested,
    totalValue,
    totalProfitLoss,
    totalProfitLossRate,
    dailyChange,
    dailyChangeRate,
    distribution,
    recentRecords,
    isProfitable,
    isDailyPositive,

    // methods
    fetchPortfolioStats,
    refresh,
  }
}
