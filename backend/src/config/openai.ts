import OpenAI from 'openai'

let client: OpenAI | null = null

export function initializeOpenAIClient(): OpenAI {
  if (client) {
    return client
  }

  client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: 'https://api.groq.com/openai/v1',
  })

  return client
}

export function getOpenAIClient(): OpenAI {
  if (!client) {
    return initializeOpenAIClient()
  }
  return client
}
