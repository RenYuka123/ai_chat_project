<template>
  <div class="pie-chart-container">
    <div class="chart-title">投資分布</div>
    <svg class="pie-chart" viewBox="0 0 200 200">
      <circle
        v-for="(segment, index) in pieSegments"
        :key="index"
        cx="100"
        cy="100"
        r="80"
        :fill="segment.color"
        :stroke="segment.color"
        :stroke-width="160"
        :stroke-dasharray="`${segment.circumference} ${circumference}`"
        :stroke-dashoffset="-segment.offset"
        class="pie-segment"
      />
    </svg>

    <div class="legend">
      <div
        v-for="(item, index) in distribution"
        :key="index"
        class="legend-item"
      >
        <div
          class="legend-color"
          :style="{ backgroundColor: colors[index] }"
        ></div>
        <div class="legend-content">
          <div class="legend-label">{{ item.label }}</div>
          <div class="legend-details">
            {{ formatCurrency(item.value) }} ({{ item.rate.toFixed(1) }}%)
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InvestmentDistribution } from '@/types/investment'

interface Props {
  distribution: InvestmentDistribution[]
}

const props = defineProps<Props>()

const colors = ['#667eea', '#f093fb', '#84fab0', '#ffd89b']

const { distribution } = props

const circumference = computed(() => 2 * Math.PI * 80)

const pieSegments = computed(() => {
  let offset = 0
  return distribution.map((item: InvestmentDistribution, index: number) => {
    const ratio = item.rate / 100
    const arcLength = ratio * circumference.value
    const currentOffset = offset
    offset += arcLength
    return {
      circumference: arcLength,
      offset: currentOffset,
      color: colors[index % colors.length],
    }
  })
})

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
  }).format(value)
}
</script>

<style scoped>
.pie-chart-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}

.chart-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

.pie-chart {
  width: 100%;
  max-width: 200px;
  margin: 0 auto 20px;
  display: block;
}

.pie-segment {
  transition: opacity 0.3s ease;
}

.pie-segment:hover {
  opacity: 0.8;
}

.legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  flex-shrink: 0;
}

.legend-content {
  flex: 1;
}

.legend-label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.legend-details {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}
</style>
