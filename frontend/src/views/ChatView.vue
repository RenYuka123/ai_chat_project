<template>
  <div class="chat-view">
    <div class="chat-view__header">
      <h1 class="chat-view__title">AI Investment Copilot</h1>
      <p class="chat-view__subtitle">投資分析助手</p>
    </div>

    <div class="chat-view__body">
      <div class="chat-view__messages">
        <MessageList :messages="messages" />
      </div>

      <div v-if="errorMessage" class="chat-view__error">
        {{ errorMessage }}
      </div>

      <div v-if="isLoading" class="chat-view__loading">
        AI 分析中...
      </div>

      <ChatInput :disabled="isLoading" @submit="handleSubmitMessage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import ChatInput from '@/components/chat/ChatInput.vue'
import MessageList from '@/components/chat/MessageList.vue'
import { useChat } from '@/composables/useChat'

const { messages, isLoading, errorMessage, handleSubmitMessage, scrollToBottom } = useChat()

// 當消息列表變化時自動滾動到底部
watch(
  () => messages.value.length,
  async () => {
    await scrollToBottom()
  },
)
</script>

<style scoped>
.chat-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
}

.chat-view__header {
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.chat-view__title {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
}

.chat-view__subtitle {
  margin: 5px 0 0 0;
  font-size: 14px;
  opacity: 0.9;
}

.chat-view__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.chat-view__messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.chat-view__error {
  padding: 12px 20px;
  background-color: #ffebee;
  color: #c62828;
  border-top: 1px solid #ef5350;
}

.chat-view__loading {
  padding: 12px 20px;
  background-color: #e3f2fd;
  color: #1565c0;
  text-align: center;
}
</style>
