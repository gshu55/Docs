<template>
  <div class="dev-spec-page">
    <h1 class="doc-title">📖 开发规范</h1>
    <p class="doc-subtitle">Vue3 + TypeScript 组件库开发规范与最佳实践</p>

    <div class="doc-section">
      <h2 class="doc-section-title">📁 项目结构规范</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">目录组织</h3>
        <pre><code>src/
├── components/          # 基础组件
│   ├── Button/
│   │   ├── Button.vue
│   │   ├── Button.spec.ts
│   │   └── index.ts
│   └── Card/
├── composables/         # 组合式函数
├── styles/             # 全局样式
│   ├── tokens.css      # 设计令牌
│   └── reset.css
├── utils/              # 工具函数
├── types/              # 类型定义
└── index.ts            # 库入口</code></pre>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">📝 命名规范</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">组件命名</h3>
        <ul>
          <li>组件文件使用大驼峰：<code>MyButton.vue</code></li>
          <li>组件名必须多个单词，避免与 HTML 标签冲突</li>
          <li>基础组件前缀统一：<code>GlassButton</code>、<code>CyberCard</code></li>
          <li>组合式函数使用 camelCase 并以 <code>use</code> 开头：<code>useTheme</code></li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🔧 组件开发规范</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">模板要求</h3>
        <ul>
          <li>使用 <code>&lt;script setup lang="ts"&gt;</code> 语法</li>
          <li>Props 必须定义类型和默认值</li>
          <li>事件使用 <code>defineEmits</code> 显式声明</li>
          <li>插槽使用 <code>defineSlots</code> 声明类型</li>
        </ul>
      </div>
      <div class="doc-card">
        <h3 class="doc-card-title">样式要求</h3>
        <ul>
          <li>组件只保留结构样式（display/position/size/padding）</li>
          <li>视觉样式（颜色/圆角/阴影）通过 CSS 变量控制</li>
          <li>使用 <code>scoped</code> 避免样式污染</li>
          <li>支持 <code>:deep()</code> 修改子组件样式</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">✅ 代码质量</h2>
      <div class="doc-card">
        <h3 class="doc-card-title">检查清单</h3>
        <div class="checklist">
          <label class="check-item"><input type="checkbox"> 所有 Props 都有类型定义</label>
          <label class="check-item"><input type="checkbox"> 复杂类型使用 interface 而非 any</label>
          <label class="check-item"><input type="checkbox"> 组件导出默认和命名两种形式</label>
          <label class="check-item"><input type="checkbox"> 编写单元测试覆盖核心逻辑</label>
          <label class="check-item"><input type="checkbox"> 文档包含 Props/Events/Slots 说明</label>
          <label class="check-item"><input type="checkbox"> 构建产物通过 Tree Shaking 测试</label>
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

ul {
  padding-left: 20px;
}

li {
  margin-bottom: 8px;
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
