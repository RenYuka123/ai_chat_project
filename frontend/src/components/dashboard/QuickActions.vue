<template>
  <div class="quick-actions">
    <div class="actions-title">快捷操作</div>

    <div class="actions-grid">
      <button class="action-btn action-btn--add" @click="handleAddRecord">
        <span class="action-icon">➕</span>
        <span class="action-text">新增投資紀錄</span>
      </button>

      <button class="action-btn action-btn--view" @click="handleViewRecords">
        <span class="action-icon">📊</span>
        <span class="action-text">查看完整紀錄</span>
      </button>

      <button class="action-btn action-btn--ai" @click="handleAIAnalysis">
        <span class="action-icon">🤖</span>
        <span class="action-text">前往 AI 分析</span>
      </button>

      <button class="action-btn action-btn--export" @click="handleExport">
        <span class="action-icon">📤</span>
        <span class="action-text">匯出資料</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function handleAddRecord() {
  // 導向新增投資紀錄頁面
  router.push({ name: 'records' })
}

function handleViewRecords() {
  // 導向完整紀錄頁面
  router.push({ name: 'records' })
}

function handleAIAnalysis() {
  // 導向 AI 分析（聊天）頁面
  router.push({ name: 'chat' })
}

function handleExport() {
  // TODO: 實現匯出功能
  console.log('Export data')
}
</script>

<style scoped>
.quick-actions {
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}

.actions-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

.actions-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #f5f5f5;
  color: #333;
}

.action-btn:hover {
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.action-btn--add {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-btn--add:hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.action-btn--view {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.action-btn--view:hover {
  box-shadow: 0 4px 12px rgba(240, 147, 251, 0.4);
}

.action-btn--ai {
  background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
  color: white;
}

.action-btn--ai:hover {
  box-shadow: 0 4px 12px rgba(132, 250, 176, 0.4);
}

.action-btn--export {
  background: linear-gradient(135deg, #ffd89b 0%, #19547b 100%);
  color: white;
}

.action-btn--export:hover {
  box-shadow: 0 4px 12px rgba(255, 216, 155, 0.4);
}

.action-icon {
  font-size: 18px;
}

.action-text {
  flex: 1;
  text-align: left;
}
</style>
