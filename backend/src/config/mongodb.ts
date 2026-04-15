import mongoose from 'mongoose'

let isConnected = false

/**
 * 連接到 MongoDB
 */
export async function connectToDatabase(): Promise<void> {
  if (isConnected) {
    console.log('MongoDB 已連接')
    return
  }

  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-investment'

    await mongoose.connect(mongoUri, {
      retryWrites: true,
      w: 'majority',
    })

    isConnected = true
    console.log(`✅ MongoDB 連接成功: ${mongoUri}`)
  } catch (error) {
    isConnected = false
    console.error('❌ MongoDB 連接失敗:', error)
    throw error
  }
}

/**
 * 斷開 MongoDB 連接
 */
export async function disconnectFromDatabase(): Promise<void> {
  if (!isConnected) return

  try {
    await mongoose.disconnect()
    isConnected = false
    console.log('✅ MongoDB 連接已關閉')
  } catch (error) {
    console.error('❌ MongoDB 斷開連接失敗:', error)
    throw error
  }
}

/**
 * 獲取連接狀態
 */
export function isMongoConnected(): boolean {
  return isConnected
}

export default mongoose
