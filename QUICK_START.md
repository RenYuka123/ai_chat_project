# 🚀 快速開始指南

## 1️⃣ 同時啟動前後端

### 方法 1：分別開啟兩個終端

**終端 1 - 啟動後端**
```bash
cd backend
pnpm run server
# 應顯示: Server running at http://localhost:3001
```

**終端 2 - 啟動前端**
```bash
cd frontend
pnpm dev
# 應顯示: VITE 開發服務器就緒
```

### 方法 2：使用 VS Code 並行任務（推薦）

1. 按 `Ctrl+Shift+D` 打開 Debug 面板
2. 或按 `Ctrl+Shift+`` 打開終端
3. 在終端中分別啟動兩個服務

---

## 2️⃣ 驗證連接

### 後端 API 功能檢查
```bash
# 測試健康狀態
curl http://localhost:3001/health

# 應返回:
# {"ok":true}
```

### 前端連接驗證
1. 打開 http://localhost:5173
2. 打開 DevTools (F12)
3. 進入 Network 標籤
4. 刷新頁面
5. 應看到 `/api/portfolio/stats` 請求成功 (Status 200)

---

## 3️⃣ 實際功能測試

### Dashboard 頁面
- [ ] 進入 Dashboard（首頁）
- [ ] 看到 4 張數據卡片
  - 累積投入：500,000 TWD
  - 當前市值：608,500 TWD
  - 總損益：+108,500 TWD (綠色)
  - 今日變化：+2,150 TWD (綠色)
- [ ] 看到投資分布圓餅圖
  - ETF (57.5%)
  - 個股 (24.6%)
  - 基金 (13.1%)
  - 現金 (4.7%)
- [ ] 看到 4 個快捷按鈕
- [ ] 看到最近投資紀錄表格（5 行）

### 快捷操作
- [ ] 點 🤖 "前往 AI 分析" → 導向聊天頁
- [ ] 點 🔄 刷新按鈕 → 數據重新加載

### AI 聊天功能
- [ ] 導航到 AI 分析頁面
- [ ] 輸入訊息：「幫我分析 0050」
- [ ] 收到 AI 回覆

---

## 4️⃣ 環境變量配置

### 開發環境（已預設）
```
# frontend/.env.development
VITE_API_URL=http://localhost:3001
```

### 生產環境部署
```
# frontend/.env.production
VITE_API_URL=https://api.yourdomain.com
```

編譯時自動選擇相應的環境變量。

---

## 5️⃣ 常見命令

### 後端
```bash
cd backend
pnpm install          # 安裝依賴
pnpm run server       # 啟動開發服務器
pnpm run build        # 構建（如果適用）
```

### 前端
```bash
cd frontend
pnpm install          # 安裝依賴
pnpm dev              # 啟動開發服務器
pnpm build            # 生產構建
pnpm preview          # 預覽生產版本
```

---

## 6️⃣ 故障排除

### ❌ 前端無法連接後端

**症狀：** Network 標籤中看到 `/api/portfolio/stats` 失敗

**解決方案：**
```bash
# 1. 確認後端運行
curl http://localhost:3001/health

# 2. 檢查 .env 配置
cat frontend/.env.development

# 3. 重啟前端開發服務器
# Ctrl+C 停止，重新 pnpm dev
```

### ❌ CORS 錯誤

**症狀：** 瀏覽器控制台顯示 CORS 錯誤

**解決方案：**
- 確認後端已正確設置 CORS
- 檢查 API_URL 是否以 `http://` 開頭

### ❌ 數據顯示為空

**症狀：** Dashboard 加載但無數據

**解決方案：**
```bash
# 手動測試 API
curl http://localhost:3001/api/portfolio/stats | jq

# 應返回完整的投資數據
```

### ❌ 端口已被占用

**症狀：** "Address already in use :3001" 或 ":5173"

**解決方案（Linux/Mac）：**
```bash
# 查找占用端口的進程
lsof -i :3001
lsof -i :5173

# 殺死進程
kill -9 <PID>
```

**解決方案（Windows）：**
```powershell
# 查找占用端口的進程
netstat -ano | findstr :3001

# 殺死進程
taskkill /PID <PID> /F
```

---

## 7️⃣ 性能檢查

### 使用 DevTools 評估性能

1. **Network 標籤**
   - 點擊 `/api/portfolio/stats`
   - 檢查 "Time" 列
   - 應 < 200ms

2. **Performance 標籤**
   - 點擊 ⚙️ 齒輪 → Settings
   - 勾選 "Disable JavaScript"
   - 觀察 FCP（First Contentful Paint）

3. **Lighthouse**
   - 按 `Ctrl+Shift+I`
   - 進入 Lighthouse 標籤
   - 點擊 "Analyze page load"
   - 目標：
     - Performance ≥ 80
     - Accessibility ≥ 90
     - Best Practices ≥ 85

---

## 8️⃣ API 端點快速參考

| 方法 | 端點 | 功能 |
|------|------|------|
| GET | `/api/portfolio/stats` | 獲取統計 |
| GET | `/api/portfolio/distribution` | 投資分布 |
| GET | `/api/portfolio/records/recent?limit=10` | 最近記錄 |
| GET | `/api/portfolio/records/type/etf` | ETF 投資 |
| POST | `/api/portfolio/records` | 新增投資 |

完整文檔：見 `API_INTEGRATION_GUIDE.md`

---

## 9️⃣ 下一步

### 功能擴展
- [ ] 實現「新增投資紀錄」表單功能
- [ ] 添加「查看完整紀錄」頁面
- [ ] 實現「匯出資料」功能
- [ ] 添加投資紀錄詳細頁面

### 數據持久化
- [ ] 連接真實數據庫
- [ ] 實現用戶認證
- [ ] 添加數據驗證層

### UI/UX 改進
- [ ] 添加深色模式
- [ ] 移動端適配優化
- [ ] 動畫和過渡效果

---

## 🆘 需要幫助？

檢查以下文檔：
- 📖 [API 集成指南](API_INTEGRATION_GUIDE.md)
- ✅ [API 測試清單](API_TEST_CHECKLIST.md)
- 📁 [項目結構](README.md)（若存在）

---

## 📝 項目結構速覽

```
ai-project/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── portfolio.ts       ← 投資API
│   │   │   ├── chat.ts            ← AI聊天API
│   │   │   ├── stock.ts           ← 股票API
│   │   │   └── health.ts          ← 健康檢查
│   │   ├── services/
│   │   │   └── investmentService.ts ← 業務邏輯
│   │   └── index.ts
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── views/
│   │   │   ├── DashboardView.vue  ← Dashboard頁
│   │   │   └── ChatView.vue       ← AI聊天頁
│   │   ├── components/dashboard/
│   │   ├── composables/
│   │   │   └── useDashboard.ts    ← 業務邏輯
│   │   ├── api/
│   │   │   └── investment.ts      ← API調用
│   │   └── App.vue
│   ├── .env                       ← 環境配置
│   └── package.json
│
└── README.md (此文件)
```

祝您使用愉快！🎉
