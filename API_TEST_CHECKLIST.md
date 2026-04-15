# API 測試清單

## ✅ 後端 API 測試

### 1️⃣ 健康檢查
```
✓ GET /health
期望返回: { "ok": true }
```

### 2️⃣ 投資組合統計
```
✓ GET /api/portfolio/stats
期望:
- summary.totalInvested > 0
- summary.totalValue > 0
- distribution 是陣列
- recentRecords 有記錄
```

### 3️⃣ 投資分布
```
✓ GET /api/portfolio/distribution
期望:
- 返回 4 個投資類型
- 每個類型有 value, rate, count
```

### 4️⃣ 最近紀錄（默認）
```
✓ GET /api/portfolio/records/recent
期望: 返回最多 5 筆紀錄
```

### 5️⃣ 最近紀錄（自定義限制）
```
✓ GET /api/portfolio/records/recent?limit=10
期望: 返回最多 10 筆紀錄
```

### 6️⃣ ETF 類型投資
```
✓ GET /api/portfolio/records/type/etf
期望: 只返回 type=etf 的紀錄
```

### 7️⃣ 個股類型投資
```
✓ GET /api/portfolio/records/type/stock
期望: 只返回 type=stock 的紀錄
```

### 8️⃣ 基金類型投資
```
✓ GET /api/portfolio/records/type/fund
期望: 只返回 type=fund 的紀錄
```

### 9️⃣ 無效類型（應返回 400）
```
✗ GET /api/portfolio/records/type/invalid
期望: 返回 400 error
```

### 🔟 新增投資紀錄
```
✓ POST /api/portfolio/records
請求:
{
  "date": "2026-04-16",
  "symbol": "3008",
  "name": "大立光",
  "type": "stock",
  "amount": 120000,
  "currentValue": 132000
}
期望: 返回 201 + 新記錄（包含生成的 id）
```

---

## 🖥️ 前端集成測試

### Dashboard 頁面檢查
```
✓ 進入 http://localhost:5173
✓ 顯示 "投資儀表板"
✓ 加載 loading 狀態
✓ 數據顯示：
  - 4 張卡片（投入、市值、損益、今日變化）
  - 圓餅圖（投資分布）
  - 快捷操作按鈕
  - 最近投資紀錄表格
```

### 數據驗證
```
✓ 累積投入 = 500,000
✓ 當前市值 = 608,500
✓ 總損益 = 108,500 (綠色)
✓ 今日變化 = +2,150 (綠色上升)
✓ 損益率正確計算
✓ 表格顯示 5 筆最近紀錄
```

### 交互功能
```
✓ 刷新按鈕可點擊
✓ 快捷操作按鈕：
  - ➕ 新增投資紀錄 (可點)
  - 📊 查看完整紀錄 (可點)
  - 🤖 前往 AI 分析 (導向聊天頁)
  - 📤 匯出資料 (可點)
✓ 表格行可點擊 (之後導向詳細頁)
```

### 錯誤處理
```
✓ 停止後端服務後刷新
  期望: 顯示錯誤信息
✓ 恢復後端服務並點擊刷新
  期望: 數據重新加載成功
```

---

## 🔍 使用 DevTools 檢查

### Network 標籤
```
✓ 查看 GET /api/portfolio/stats 請求
✓ 驗證響應狀態 200
✓ 查看響應內容是否正確
✓ 檢查請求頭（Content-Type）
```

### Console 標籤
```
✓ 無紅色錯誤信息
✓ 無警告信息
✓ 可能有 info 日誌
```

---

## 📊 Postman 測試範例

### 環境設定
```
變量名: api_url
值: http://localhost:3001
```

### 測試 Collection
```json
{
  "info": {
    "name": "AI Investment Portfolio API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Portfolio Stats",
      "request": {
        "method": "GET",
        "url": "{{api_url}}/api/portfolio/stats"
      }
    },
    {
      "name": "Recent Records",
      "request": {
        "method": "GET",
        "url": "{{api_url}}/api/portfolio/records/recent?limit=5"
      }
    },
    {
      "name": "Add Record",
      "request": {
        "method": "POST",
        "url": "{{api_url}}/api/portfolio/records",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"date\":\"2026-04-16\",\"symbol\":\"3008\",\"name\":\"大立光\",\"type\":\"stock\",\"amount\":120000,\"currentValue\":132000}"
        }
      }
    }
  ]
}
```

---

## 🚀 完整測試流程

### 第 1 步：啟動服務
```bash
# 終端 1：後端
cd backend
pnpm run server
# 期望: "Server running at http://localhost:3001"

# 終端 2：前端
cd frontend
pnpm dev
# 期望: "VITE v... ready in ... ms"
```

### 第 2 步：測試後端 API
```bash
# 測試基本連接
curl http://localhost:3001/health

# 測試數據
curl http://localhost:3001/api/portfolio/stats
```

### 第 3 步：測試前端
1. 打開 http://localhost:5173
2. 等待 Dashboard 加載
3. 檢查是否顯示所有 5 個部分
4. 點擊刷新按鈕
5. 驗證數據正確

### 第 4 步：測試錯誤恢復
1. 停止後端 (`Ctrl+C`)
2. 在前端點擊刷新
3. 期望看到錯誤信息
4. 重新啟動後端
5. 再次點擊刷新
6. 數據應恢復正常

---

## ✅ 測試檢查清單

- [ ] 後端成功啟動
- [ ] 前端成功啟動
- [ ] 健康檢查 API 工作
- [ ] Dashboard 加載數據
- [ ] 4 張卡片正確顯示
- [ ] 圓餅圖顯示
- [ ] 最近紀錄表格有數據
- [ ] 快捷按鈕可點擊
- [ ] 刷新按鈕工作
- [ ] 錯誤處理工作
- [ ] 無控制台錯誤
- [ ] 響應時間合理 (< 1s)

---

## 📈 效能指標

目標：
- API 響應時間：< 200ms
- 首屏加載時間：< 3s
- 刷新響應時間：< 500ms

檢查方法：
1. 開啟 DevTools > Network
2. 觀察請求時間
3. 檢查 Lighthouse 報告

---

## 🐛 常見測試問題

**API 返回 404**
→ 檢查後端是否運行，URL 是否正確

**CORS 錯誤**
→ 後端已配置，檢查 API_URL 環境變量

**數據不更新**  
→ 點擊刷新按鈕或硬刷新瀏覽器 (Ctrl+Shift+R)

**網絡請求超時**  → 檢查網絡連接和防火牆設置
