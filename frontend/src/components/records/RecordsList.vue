<template>
  <div class="records-list">
    <!-- Header with Stats -->
    <div class="list-header">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">總筆數</div>
          <div class="stat-value">{{ filteredRecords.length }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">累積投入</div>
          <div class="stat-value">$ {{ formatCurrency(totalAmount) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">當前市值</div>
          <div class="stat-value">$ {{ formatCurrency(totalValue) }}</div>
        </div>
        <div class="stat-card" :class="{ positive: totalProfitLoss >= 0 }">
          <div class="stat-label">總損益</div>
          <div class="stat-value">
            {{ totalProfitLoss >= 0 ? '+' : '' }}
            $ {{ formatCurrency(totalProfitLoss) }}
          </div>
        </div>
      </div>
    </div>

    <!-- Filter Section -->
    <div class="filter-section">
      <div class="filter-group">
        <input
          v-model="searchText"
          type="text"
          placeholder="搜尋代號、名稱或日期..."
          class="search-input"
        />
        <select v-model="selectedType" class="filter-select">
          <option value="">全部類型</option>
          <option value="stock">個股</option>
          <option value="etf">ETF</option>
          <option value="fund">基金</option>
          <option value="cash">現金</option>
        </select>
        <select v-model="selectedSort" class="filter-select">
          <option value="date">按日期排序</option>
          <option value="profitLoss">按損益排序</option>
          <option value="amount">按金額排序</option>
        </select>
      </div>
      <button v-if="filter.searchText || filter.type" @click="handleClearFilter" class="btn-clear">
        🔄 清除過濾
      </button>
    </div>

    <!-- Records Table -->
    <div class="table-container">
      <table class="records-table">
        <thead>
          <tr>
            <th>日期</th>
            <th>代號</th>
            <th>名稱</th>
            <th>類型</th>
            <th>投入金額</th>
            <th>當前市值</th>
            <th>損益</th>
            <th>損益率 (%)</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="record in localFilteredRecords" :key="record.id" class="record-row">
            <td class="date-cell">{{ record.date }}</td>
            <td class="symbol-cell">{{ record.symbol }}</td>
            <td class="name-cell">{{ record.name }}</td>
            <td class="type-cell">
              <span class="type-badge" :class="`type-${record.type}`">
                {{ getTypeLabel(record.type) }}
              </span>
            </td>
            <td class="amount-cell">$ {{ formatCurrency(record.amount) }}</td>
            <td class="value-cell">$ {{ formatCurrency(record.currentValue) }}</td>
            <td class="profit-cell" :class="{ positive: record.profitLoss >= 0 }">
              {{ record.profitLoss >= 0 ? '+' : '' }}$ {{ formatCurrency(record.profitLoss) }}
            </td>
            <td class="rate-cell" :class="{ positive: record.profitLossRate >= 0 }">
              {{ record.profitLossRate >= 0 ? '+' : '' }}{{ record.profitLossRate.toFixed(2) }}%
            </td>
            <td class="action-cell">
              <button
                @click="$emit('edit', record)"
                class="btn-action btn-edit"
                title="編輯"
              >
                ✏️
              </button>
              <button
                @click="$emit('delete', record.id)"
                class="btn-action btn-delete"
                title="刪除"
              >
                🗑️
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Empty State -->
      <div v-if="localFilteredRecords.length === 0" class="empty-state">
        <p>📊 暫無記錄</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { InvestmentRecord } from '@/types/investment'

const props = defineProps<{
  filteredRecords: InvestmentRecord[]
}>()

const emit = defineEmits<{
  edit: [record: InvestmentRecord]
  delete: [id: string]
}>()

const filter = ref({ searchText: '', type: '' })
const searchText = computed({
  get: () => filter.value.searchText,
  set: (value) => {
    filter.value.searchText = value
  },
})

const selectedType = computed({
  get: () => filter.value.type,
  set: (value) => {
    filter.value.type = value
  },
})

const selectedSort = computed({
  get: () => 'date',
  set: () => {},
})

// 計算統計數據
const totalAmount = computed(() =>
  props.filteredRecords.reduce((sum, r) => sum + r.amount, 0),
)

const totalValue = computed(() =>
  props.filteredRecords.reduce((sum, r) => sum + r.currentValue, 0),
)

const totalProfitLoss = computed(() =>
  props.filteredRecords.reduce((sum, r) => sum + r.profitLoss, 0),
)

// 應用本地搜尋和篩選
const localFilteredRecords = computed(() => {
  let result = props.filteredRecords

  // 按關鍵字搜尋
  if (searchText.value) {
    const text = searchText.value.toLowerCase()
    result = result.filter(
      (r) =>
        r.symbol.toLowerCase().includes(text) ||
        r.name.toLowerCase().includes(text) ||
        r.date.toLowerCase().includes(text),
    )
  }

  // 按類型篩選
  if (selectedType.value) {
    result = result.filter((r) => r.type === selectedType.value)
  }

  return result
})

function handleClearFilter() {
  filter.value = { searchText: '', type: '' }
}

function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function getTypeLabel(type: string): string {
  const typeLabels: Record<string, string> = {
    stock: '個股',
    etf: 'ETF',
    fund: '基金',
    cash: '現金',
  }
  return typeLabels[type] || type
}
</script>

<style scoped>
.records-list {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Header Stats */
.list-header {
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 16px;
  border-radius: 8px;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-card.positive {
  background: rgba(76, 175, 80, 0.2);
  border-color: rgba(76, 175, 80, 0.4);
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
}

/* Filter Section */
.filter-section {
  padding: 20px 24px;
  background: #f8f9fa;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  gap: 12px;
  flex: 1;
  min-width: 300px;
}

.search-input,
.filter-select {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.search-input {
  flex: 1;
  min-width: 150px;
}

.search-input:focus,
.filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn-clear {
  padding: 10px 16px;
  background: #ff9800;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-clear:hover {
  background: #f57c00;
  transform: scale(1.05);
}

/* Table */
.table-container {
  overflow-x: auto;
}

.records-table {
  width: 100%;
  border-collapse: collapse;
}

.records-table thead {
  background: #f5f5f5;
  border-bottom: 2px solid #e0e0e0;
}

.records-table th {
  padding: 16px 12px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.records-table td {
  padding: 14px 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.record-row:hover {
  background: #fafafa;
}

.date-cell {
  color: #999;
  font-weight: 500;
}

.symbol-cell {
  font-weight: 600;
  color: #667eea;
}

.type-cell {
  text-align: center;
}

.type-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.type-stock {
  background: #e3f2fd;
  color: #1976d2;
}

.type-etf {
  background: #f3e5f5;
  color: #7b1fa2;
}

.type-fund {
  background: #e8f5e9;
  color: #388e3c;
}

.type-cash {
  background: #fff3e0;
  color: #f57c00;
}

.amount-cell,
.value-cell,
.profit-cell {
  text-align: right;
  font-weight: 600;
}

.profit-cell.positive,
.rate-cell.positive {
  color: #4caf50;
}

.profit-cell:not(.positive),
.rate-cell:not(.positive) {
  color: #f44336;
}

.rate-cell {
  text-align: right;
  font-weight: 600;
}

.action-cell {
  text-align: center;
  display: flex;
  gap: 8px;
  justify-content: center;
}

.btn-action {
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-edit {
  background: #e3f2fd;
  color: #1976d2;
}

.btn-edit:hover {
  background: #bbdefb;
  transform: scale(1.1);
}

.btn-delete {
  background: #ffebee;
  color: #c62828;
}

.btn-delete:hover {
  background: #ffcdd2;
  transform: scale(1.1);
}

.empty-state {
  text-align: center;
  padding: 60px 24px;
  color: #999;
  font-size: 16px;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    flex-direction: column;
    min-width: auto;
  }

  .search-input {
    min-width: auto;
  }

  .records-table {
    font-size: 12px;
  }

  .records-table th,
  .records-table td {
    padding: 8px 6px;
  }

  .type-badge {
    padding: 2px 8px;
    font-size: 10px;
  }
}
</style>
