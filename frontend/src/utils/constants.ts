/**
 * 常數定義
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
export const CHAT_API_ENDPOINT = `${API_BASE_URL}/api/chat`
export const STOCK_API_ENDPOINT = `${API_BASE_URL}/api/stock`

export const DEFAULT_CHAT_TIMEOUT = 10000 // 10秒

export const INITIAL_ASSISTANT_MESSAGE = '你好，我是你的 AI 投資分析助手。你可以輸入「幫我分析 0050」。'
