<template>
  <div class="chat-page">
    <div class="chat-page__header">
      <h1 class="chat-page__title">AI Investment Copilot</h1>
      <p class="chat-page__subtitle">投資分析助手</p>
    </div>

    <div class="chat-page__body">
      <div ref="messageScrollRef" class="chat-page__messages">
        <MessageList :messages="messages" />
      </div>

      <div v-if="errorMessage" class="chat-page__error">
        {{ errorMessage }}
      </div>

      <div v-if="isLoading" class="chat-page__loading">
        AI 分析中...
      </div>

      <ChatInput :disabled="isLoading" @submit="handleSubmitMessage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import ChatInput from '@/components/chat/ChatInput.vue'
import MessageList from '@/components/chat/MessageList.vue'
import type { ChatMessage } from '@/types/chat'
import { sendChatMessage } from '@/services/chatApi'

const messages = ref<ChatMessage[]>([
  {
    id: createMessageId(),
    role: 'assistant',
    content: '你好，我是你的 AI 投資分析助手。你可以輸入「幫我分析 0050」。',
    createdAt: Date.now(),
  },
])

const isLoading = ref(false)
const errorMessage = ref('')
const messageScrollRef = ref<HTMLElement | null>(null)

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function createUserMessage(content: string): ChatMessage {
  return {
    id: createMessageId(),
    role: 'user',
    content,
    createdAt: Date.now(),
  }
}

function createAssistantMessage(content: string): ChatMessage {
  return {
    id: createMessageId(),
    role: 'assistant',
    content,
    createdAt: Date.now(),
  }
}

async function scrollToBottom() {
  await nextTick()

  const el = messageScrollRef.value
  if (!el) return

  el.scrollTop = el.scrollHeight
}

const handleSubmitMessage = async (value: string) => {
  const text = value.trim()
  if (!text || isLoading.value) return

  errorMessage.value = ''
  isLoading.value = true

  messages.value.push(createUserMessage(text))
  await scrollToBottom()

  try {
    const res = await sendChatMessage(text)

    messages.value.push(createAssistantMessage(res.reply))
    await scrollToBottom()
  } catch (error) {
    console.error(error)

    errorMessage.value = '目前無法取得 AI 回覆，請稍後再試。'
    messages.value.push(
      createAssistantMessage('目前系統忙碌中，請稍後再試一次。'),
    )
    await scrollToBottom()
  } finally {
    isLoading.value = false
    await scrollToBottom()
  }
}

watch(
  () => messages.value.length,
  async () => {
    await scrollToBottom()
  },
)

watch(isLoading, async () => {
  await scrollToBottom()
})
</script>

<style scoped>
.chat-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9fafb;
}

.chat-page__header {
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
  flex-shrink: 0;
}

.chat-page__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.chat-page__subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  color: #6b7280;
}

.chat-page__body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.chat-page__messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.chat-page__loading {
  padding: 0 16px 12px;
  font-size: 14px;
  color: #6b7280;
  flex-shrink: 0;
}

.chat-page__error {
  padding: 12px 16px 0;
  font-size: 14px;
  color: #dc2626;
  flex-shrink: 0;
}
</style>