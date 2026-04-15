<template>
  <div class="record-form-modal" v-if="isOpen" @click="handleBackdropClick">
    <div class="form-card" @click.stop>
      <!-- Header -->
      <div class="form-header">
        <h2>{{ isEditMode ? '編輯投資記錄' : '新增投資記錄' }}</h2>
        <button @click="$emit('close')" class="btn-close">✕</button>
      </div>

      <!-- Form Content -->
      <form @submit.prevent="handleSubmit" class="form-content">
        <div class="form-grid">
          <!-- Date -->
          <div class="form-group">
            <label for="date">日期 *</label>
            <input
              id="date"
              v-model="formData.date"
              type="date"
              required
              class="form-input"
            />
          </div>

          <!-- Symbol -->
          <div class="form-group">
            <label for="symbol">代號 *</label>
            <input
              id="symbol"
              v-model="formData.symbol"
              type="text"
              placeholder="例：TSLA, 2330"
              required
              class="form-input"
              maxlength="20"
            />
          </div>

          <!-- Name -->
          <div class="form-group">
            <label for="name">名稱 *</label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              placeholder="例：Tesla, 台積電"
              required
              class="form-input"
              maxlength="50"
            />
          </div>

          <!-- Type -->
          <div class="form-group">
            <label for="type">類型 *</label>
            <select id="type" v-model="formData.type" required class="form-select">
              <option value="stock">個股</option>
              <option value="etf">ETF</option>
              <option value="fund">基金</option>
              <option value="cash">現金</option>
            </select>
          </div>

          <!-- Amount -->
          <div class="form-group">
            <label for="amount">投入金額 *</label>
            <input
              id="amount"
              v-model.number="formData.amount"
              type="number"
              placeholder="0.00"
              required
              min="0"
              step="0.01"
              class="form-input"
            />
          </div>

          <!-- Current Value -->
          <div class="form-group">
            <label for="currentValue">當前市值 *</label>
            <input
              id="currentValue"
              v-model.number="formData.currentValue"
              type="number"
              placeholder="0.00"
              required
              min="0"
              step="0.01"
              class="form-input"
            />
          </div>

          <!-- Quantity (Optional) -->
          <div class="form-group">
            <label for="quantity">股數/單位</label>
            <input
              id="quantity"
              v-model.number="formData.quantity"
              type="number"
              placeholder="0"
              min="0"
              step="1"
              class="form-input"
            />
          </div>

          <!-- Avg Cost (Optional) -->
          <div class="form-group">
            <label for="avgCost">平均成本</label>
            <input
              id="avgCost"
              v-model.number="formData.avgCost"
              type="number"
              placeholder="0.00"
              min="0"
              step="0.01"
              class="form-input"
            />
          </div>

          <!-- Current Price (Optional) -->
          <div class="form-group">
            <label for="currentPrice">當前價格</label>
            <input
              id="currentPrice"
              v-model.number="formData.currentPrice"
              type="number"
              placeholder="0.00"
              min="0"
              step="0.01"
              class="form-input"
            />
          </div>

          <!-- Calculated Profit/Loss (Read-only) -->
          <div class="form-group full-width">
            <div class="calculation-row">
              <div class="calc-item">
                <label>損益金額</label>
                <div class="calc-value" :class="{ positive: calculatedProfitLoss >= 0 }">
                  {{ calculatedProfitLoss >= 0 ? '+' : '' }}$ {{ formatCurrency(calculatedProfitLoss) }}
                </div>
              </div>
              <div class="calc-item">
                <label>損益率 (%)</label>
                <div class="calc-value" :class="{ positive: calculatedProfitLossRate >= 0 }">
                  {{ calculatedProfitLossRate >= 0 ? '+' : '' }}{{ calculatedProfitLossRate.toFixed(2) }}%
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="formError" class="error-message">
          ⚠️ {{ formError }}
        </div>

        <!-- Form Actions -->
        <div class="form-actions">
          <button
            type="button"
            @click="$emit('close')"
            class="btn btn-secondary"
            :disabled="isSubmitting"
          >
            取消
          </button>
          <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
            {{ isSubmitting ? '處理中...' : isEditMode ? '更新' : '新增' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { InvestmentRecord } from '@/types/investment'

interface FormData {
  date: string
  symbol: string
  name: string
  type: 'stock' | 'etf' | 'fund' | 'cash'
  amount: number
  currentValue: number
  quantity?: number
  avgCost?: number
  currentPrice?: number
}

const props = defineProps<{
  isOpen: boolean
  isEditMode: boolean
  initialData?: InvestmentRecord
}>()

const emit = defineEmits<{
  close: []
  submit: [data: Omit<InvestmentRecord, 'id'>]
}>()

const formData = ref<FormData>({
  date: new Date().toISOString().split('T')[0],
  symbol: '',
  name: '',
  type: 'stock',
  amount: 0,
  currentValue: 0,
})

const formError = ref('')
const isSubmitting = ref(false)

// 計算損益
const calculatedProfitLoss = computed(() => {
  return formData.value.currentValue - formData.value.amount
})

const calculatedProfitLossRate = computed(() => {
  return formData.value.amount > 0 ? (calculatedProfitLoss.value / formData.value.amount) * 100 : 0
})

// 初始化表單數據
watch(
  () => props.initialData,
  (data) => {
    if (data && props.isEditMode) {
      formData.value = { ...data }
    }
  },
  { immediate: true },
)

// 重置表單
watch(
  () => props.isOpen,
  (open) => {
    if (!open) {
      formData.value = {
        date: new Date().toISOString().split('T')[0],
        symbol: '',
        name: '',
        type: 'stock',
        amount: 0,
        currentValue: 0,
      }
      formError.value = ''
    }
  },
)

function handleBackdropClick() {
  emit('close')
}

async function handleSubmit() {
  formError.value = ''

  // 驗證必填欄位
  if (!formData.value.symbol.trim()) {
    formError.value = '請輸入代號'
    return
  }

  if (!formData.value.name.trim()) {
    formError.value = '請輸入名稱'
    return
  }

  if (formData.value.amount <= 0) {
    formError.value = '投入金額必須大於 0'
    return
  }

  if (formData.value.currentValue < 0) {
    formError.value = '當前市值不能為負數'
    return
  }

  isSubmitting.value = true

  try {
    const submitData: Omit<InvestmentRecord, 'id'> = {
      date: formData.value.date,
      symbol: formData.value.symbol,
      name: formData.value.name,
      type: formData.value.type,
      amount: formData.value.amount,
      currentValue: formData.value.currentValue,
      profitLoss: calculatedProfitLoss.value,
      profitLossRate: calculatedProfitLossRate.value,
      quantity: formData.value.quantity,
      avgCost: formData.value.avgCost,
      currentPrice: formData.value.currentPrice,
    }

    emit('submit', submitData)
  } finally {
    isSubmitting.value = false
  }
}

function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
</script>

<style scoped>
.record-form-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.form-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid #e0e0e0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.form-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.btn-close {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  transition: transform 0.3s ease;
}

.btn-close:hover {
  transform: scale(1.2);
}

.form-content {
  padding: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.form-input,
.form-select {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Calculation Row */
.calculation-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.calc-item {
  text-align: center;
}

.calc-item label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.calc-value {
  font-size: 18px;
  font-weight: 700;
  color: #f44336;
}

.calc-value.positive {
  color: #4caf50;
}

/* Error Message */
.error-message {
  padding: 12px 16px;
  background: #ffebee;
  border: 1px solid #ffcdd2;
  border-radius: 6px;
  color: #c62828;
  font-size: 14px;
  margin-bottom: 16px;
}

/* Form Actions */
.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 100px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
}

.btn-secondary:hover:not(:disabled) {
  background: #e0e0e0;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 響應式設計 */
@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-card {
    max-width: 100%;
  }

  .calculation-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
