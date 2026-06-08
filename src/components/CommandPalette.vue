<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="command-palette-overlay" @click="close">
        <div class="command-palette" @click.stop>
          <div class="command-input-wrapper">
            <span class="command-search-icon">🔍</span>
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="command-input"
              placeholder="搜索页面、主题、组件..."
              @keydown.down.prevent="moveDown"
              @keydown.up.prevent="moveUp"
              @keydown.enter.prevent="selectActive"
              @keydown.esc.prevent="close"
            />
            <span class="command-shortcut">ESC</span>
          </div>

          <div v-if="filteredGroups.length" class="command-results">
            <div
              v-for="group in filteredGroups"
              :key="group.label"
              class="command-group"
            >
              <div class="command-group-label">{{ group.label }}</div>
              <div
                v-for="item in group.items"
                :key="item.id"
                class="command-item"
                :class="{ active: activeId === item.id }"
                @click="goTo(item)"
                @mouseenter="activeId = item.id"
              >
                <span class="command-item-icon">{{ item.icon }}</span>
                <div class="command-item-content">
                  <div class="command-item-title">{{ item.title }}</div>
                  <div v-if="item.subtitle" class="command-item-subtitle">{{ item.subtitle }}</div>
                </div>
                <span v-if="item.tag" class="command-item-tag" :class="`tag-${item.tagType}`">{{ item.tag }}</span>
              </div>
            </div>
          </div>

          <div v-else-if="query" class="command-empty">
            未找到 "{{ query }}" 相关结果
          </div>

          <div class="command-footer">
            <span class="command-hint">
              <kbd>↑</kbd><kbd>↓</kbd> 选择
              <kbd>↵</kbd> 跳转
              <kbd>esc</kbd> 关闭
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
}>()

const router = useRouter()
const query = ref('')
const activeId = ref('')
const inputRef = ref<HTMLInputElement>()

interface SearchItem {
  id: string
  title: string
  subtitle?: string
  icon: string
  path: string
  tag?: string
  tagType?: string
}

interface SearchGroup {
  label: string
  items: SearchItem[]
}

const searchData: SearchGroup[] = [
  {
    label: '概览',
    items: [
      { id: 'home', title: '首页', icon: '🏠', path: '/' },
      { id: 'prompt-guide', title: '组件封装指南', icon: '📝', path: '/prompt-guide' },
    ],
  },
  {
    label: '设计主题',
    items: [
      { id: 'glassmorphism', title: '玻璃拟态', subtitle: 'Glassmorphism 毛玻璃效果', icon: '🔮', path: '/design/glassmorphism', tag: 'Light', tagType: 'light' },
      { id: 'cyberpunk', title: '赛博朋克', subtitle: 'Cyberpunk 霓虹发光效果', icon: '🤖', path: '/design/cyberpunk', tag: 'Dark', tagType: 'dark' },
      { id: 'neumorphism', title: '新拟态', subtitle: 'Neumorphism 浮雕阴影效果', icon: '🧊', path: '/design/neumorphism', tag: 'Soft', tagType: 'soft' },
      { id: 'liquid-glass', title: '液态玻璃', subtitle: 'Liquid Glass 水滴玻璃质感', icon: '💧', path: '/design/liquid-glass', tag: 'Dark', tagType: 'dark' },
      { id: 'material', title: 'Material 3', subtitle: 'Google Material Design 规范', icon: '📱', path: '/design/material', tag: 'Light', tagType: 'light' },
      { id: 'apple', title: '苹果 HIG', subtitle: 'Apple 人机界面指南', icon: '🍎', path: '/design/apple', tag: 'Light', tagType: 'light' },
      { id: 'brutalism', title: '新粗野主义', subtitle: 'Neo-Brutalism 粗边框硬阴影', icon: '🧱', path: '/design/brutalism', tag: 'Bold', tagType: 'bold' },
      { id: 'fluent', title: '微软 Fluent', subtitle: 'Fluent Design 亚克力效果', icon: '🪟', path: '/design/fluent', tag: 'Light', tagType: 'light' },
      { id: 'zen', title: '和风侘寂', subtitle: 'Zen Wabi-sabi 留白素雅', icon: '🍵', path: '/design/zen', tag: 'Warm', tagType: 'warm' },
      { id: 'dark', title: '深色高级', subtitle: 'Dark Premium 深邃发光', icon: '🌙', path: '/design/dark', tag: 'Dark', tagType: 'dark' },
      { id: 'synthwave', title: '合成波复古', subtitle: 'Synthwave 80年代霓虹', icon: '🕹️', path: '/design/synthwave', tag: 'Neon', tagType: 'neon' },
      { id: 'terra', title: '大地色系', subtitle: 'Terra 自然陶土色', icon: '🏜️', path: '/design/terra', tag: 'Warm', tagType: 'warm' },
      { id: 'kawaii', title: '可爱风', subtitle: 'Kawaii 马卡龙粉嫩', icon: '🎀', path: '/design/kawaii', tag: 'Sweet', tagType: 'sweet' },
    ],
  },
  {
    label: '技术专题',
    items: [
      { id: 'layout', title: '布局大全', subtitle: 'Flex / Grid / 响应式布局', icon: '📐', path: '/layout' },
      { id: 'animation', title: '动画集锦', subtitle: 'CSS / JS / SVG 动画', icon: '🌀', path: '/animation' },
      { id: 'effects', title: '特效画廊', subtitle: '视觉特效与滤镜', icon: '✨', path: '/effects' },
      { id: 'interaction', title: '交互示例', subtitle: 'Hover / Focus / 手势交互', icon: '🖱️', path: '/interaction' },
      { id: 'svg', title: 'SVG 艺术', subtitle: '矢量图形与动画', icon: '✏️', path: '/svg' },
      { id: 'performance', title: '性能优化', subtitle: '加载 / 渲染 / JS / 网络优化', icon: '⚡', path: '/performance' },
    ],
  },
  {
    label: '技术文档',
    items: [
      { id: 'dev-spec', title: '开发规范', subtitle: 'Vue3 + TypeScript 组件规范', icon: '📖', path: '/docs/dev-spec' },
      { id: 'design-tokens', title: '设计令牌', subtitle: 'CSS 变量与设计系统', icon: '🎫', path: '/docs/design-tokens' },
      { id: 'changelog', title: '版本日志', subtitle: '更新记录与路线图', icon: '📋', path: '/docs/changelog' },
    ],
  },
]

const filteredGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return searchData

  return searchData
    .map(group => ({
      label: group.label,
      items: group.items.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.path.toLowerCase().includes(q)
      ),
    }))
    .filter(group => group.items.length > 0)
})

const flatItems = computed(() => filteredGroups.value.flatMap(g => g.items))

watch(() => flatItems.value, (items) => {
  if (items.length) {
    activeId.value = items[0].id
  } else {
    activeId.value = ''
  }
}, { immediate: true })

watch(() => props.visible, (visible) => {
  if (visible) {
    query.value = ''
    nextTick(() => inputRef.value?.focus())
  }
})

const moveDown = () => {
  const items = flatItems.value
  if (!items.length) return
  const idx = items.findIndex(i => i.id === activeId.value)
  const next = items[(idx + 1) % items.length]
  activeId.value = next.id
}

const moveUp = () => {
  const items = flatItems.value
  if (!items.length) return
  const idx = items.findIndex(i => i.id === activeId.value)
  const prev = items[(idx - 1 + items.length) % items.length]
  activeId.value = prev.id
}

const selectActive = () => {
  const item = flatItems.value.find(i => i.id === activeId.value)
  if (item) goTo(item)
}

const goTo = (item: SearchItem) => {
  router.push(item.path)
  close()
}

const close = () => {
  emit('update:visible', false)
}
</script>

<style scoped>
.command-palette-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 120px;
}

.command-palette {
  width: 640px;
  max-width: 90vw;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 14px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.command-input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid #30363d;
}

.command-search-icon {
  font-size: 1.1rem;
  opacity: 0.6;
}

.command-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #f0f6fc;
  font-size: 1rem;
  font-family: inherit;
}

.command-input::placeholder {
  color: #6e7681;
}

.command-shortcut {
  font-size: 0.7rem;
  color: #6e7681;
  background: #21262d;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid #30363d;
}

.command-results {
  max-height: 420px;
  overflow-y: auto;
  padding: 8px;
}

.command-group {
  margin-bottom: 8px;
}

.command-group-label {
  padding: 8px 12px 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.command-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.12s;
}

.command-item:hover,
.command-item.active {
  background: rgba(88, 166, 255, 0.12);
}

.command-item-icon {
  font-size: 1.2rem;
  width: 24px;
  text-align: center;
}

.command-item-content {
  flex: 1;
  min-width: 0;
}

.command-item-title {
  color: #f0f6fc;
  font-size: 0.9rem;
  font-weight: 500;
}

.command-item-subtitle {
  color: #6e7681;
  font-size: 0.78rem;
  margin-top: 2px;
}

.command-item-tag {
  font-size: 0.65rem;
  padding: 1px 7px;
  border-radius: 10px;
  font-weight: 500;
  flex-shrink: 0;
}

.command-empty {
  padding: 40px;
  text-align: center;
  color: #6e7681;
  font-size: 0.9rem;
}

.command-footer {
  padding: 10px 16px;
  border-top: 1px solid #30363d;
  background: #0d1117;
}

.command-hint {
  font-size: 0.75rem;
  color: #6e7681;
  display: flex;
  align-items: center;
  gap: 8px;
}

.command-hint kbd {
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 4px;
  padding: 2px 6px;
  font-family: inherit;
  font-size: 0.7rem;
}

/* 标签颜色 */
.tag-light { background: rgba(56, 139, 253, 0.15); color: #58a6ff; }
.tag-dark { background: rgba(139, 148, 158, 0.15); color: #8b949e; }
.tag-neon { background: rgba(210, 105, 255, 0.15); color: #d269ff; }
.tag-warm { background: rgba(255, 165, 0, 0.15); color: #ffa500; }
.tag-bold { background: rgba(255, 99, 71, 0.15); color: #ff6347; }
.tag-soft { background: rgba(144, 238, 144, 0.15); color: #90ee90; }
.tag-sweet { background: rgba(255, 105, 180, 0.15); color: #ff69b4; }

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
