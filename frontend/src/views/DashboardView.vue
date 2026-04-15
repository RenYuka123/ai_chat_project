<template>
  <div class="dashboard-view">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-content">
        <div>
          <h1 class="header-title">投資儀表板</h1>
          <p class="header-date">{{ currentDate }}</p>
        </div>
        <button class="refresh-btn" @click="handleRefresh" :disabled="isLoading">
          🔄 {{ isLoading ? '更新中...' : '刷新' }}
        </button>
      </div>
    </header>

    <!-- Loading State -->
    <div v-if="isLoading && !stats" class="loading-container">
      <div class="spinner"></div>
      <p>正在加載您的投資數據...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <p>❌ {{ error }}</p>
      <button @click="handleRefresh">重新嘗試</button>
    </div>

    <!-- Dashboard Content -->
    <div v-else class="dashboard-content">
      <!-- Core Data Cards -->
      <SummaryCards
        :total-invested="totalInvested"
        :total-value="totalValue"
        :total-profit-loss="totalProfitLoss"
        :total-profit-loss-rate="totalProfitLossRate"
        :daily-change="dailyChange"
        :daily-change-rate="dailyChangeRate"
        :is-profitable="isProfitable"
        :is-daily-positive="isDailyPositive"
      />

      <!-- Middle Section: Chart + Actions -->
      <div class="dashboard-grid">
        <InvestmentPieChart :distribution="distribution" />
        <QuickActions />
      </div>

      <!-- Recent Records -->
      <RecentRecords :recent-records="recentRecords" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import SummaryCards from '@/components/dashboard/SummaryCards.vue'
import InvestmentPieChart from '@/components/dashboard/InvestmentPieChart.vue'
import QuickActions from '@/components/dashboard/QuickActions.vue'
import RecentRecords from '@/components/dashboard/RecentRecords.vue'
import { useDashboard } from '@/composables/useDashboard'

const {
  stats,
  isLoading,
  error,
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
  fetchPortfolioStats,
  refresh,
} = useDashboard()

/**
 * 當前日期格式化
 */
const currentDate = computed(() => {
  const today = new Date()
  return today.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
})

/**
 * 初始化載入數據
 */
onMounted(async () => {
  await fetchPortfolioStats()
})

/**
 * 手動刷新
 */
async function handleRefresh() {
  await refresh()
}
</script>

<style scoped>
.dashboard-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* Header */
.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  font-size: 28px;
  font-weight: bold;
  margin: 0;
}

.header-date {
  font-size: 14px;
  opacity: 0.9;
  margin: 4px 0 0 0;
}

.refresh-btn {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.refresh-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Main Content */
.dashboard-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

/* Loading State */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  color: white;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Error State */
.error-container {
  max-width: 1200px;
  margin: 24px auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
  border-left: 4px solid #e74c3c;
  text-align: center;
}

.error-container p {
  color: #e74c3c;
  font-size: 16px;
  margin-bottom: 16px;
}

.error-container button {
  padding: 10px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.error-container button:hover {
  background: #c0392b;
}

/* Grid Layout */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-content {
    padding: 16px;
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .header-title {
    font-size: 24px;
  }
}
</style>
