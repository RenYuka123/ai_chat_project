# API 連接指南

## 🔧 後端 API Endpoints

### 投資組合相關 API

#### 1. 獲取投資組合統計
```
GET /api/portfolio/stats
```

**回應範例：**
```json
{
  "data": {
    "summary": {
      "totalInvested": 500000,
      "totalValue": 608500,
      "totalProfitLoss": 108500,
      "totalProfitLossRate": 21.7,
      "dailyChange": 2150,
      "dailyChangeRate": 0.35
    },
    "distribution": [
      {
        "type": "etf",
        "label": "ETF",
        "value": 350000,
        "rate": 57.5,
        "count": 2
      }
    ],
    "recentRecords": [...]
  },
  "message": "Portfolio stats retrieved successfully"
}
```

#### 2. 獲取投資分布
```
GET /api/portfolio/distribution
```

**回應範例：**
```json
{
  "data": [
    {
      "type": "etf",
      "label": "ETF",
      "value": 350000,
      "rate": 57.5,
      "count": 2
    }
  ],
  "message": "Investment distribution retrieved successfully"
}
```

#### 3. 獲取最近投資紀錄
```
GET /api/portfolio/records/recent?limit=10
```

**查詢參數：**
- `limit` (可選)：返回記錄數量，默認 5，最多 100

**回應範例：**
```json
{
  "data": [
    {
      "id": "1",
      "date": "2026-04-15",
      "symbol": "0050",
      "name": "元大台灣50",
      "type": "etf",
      "amount": 100000,
      "currentValue": 118500,
      "profitLoss": 18500,
      "profitLossRate": 18.5
    }
  ],
  "message": "Recent records retrieved successfully"
}
```

#### 4. 根據類型獲取投資紀錄
```
GET /api/portfolio/records/type/:type
```

**參數：**
- `type`：投資類型（stock, etf, fund, cash）

**回應範例：**
```json
{
  "data": [...],
  "message": "Records of type 'etf' retrieved successfully"
}
```

#### 5. 新增投資紀錄
```
POST /api/portfolio/records
Content-Type: application/json
```

**請求體：**
```json
{
  "date": "2026-04-15",
  "symbol": "0050",
  "name": "元大台灣50",
  "type": "etf",
  "amount": 100000,
  "currentValue": 118500,
  "quantity": 100,
  "avgCost": 1000,
  "currentPrice": 1185
}
```

**回應範例（201 Created）：**
```json
{
  "data": {
    "id": "generated-id",
    "date": "2026-04-15",
    "symbol": "0050",
    "name": "元大台灣50",
    "type": "etf",
    "amount": 100000,
    "currentValue": 118500,
    "profitLoss": 18500,
    "profitLossRate": 18.5,
    "quantity": 100,
    "avgCost": 1000,
    "currentPrice": 1185
  },
  "message": "Investment record added successfully"
}
```

---

## 🚀 快速開始

### 1. 啟動後端服務器
```bash
cd backend
pnpm run server
# 服務器將在 http://localhost:3001 啟動
```

### 2. 啟動前端開發服務器
```bash
cd frontend
pnpm dev
# 應用將在 http://localhost:5173 可用
```

### 3. 測試 API 連接
前端會自動從 `.env` 文件讀取 `VITE_API_URL`：
- 開發環境：`http://localhost:3001`
- 生產環境：更新 `.env.production`

---

## 🧪 使用 cURL 測試 API

### 測試健康檢查
```bash
curl http://localhost:3001/health
```

### 獲取投資組合統計
```bash
curl http://localhost:3001/api/portfolio/stats
```

### 獲取最近 5 筆紀錄
```bash
curl "http://localhost:3001/api/portfolio/records/recent?limit=5"
```

### 新增投資紀錄
```bash
curl -X POST http://localhost:3001/api/portfolio/records \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-04-16",
    "symbol": "2330",
    "name": "台積電",
    "type": "stock",
    "amount": 50000,
    "currentValue": 55000
  }'
```

---

## 📱 前端集成說明

### 使用方式
前端的 `useDashboard` composable 會自動調用後端 API：

```typescript
import { useDashboard } from '@/composables/useDashboard'

const { 
  stats, 
  isLoading, 
  error,
  fetchPortfolioStats 
} = useDashboard()

// 初始加載
onMounted(() => {
  fetchPortfolioStats()
})

// 手動刷新
async function refresh() {
  await fetchPortfolioStats()
}
```

### 環境變量

**.env 開發環境**
```
VITE_API_URL=http://localhost:3001
```

**.env.production 生產環境**
```
VITE_API_URL=https://api.yourdomain.com
```

---

## ✅ 功能清單

### 已實現
- ✅ 投資組合統計（總投入、市值、損益）
- ✅ 投資分布分析（按類型分類）
- ✅ 最近投資紀錄查詢
- ✅ 按類型 filter 投資紀錄
- ✅ 新增投資紀錄
- ✅ 錯誤處理和驗證

### 未來增強
- [ ] 連接真實數據庫（PostgreSQL/MongoDB）
- [ ] 用戶認證和授權
- [ ] 歷史數據和趨勢分析
- [ ] 實時市價更新
- [ ] 報告生成和匯出

---

## 🐛 常見問題

**Q: API 返回 404**
A: 確保後端正在運行且使用正確的端點路徑

**Q: CORS 錯誤**
A: 後端已配置 CORS，確保 `.env` 中的 `VITE_API_URL` 正確

**Q: 數據延遲加載**
A: 前端有加載狀態指示，等待 API 響應完成

---

## 📝 API 擴展指南

若要添加新的投資 API 端點，請遵循以下步驟：

1. **在 `investmentService.ts` 中添加業務邏輯**
2. **在 `portfolio.ts` 路由中創建端點**
3. **在前端 `api/investment.ts` 中添加相應的調用函數**
4. **在 composables 中使用新的 API**

---

## 🔐 安全建議

- [ ] 限制 API 請求速率（Rate Limiting）
- [ ] 添加身份驗證令牌（JWT）
- [ ] 驗證和淨化用戶輸入
- [ ] 使用 HTTPS（生產環境）
- [ ] 隱藏敏感數據（API 密鑰）
