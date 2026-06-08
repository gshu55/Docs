<template>
  <div class="design-tokens-page">
    <h1 class="doc-title">🎫 设计令牌</h1>
    <p class="doc-subtitle">CSS 变量驱动的设计系统 — 统一视觉语言，支持多主题无缝切换</p>

    <div class="doc-section">
      <h2 class="doc-section-title">🎨 颜色令牌</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">语义化颜色命名</h3>
        <pre><code>:root {
  /* 品牌色 */
  --color-primary: #8B7FD4;
  --color-primary-hover: #A89BE0;
  --color-primary-active: #6B5FB8;

  /* 背景色 */
  --color-bg-page: #0D1117;
  --color-bg-card: #161B22;
  --color-bg-elevated: #21262D;

  /* 文字色 */
  --color-text-primary: #F0F6FC;
  --color-text-secondary: #8B949E;
  --color-text-tertiary: #6E7681;

  /* 边框与分割线 */
  --color-border: #30363D;
  --color-divider: #21262D;

  /* 状态色 */
  --color-success: #3FB950;
  --color-warning: #D29922;
  --color-error: #F85149;
  --color-info: #58A6FF;
}</code></pre>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">📐 尺寸令牌</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">间距与圆角</h3>
        <pre><code>:root {
  /* 间距 */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-xxl: 48px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* 组件尺寸 */
  --height-button-sm: 28px;
  --height-button-md: 36px;
  --height-button-lg: 44px;
  --height-input: 36px;
}</code></pre>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🌑 阴影与效果</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">阴影层级</h3>
        <pre><code>:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.2);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.25);

  /* 毛玻璃 */
  --blur-sm: 4px;
  --blur-md: 12px;
  --blur-lg: 24px;
}</code></pre>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">⚡ 使用示例</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">组件中引用</h3>
        <pre><code>.glass-card {
  background: var(--color-bg-card);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border);
}

.glass-card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}</code></pre>
      </div>
      <div class="doc-card">
        <h3 class="doc-card-title">主题切换</h3>
        <pre><code>/* 默认主题 */
:root {
  --color-primary: #8B7FD4;
}

/* 赛博朋克主题 */
[data-theme="cyberpunk"] {
  --color-primary: #FF00FF;
  --color-bg-page: #0A0A0F;
  --shadow-md: 0 0 20px rgba(255, 0, 255, 0.3);
}</code></pre>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">✅ Token 设计原则</h2>
      <div class="doc-card">
        <div class="checklist">
          <label class="check-item"><input type="checkbox"> 使用语义化命名，不绑定具体色值</label>
          <label class="check-item"><input type="checkbox"> 同一组件引用相同 Token，保持视觉一致</label>
          <label class="check-item"><input type="checkbox"> 主题切换只改 Token 值，不改组件代码</label>
          <label class="check-item"><input type="checkbox"> Token 变更需同步更新文档</label>
          <label class="check-item"><input type="checkbox"> 提供浅色/深色/高对比度模式</label>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
pre {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  font-family: 'SFMono-Regular', Consolas, monospace;
  font-size: 0.85rem;
  color: #c9d1d9;
}

.checklist {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 10px;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #c9d1d9;
  font-size: 0.9rem;
  cursor: pointer;
}

.check-item:hover {
  border-color: #58a6ff;
}

.check-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #58a6ff;
}
</style>
