<template>
  <div class="design-theme-page">
    <div v-if="!currentTheme">
      <h1 class="doc-title">🎨 设计主题</h1>
      <p class="doc-subtitle">13 种不同风格的 UI 设计系统，每种主题包含 CSS 核心代码和组件封装提示词</p>

      <div class="theme-grid">
        <router-link
          v-for="theme in designThemes"
          :key="theme.id"
          :to="`/design/${theme.id}`"
          class="theme-card"
        >
          <div class="theme-preview" :style="{ background: theme.bg }">
            <div class="theme-dots">
              <span v-for="(c, i) in theme.colors.slice(0, 5)" :key="i" :style="{ background: c }"></span>
            </div>
          </div>
          <div class="theme-info">
            <div class="theme-name">{{ theme.nameZh }}</div>
            <div class="theme-en">{{ theme.name }}</div>
            <span class="tag" :class="`tag-${theme.tagType}`">{{ theme.tag }}</span>
          </div>
        </router-link>
      </div>
    </div>

    <div v-else>
      <div class="theme-breadcrumb">
        <router-link to="/design">设计主题</router-link>
        <span> / </span>
        <span>{{ currentTheme.nameZh }}</span>
      </div>

      <h1 class="doc-title">{{ currentTheme.nameZh }} <span class="theme-tag" :class="`tag-${currentTheme.tagType}`">{{ currentTheme.tag }}</span></h1>
      <p class="doc-subtitle">{{ currentTheme.desc }}</p>

      <div class="doc-section">
        <h2 class="doc-section-title">🎨 配色方案</h2>
        <div class="color-palette">
          <div v-for="(color, i) in currentTheme.colors" :key="i" class="color-swatch">
            <div class="color-block" :style="{ background: color }"></div>
            <code>{{ color }}</code>
          </div>
        </div>
      </div>

      <div class="doc-section">
        <h2 class="doc-section-title">✨ 核心特性</h2>
        <ul class="feature-list">
          <li v-for="(f, i) in currentTheme.features" :key="i">{{ f }}</li>
        </ul>
      </div>

      <div class="doc-section">
        <h2 class="doc-section-title">📝 CSS 核心代码</h2>
        <CodeBlock :code="currentTheme.cssSnippet" />
      </div>

      <div class="doc-section">
        <h2 class="doc-section-title">🤖 组件封装提示词</h2>
        <PromptTemplate :prompt="currentTheme.prompt" />
      </div>

      <div class="doc-section">
        <h2 class="doc-section-title">📋 快速导航</h2>
        <div class="theme-nav">
          <router-link
            v-for="theme in designThemes"
            :key="theme.id"
            :to="`/design/${theme.id}`"
            class="theme-nav-item"
            :class="{ active: theme.id === currentTheme.id }"
          >
            <span class="nav-dot" :style="{ background: theme.colors[0] }"></span>
            {{ theme.nameZh }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { designThemes, getThemeById } from '../data/themes'
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const route = useRoute()
const currentTheme = computed(() => {
  const id = route.params.id as string
  return id ? getThemeById(id) : null
})
</script>

<style scoped>
.theme-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 32px;
}

.theme-card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
}

.theme-card:hover {
  border-color: #58a6ff;
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

.theme-preview {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-dots {
  display: flex;
  gap: 8px;
}

.theme-dots span {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.theme-info {
  padding: 16px;
}

.theme-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #f0f6fc;
}

.theme-en {
  font-size: 0.8rem;
  color: #8b949e;
  margin-bottom: 8px;
}

.theme-breadcrumb {
  margin-bottom: 16px;
  color: #8b949e;
}

.theme-breadcrumb a {
  color: #58a6ff;
  text-decoration: none;
}

.theme-tag {
  margin-left: 12px;
  font-size: 0.75rem;
  padding: 2px 10px;
  border-radius: 20px;
  vertical-align: middle;
}

.color-palette {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.color-swatch {
  text-align: center;
}

.color-block {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  margin-bottom: 8px;
  border: 1px solid #30363d;
}

.color-swatch code {
  font-size: 0.75rem;
}

.feature-list {
  padding-left: 20px;
}

.feature-list li {
  color: #c9d1d9;
  margin-bottom: 8px;
  line-height: 1.6;
}

.theme-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.theme-nav-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 20px;
  color: #c9d1d9;
  text-decoration: none;
  font-size: 0.85rem;
  transition: all 0.15s;
}

.theme-nav-item:hover {
  border-color: #58a6ff;
  color: #f0f6fc;
}

.theme-nav-item.active {
  background: rgba(88, 166, 255, 0.15);
  border-color: #58a6ff;
  color: #58a6ff;
}

.nav-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

@media (max-width: 900px) {
  .theme-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .theme-grid {
    grid-template-columns: 1fr;
  }
}
</style>
