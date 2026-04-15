<template>
  <div class="investment-records-view">
    <!-- Header -->
    <header class="page-header">
      <div class="header-content">
        <div>
          <h1 class="header-title">📊 投資記錄管理</h1>
          <p class="header-subtitle">查看、新增、編輯或刪除您的投資記錄</p>
        </div>
        <div class="header-actions">
          <button class="btn-refresh" @click="handleRefresh" :disabled="isLoading">
            🔄 {{ isLoading ? '更新中...' : '刷新' }}
          </button>
          <button class="btn-add" @click="openForm">➕ 新增記錄</button>
        </div>
      </div>
    </header>

    <!-- Loading State -->
    <div v-if="isLoading && records.length === 0" class="loading-container">
      <div class="spinner"></div>
      <p>正在加載投資記錄...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <div class="error-content">
        <p>❌ {{ error }}</p>
        <button @click="handleRefresh" class="btn-retry">重新嘗試</button>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else class="page-content">
      <RecordsList
        :filtered-records="filteredRecords"
        @edit="handleEditRecord"
        @delete="handleDeleteRecord"
      />
    </div>

    <!-- Record Form Modal -->
    <RecordForm
      :is-open="isFormOpen"
      :is-edit-mode="isEditMode"
      :initial-data="selectedRecord"
      @close="closeForm"
      @submit="handleFormSubmit"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmDialog
      :is-open="isConfirmOpen"
      title="確認刪除"
      message="確定要刪除這條投資記錄嗎？此操作无法復原。"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />

    <!-- Toast Notification -->
    <Toast
      v-if="toastMessage"
      :message="toastMessage"
      :type="toastType"
      @close="toastMessage = ''"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { InvestmentRecord } from '@/types/investment'
import { useInvestmentRecords } from '@/composables/useInvestmentRecords'
import RecordsList from '@/components/records/RecordsList.vue'
import RecordForm from '@/components/records/RecordForm.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import Toast from '@/components/common/Toast.vue'

const {
  records,
  isLoading,
  error,
  filteredRecords,
  fetchRecords,
  addRecord,
  updateRecord,
  deleteRecord,
} = useInvestmentRecords()

// Form State
const isFormOpen = ref(false)
const isEditMode = ref(false)
const selectedRecord = ref<InvestmentRecord | undefined>()

// Confirm Delete State
const isConfirmOpen = ref(false)
const recordToDelete = ref<string | null>(null)

// Toast State
const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')

/**
 * 初始化載入數據
 */
onMounted(async () => {
  await fetchRecords()
})

/**
 * 手動刷新
 */
async function handleRefresh() {
  await fetchRecords()
  showToast('數據已刷新', 'success')
}

/**
 * 打開新增表單
 */
function openForm() {
  isEditMode.value = false
  selectedRecord.value = undefined
  isFormOpen.value = true
}

/**
 * 打開編輯表單
 */
function handleEditRecord(record: InvestmentRecord) {
  isEditMode.value = true
  selectedRecord.value = record
  isFormOpen.value = true
}

/**
 * 關閉表單
 */
function closeForm() {
  isFormOpen.value = false
  isEditMode.value = false
  selectedRecord.value = undefined
}

/**
 * 表單提交
 */
async function handleFormSubmit(data: Omit<InvestmentRecord, 'id'>) {
  try {
    if (isEditMode.value && selectedRecord.value) {
      // 更新現有記錄
      await updateRecord(selectedRecord.value.id, data)
      showToast('記錄已更新', 'success')
    } else {
      // 新增記錄
      await addRecord(data)
      showToast('記錄已新增', 'success')
    }
    closeForm()
  } catch (err) {
    showToast(err instanceof Error ? err.message : '操作失敗', 'error')
  }
}

/**
 * 刪除記錄（需確認）
 */
function handleDeleteRecord(id: string) {
  recordToDelete.value = id
  isConfirmOpen.value = true
}

/**
 * 確認刪除
 */
async function confirmDelete() {
  if (!recordToDelete.value) return

  try {
    await deleteRecord(recordToDelete.value)
    showToast('記錄已刪除', 'success')
    isConfirmOpen.value = false
    recordToDelete.value = null
  } catch (err) {
    showToast(err instanceof Error ? err.message : '刪除失敗', 'error')
  }
}

/**
 * 取消刪除
 */
function cancelDelete() {
  isConfirmOpen.value = false
  recordToDelete.value = null
}

/**
 * 显示提示信息
 */
function showToast(message: string, type: 'success' | 'error' = 'success') {
  toastMessage.value = message
  toastType.value = type
}
</script>

<style scoped>
.investment-records-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* Header */
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 32px 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.header-title {
  font-size: 32px;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.header-subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-refresh,
.btn-add {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-refresh {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.4);
}

.btn-refresh:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.btn-refresh:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-add {
  background: white;
  color: #667eea;
  font-weight: 700;
}

.btn-add:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* Loading State */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  color: white;
  max-width: 1200px;
  margin: 0 auto;
}

.spinner {
  width: 50px;
  height: 50px;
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
}

.error-content {
  background: #ffebee;
  border: 1px solid #ffcdd2;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  color: #c62828;
}

.error-content p {
  font-size: 16px;
  margin: 0 0 16px 0;
}

.btn-retry {
  padding: 10px 24px;
  background: #c62828;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-retry:hover {
  background: #b71c1c;
  transform: translateY(-2px);
}

/* Main Content */
.page-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .page-header {
    padding: 24px 16px;
  }

  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .header-title {
    font-size: 24px;
  }

  .header-actions {
    width: 100%;
  }

  .btn-refresh,
  .btn-add {
    flex: 1;
  }

  .page-content {
    padding: 16px;
  }
}
</style>
