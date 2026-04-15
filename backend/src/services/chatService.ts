import { getOpenAIClient } from '../config/openai.js'
import type { ChatRequest, ChatResponse } from '../types/index.js'
import { getStockData } from '../services/stockService.js'

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  const { message } = request

  if (!message || typeof message !== 'string') {
    throw new Error('message is required and must be a string')
  }

  const client = getOpenAIClient()

  let stockData = null

  // 🔍 抓股票代碼（4碼）
  const match = message.match(/\b\d{4}\b/)

  if (match) {
    const symbol = match[0]

    try {
      stockData = await getStockData(symbol)
    } catch (error) {
      console.warn('stock fetch failed:', error)
    }
  }

  // 🧠 動態 prompt
  const prompt = stockData
    ? `以下是股票資料：
${JSON.stringify(stockData)}

請根據這些數據做投資分析，使用條列式回答，包含：
1. 價格狀況
2. 可能趨勢
3. 簡單建議`
    : message

  const completion = await client.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [
      {
        role: 'system',
        content: '你是一位專業投資分析助手，回答精簡、條列。',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
  })

  const reply = completion.choices?.[0]?.message?.content || ''

  return { reply }
}