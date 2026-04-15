<template>
  <div class="summary-cards">
    <!-- 累積投入卡片 -->
    <div class="card card--invested">
      <div class="card__label">累積投入</div>
      <div class="card__value">{{ formatCurrency(totalInvested) }}</div>
      <div class="card__icon">💰</div>
    </div>

    <!-- 當前市值卡片 -->
    <div class="card card--value">
      <div class="card__label">當前市值</div>
      <div class="card__value">{{ formatCurrency(totalValue) }}</div>
      <div class="card__icon">📈</div>
    </div>

    <!-- 總損益卡片 -->
    <div class="card" :class="{ 'card--profit': isProfitable, 'card--loss': !isProfitable }">
      <div class="card__label">總損益</div>
      <div class="card__value" :class="{ 'value--positive': isProfitable, 'value--negative': !isProfitable }">
        {{ isProfitable ? '+' : '' }}{{ formatCurrency(totalProfitLoss) }}
      </div>
      <div class="card__rate" :class="{ 'rate--positive': isProfitable, 'rate--negative': !isProfitable }">
        {{ isProfitable ? '↑' : '↓' }} {{ Math.abs(totalProfitLossRate).toFixed(2) }}%
      </div>
      <div class="card__icon">{{ isProfitable ? '🎯' : '⚠️' }}</div>
    </div>

    <!-- 今日變化卡片 -->
    <div class="card" :class="{ 'card--daily-positive': isDailyPositive, 'card--daily-negative': !isDailyPositive }">
      <div class="card__label">今日變化</div>
      <div class="card__value" :class="{ 'value--positive': isDailyPositive, 'value--negative': !isDailyPositive }">
        {{ isDailyPositive ? '+' : '' }}{{ formatCurrency(dailyChange) }}
      </div>
      <div class="card__rate" :class="{ 'rate--positive': isDailyPositive, 'rate--negative': !isDailyPositive }">
        {{ isDailyPositive ? '↑' : '↓' }} {{ Math.abs(dailyChangeRate).toFixed(2) }}%
      </div>
      <div class="card__icon">{{ isDailyPositive ? '📊' : '📉' }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  totalInvested: number
  totalValue: number
  totalProfitLoss: number
  totalProfitLossRate: number
  dailyChange: number
  dailyChangeRate: number
  isProfitable: boolean
  isDailyPositive: boolean
}

defineProps<Props>()

/**
 * 格式化貨幣顯示
 */
function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
  }).format(value)
}
</script>

<style scoped>
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  position: relative;
  padding: 20px;
  border-radius: 12px;
  background: white;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
  overflow: hidden;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.card--invested {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.card--value {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
}

.card--profit {
  background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
  border: none;
}

.card--loss {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
  border: none;
}

.card--daily-positive {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  border: none;
}

.card--daily-negative {
  background: linear-gradient(135deg, #ffb3ba 0%, #ffdfba 100%);
  border: none;
}

.card__icon {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 24px;
  opacity: 0.8;
}

.card__label {
  font-size: 12px;
  font-weight: 600;
  opacity: 0.85;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.card__value {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 6px;
}

.value--positive {
  color: #2ecc71;
}

.value--negative {
  color: #e74c3c;
}

.card__rate {
  font-size: 12px;
  font-weight: 600;
  opacity: 0.8;
}

.rate--positive {
  color: #27ae60;
}

.rate--negative {
  color: #c0392b;
}
</style>
