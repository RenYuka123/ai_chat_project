<template>
  <div
    class="message-item"
    :class="{
      'message-item--user': message.role === 'user',
      'message-item--assistant': message.role === 'assistant',
    }"
  >
    <div class="message-bubble">
      <p class="message-text">{{ message.content }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ChatMessage } from '@/types/chat'

defineProps<{
  message: ChatMessage
}>()
</script>

<style scoped>
.message-item {
  display: flex;
  margin-bottom: 12px;
}

.message-item--user {
  justify-content: flex-end;
}

.message-item--assistant {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 16px;
  box-sizing: border-box;
  word-break: break-word;
  white-space: pre-wrap;
}

.message-item--user .message-bubble {
  background: #2563eb;
  color: #fff;
}

.message-item--assistant .message-bubble {
  background: #f3f4f6;
  color: #111827;
}

.message-text {
  margin: 0;
  line-height: 1.5;
}
</style>