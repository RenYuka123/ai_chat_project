export interface ChatApiResponse {
  reply: string
}

export async function sendChatMessage(message: string): Promise<ChatApiResponse> {
  const controller = new AbortController()

  const timeout = setTimeout(() => {
    controller.abort()
  }, 10000)

  try {
    const res = await fetch('http://localhost:3001/api/chat', {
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