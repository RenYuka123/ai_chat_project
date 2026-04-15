<template>
  <div id="app" class="app-container">
    <nav class="app-nav">
      <div class="nav-brand">
        <router-link to="/" class="brand-logo">📊 AI 投資助手</router-link>
      </div>
      <div class="nav-links">
        <router-link to="/" class="nav-link" active-class="active">儀表板</router-link>
        <router-link to="/records" class="nav-link" active-class="active">投資記錄</router-link>
        <router-link to="/chat" class="nav-link" active-class="active">AI 分析</router-link>
      </div>
    </nav>

    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
// 布局組件不需要額外的script
</script>

<style>
/* 全局重置 */
html,
body,
#app {
  height: 100%;
  margin: 0;
  padding: 0;
}

* {
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif;
  font-size: 14px;
  color: #333;
  background: #f5f5f5;
}

/* 應用容器 */
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

/* 導航欄 */
.app-nav {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}

.nav-brand {
  display: flex;
  align-items: center;
}

.brand-logo {
  font-size: 18px;
  font-weight: bold;
  color: white;
  text-decoration: none;
  transition: opacity 0.3s ease;
}

.brand-logo:hover {
  opacity: 0.8;
}

.nav-links {
  display: flex;
  gap: 24px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 8px 12px;
  border-radius: 6px;
}

.nav-link:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
  color: white;
  background: rgba(255, 255, 255, 0.2);
}

/* 主內容區 */
.app-main {
  flex: 1;
  overflow-y: auto;
  background: #f5f5f5;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .app-nav {
    flex-direction: column;
    gap: 12px;
    padding: 12px 16px;
  }

  .nav-links {
    width: 100%;
    justify-content: flex-start;
    gap: 12px;
  }

  .nav-link {
    font-size: 12px;
    padding: 6px 10px;
  }
}
</style>
