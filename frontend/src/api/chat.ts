import { CHAT_API_ENDPOINT, DEFAULT_CHAT_TIMEOUT } from '@/utils/constants'

export interface ChatApiResponse {
  reply: string
}

/**
 * 發送聊天消息到 AI
 */
export async function sendChatMessage(message: string): Promise<ChatApiResponse> {
  const controller = new AbortController()
  const timeout = setTimeout(() => {
    controller.abort()
  }, DEFAULT_CHAT_TIMEOUT)

  try {
    const res = await fetch(CHAT_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
      signal: controller.signal,
    })

    if (!res.ok) {
      throw new Error('Failed to fetch chat response')
    }

    const data = await res.json()
    if (!data?.reply || typeof data.reply !== 'string') {
      throw new Error('Invalid API response format')
    }
    return data as ChatApiResponse
  } finally {
    clearTimeout(timeout)
  }
}
