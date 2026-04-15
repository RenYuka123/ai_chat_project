import { nextTick, ref } from 'vue'
import type { ChatMessage } from '@/types/chat'
import { sendChatMessage } from '@/api/chat'
import { generateMessageId } from '@/utils/message'
import { INITIAL_ASSISTANT_MESSAGE } from '@/utils/constants'

/**
 * 聊天業務邏輯 Composable
 */
export function useChat() {
  const messages = ref<ChatMessage[]>([
    {
      id: generateMessageId(),
      role: 'assistant',
      content: INITIAL_ASSISTANT_MESSAGE,
      createdAt: Date.now(),
    },
  ])

  const isLoading = ref(false)
  const errorMessage = ref('')
  const messageScrollRef = ref<HTMLElement | null>(null)

  /**
   * 創建用戶消息
   */
  function createUserMessage(content: string): ChatMessage {
    return {
      id: generateMessageId(),
      role: 'user',
      content,
      createdAt: Date.now(),
    }
  }

  /**
   * 創建助手消息
   */
  function createAssistantMessage(content: string): ChatMessage {
    return {
      id: generateMessageId(),
      role: 'assistant',
      content,
      createdAt: Date.now(),
    }
  }

  /**
   * 滾動到底部
   */
  async function scrollToBottom() {
    await nextTick()

    const el = messageScrollRef.value
    if (!el) return

    el.scrollTop = el.scrollHeight
  }

  /**
   * 發送消息
   */
  async function handleSubmitMessage(value: string) {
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
      console.error('Chat error:', error)
      errorMessage.value = '目前無法取得 AI 回覆，請稍後再試。'
      messages.value.push(
        createAssistantMessage('目前系統忙碌中，請稍後再試一次。'),
      )
      await scrollToBottom()
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 清空消息
   */
  function clearMessages() {
    messages.value = [
      {
        id: generateMessageId(),
        role: 'assistant',
        content: INITIAL_ASSISTANT_MESSAGE,
        createdAt: Date.now(),
      },
    ]
    errorMessage.value = ''
    isLoading.value = false
  }

  return {
    // state
    messages,
    isLoading,
    errorMessage,
    messageScrollRef,
    // methods
    handleSubmitMessage,
    clearMessages,
    scrollToBottom,
  }
}
