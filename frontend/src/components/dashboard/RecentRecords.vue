<template>
  <div class="recent-records">
    <div class="records-header">
      <h2 class="records-title">最近投資紀錄</h2>
      <a href="#" class="records-link">查看全部 →</a>
    </div>

    <div class="table-container">
      <table class="records-table">
        <thead>
          <tr>
            <th>日期</th>
            <th>標的</th>
            <th>類型</th>
            <th class="align-right">投入</th>
            <th class="align-right">市值</th>
            <th class="align-right">損益</th>
            <th class="align-right">報酬率</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="record in recentRecords" :key="record.id" class="record-row">
            <td>{{ formatDate(record.date) }}</td>
            <td>
              <div class="symbol">{{ record.symbol }}</div>
              <div class="name">{{ record.name }}</div>
            </td>
            <td>
              <span class="type-badge" :class="`type-${record.type}`">
                {{ getTypeLabel(record.type) }}
              </span>
            </td>
            <td class="align-right">{{ formatCurrency(record.amount) }}</td>
            <td class="align-right">{{ formatCurrency(record.currentValue) }}</td>
            <td class="align-right">
              <span
                :class="{ 'profit': record.profitLoss >= 0, 'loss': record.profitLoss < 0 }"
              >
                {{ record.profitLoss >= 0 ? '+' : '' }}{{ formatCurrency(record.profitLoss) }}
              </span>
            </td>
            <td class="align-right">
              <span
                :class="{ 'profit': record.profitLossRate >= 0, 'loss': record.profitLossRate < 0 }"
              >
                {{ record.profitLossRate >= 0 ? '↑' : '↓' }} {{ Math.abs(record.profitLossRate).toFixed(2) }}%
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { InvestmentRecord } from '@/types/investment'

interface Props {
  recentRecords: InvestmentRecord[]
}

defineProps<Props>()

const typeLabels: Record<string, string> = {
  stock: '個股',
  etf: 'ETF',
  fund: '基金',
  cash: '現金',
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-TW')
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
  }).format(value)
}

function getTypeLabel(type: string): string {
  return typeLabels[type] || type
}
</script>

<style scoped>
.recent-records {
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}

.records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.records-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.records-link {
  color: #667eea;
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
  transition: color 0.3s ease;
}

.records-link:hover {
  color: #764ba2;
}

.table-container {
  overflow-x: auto;
}

.records-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.records-table thead {
  background-color: #f8f9fa;
}

.records-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #666;
  border-bottom: 2px solid #e0e0e0;
}

.records-table td {
  padding: 12px;
  border-bottom: 1px solid #e0e0e0;
  color: #333;
}

.record-row:hover {
  background-color: #f8f9fa;
}

.align-right {
  text-align: right;
}

.symbol {
  font-weight: 600;
  color: #333;
}

.name {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.type-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: white;
}

.type-stock {
  background-color: #667eea;
}

.type-etf {
  background-color: #f093fb;
}

.type-fund {
  background-color: #84fab0;
  color: #333;
}

.type-cash {
  background-color: #ffd89b;
  color: #333;
}

.profit {
  color: #27ae60;
  font-weight: 600;
}

.loss {
  color: #e74c3c;
  font-weight: 600;
}
</style>
