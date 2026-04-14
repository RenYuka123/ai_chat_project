<template>
  <div ref="listRef" class="message-list">
    <MessageItem
      v-for="message in messages"
      :key="message.id"
      :message="message"
    />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import MessageItem from './MessageItem.vue'
import type { ChatMessage } from '@/types/chat'

const props = defineProps<{
  messages: ChatMessage[]
}>()

const listRef = ref<HTMLDivElement | null>(null)

const scrollToBottom = async () => {
  await nextTick()

  if (!listRef.value) return

  listRef.value.scrollTop = listRef.value.scrollHeight
}

watch(
  () => props.messages.length,
  async () => {
    await scrollToBottom()
  },
)
</script>

<style scoped>
.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  box-sizing: border-box;
}
</style>