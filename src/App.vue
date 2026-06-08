<template>
  <div class="app">
    <SideNav />
    <div class="top-bar">
      <div class="search-trigger" @click="showSearch = true">
        <span class="search-icon">🔍</span>
        <span class="search-text">搜索...</span>
        <span class="search-shortcut">Ctrl K</span>
      </div>
    </div>
    <CommandPalette v-model:visible="showSearch" />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SideNav from './components/SideNav.vue'
import CommandPalette from './components/CommandPalette.vue'

const showSearch = ref(false)

const onKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    showSearch.value = true
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #0d1117;
  color: #c9d1d9;
  line-height: 1.6;
}

/* ===== 全局滚动条美化 ===== */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #0d1117;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #30363d;
  border-radius: 4px;
  border: 2px solid #0d1117;
}

::-webkit-scrollbar-thumb:hover {
  background: #484f58;
}

::-webkit-scrollbar-corner {
  background: #0d1117;
}

/* Firefox 滚动条 */
* {
  scrollbar-width: thin;
  scrollbar-color: #30363d #0d1117;
}

.app {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  margin-left: 260px;
  padding: 72px 40px 32px;
  max-width: 1200px;
}

.top-bar {
  position: fixed;
  top: 0;
  left: 260px;
  right: 0;
  height: 56px;
  background: rgba(13, 17, 23, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #30363d;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 24px;
  z-index: 50;
}

.search-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #8b949e;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.15s;
  min-width: 180px;
}

.search-trigger:hover {
  border-color: #484f58;
  color: #c9d1d9;
}

.search-icon {
  font-size: 0.9rem;
}

.search-text {
  flex: 1;
}

.search-shortcut {
  font-size: 0.7rem;
  background: #21262d;
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid #30363d;
}

@media (max-width: 768px) {
  .top-bar {
    left: 0;
    padding: 0 16px;
  }

  .search-text,
  .search-shortcut {
    display: none;
  }

  .search-trigger {
    min-width: auto;
    padding: 8px;
  }

  .main-content {
    margin-left: 0;
    padding: 72px 16px 20px;
  }
}

/* 通用文档样式 */
.doc-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #f0f6fc;
  margin-bottom: 8px;
}

.doc-subtitle {
  font-size: 1rem;
  color: #8b949e;
  margin-bottom: 32px;
}

.doc-section {
  margin-bottom: 48px;
}

.doc-section-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: #f0f6fc;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #30363d;
}

.doc-card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}

.doc-card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #58a6ff;
  margin-bottom: 12px;
}

/* 代码块 */
pre {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 0.85rem;
  line-height: 1.6;
}

code {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 0.85rem;
}

:not(pre) > code {
  background: rgba(110, 118, 129, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
  color: #ff7b72;
}

/* 表格 */
table {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
}

th, td {
  padding: 10px 14px;
  text-align: left;
  border: 1px solid #30363d;
}

th {
  background: #21262d;
  font-weight: 600;
  color: #f0f6fc;
}

tr:nth-child(even) {
  background: rgba(22, 27, 34, 0.5);
}

/* 标签 */
.tag {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  margin-right: 6px;
}

.tag-light { background: rgba(56, 139, 253, 0.15); color: #58a6ff; }
.tag-dark { background: rgba(139, 148, 158, 0.15); color: #8b949e; }
.tag-neon { background: rgba(210, 105, 255, 0.15); color: #d269ff; }
.tag-warm { background: rgba(255, 165, 0, 0.15); color: #ffa500; }
.tag-bold { background: rgba(255, 99, 71, 0.15); color: #ff6347; }
.tag-soft { background: rgba(144, 238, 144, 0.15); color: #90ee90; }
.tag-sweet { background: rgba(255, 105, 180, 0.15); color: #ff69b4; }

/* 提示词区块 */
.prompt-block {
  background: linear-gradient(135deg, rgba(88, 166, 255, 0.05), rgba(139, 92, 246, 0.05));
  border: 1px solid rgba(88, 166, 255, 0.2);
  border-radius: 12px;
  padding: 20px;
  margin: 16px 0;
}

.prompt-block h4 {
  color: #58a6ff;
  margin-bottom: 12px;
  font-size: 1rem;
}

.prompt-block ol, .prompt-block ul {
  padding-left: 20px;
}

.prompt-block li {
  margin-bottom: 8px;
  color: #c9d1d9;
}

/* 预览区域 */
.preview-box {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 24px;
  margin: 16px 0;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 复制按钮 */
.copy-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #21262d;
  border: 1px solid #30363d;
  color: #8b949e;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.copy-btn:hover {
  background: #30363d;
  color: #f0f6fc;
}

.code-wrapper {
  position: relative;
}
</style>
