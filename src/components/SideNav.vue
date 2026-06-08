<template>
  <nav class="side-nav">
    <div class="nav-header">
      <div class="logo">🎨</div>
      <div class="logo-text">UI 设计文档</div>
    </div>

    <div class="nav-menu">
      <!-- 一级菜单项 -->
      <div
        v-for="item in menuItems"
        :key="item.id"
        class="nav-menu-item"
      >
        <!-- 有子菜单的一级项 -->
        <template v-if="item.children">
          <div
            class="nav-menu-title"
            :class="{ active: isActive(item), expanded: isExpanded(item.id) }"
            @click="toggleExpand(item.id)"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span class="nav-label">{{ item.label }}</span>
            <span class="nav-arrow">▸</span>
          </div>

          <transition name="slide">
            <div v-if="isExpanded(item.id)" class="nav-submenu">
              <div
                v-for="child in item.children"
                :key="child.id"
                class="nav-submenu-item"
              >
                <!-- 有子菜单的二级项 -->
                <template v-if="child.children">
                  <div
                    class="nav-submenu-title"
                    :class="{ active: isActive(child), expanded: isExpanded(child.id) }"
                    @click="toggleExpand(child.id)"
                  >
                    <span v-if="child.icon" class="nav-icon">{{ child.icon }}</span>
                    <span class="nav-label">{{ child.label }}</span>
                    <span class="nav-arrow">▸</span>
                  </div>

                  <transition name="slide">
                    <div v-if="isExpanded(child.id)" class="nav-thirdmenu">
                      <router-link
                        v-for="grandchild in child.children"
                        :key="grandchild.id"
                        :to="grandchild.path || '/'"
                        class="nav-thirdmenu-link"
                        :class="{ active: isRouteActive(grandchild.path) }"
                      >
                        <span v-if="grandchild.dotColor" class="nav-dot-small" :style="{ background: grandchild.dotColor }"></span>
                        <span class="nav-label">{{ grandchild.label }}</span>
                        <span v-if="grandchild.tag" class="nav-tag-small" :class="`tag-${grandchild.tagType}`">{{ grandchild.tag }}</span>
                      </router-link>
                    </div>
                  </transition>
                </template>

                <!-- 无子菜单的二级项 -->
                <router-link
                  v-else
                  :to="child.path || '/'"
                  class="nav-submenu-link"
                  :class="{ active: isRouteActive(child.path) }"
                >
                  <span v-if="child.dotColor" class="nav-dot" :style="{ background: child.dotColor }"></span>
                  <span v-else-if="child.icon" class="nav-icon">{{ child.icon }}</span>
                  <span class="nav-label">{{ child.label }}</span>
                  <span v-if="child.tag" class="nav-tag" :class="`tag-${child.tagType}`">{{ child.tag }}</span>
                </router-link>
              </div>
            </div>
          </transition>
        </template>

        <!-- 无子菜单的一级项 -->
        <router-link
          v-else
          :to="item.path || '/'"
          class="nav-menu-link"
          :class="{ active: isRouteActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </router-link>
      </div>
    </div>

    <!-- 底部信息 -->
    <div class="nav-footer">
      <div class="nav-footer-text">v1.0 · 13 主题 × 16 组件</div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 当前展开的菜单项
const expandedIds = ref<Set<string>>(new Set())

// 初始化：根据当前路由展开对应父菜单
const initExpanded = () => {
  const currentPath = route.path
  menuItems.forEach(item => {
    if (item.children) {
      item.children.forEach(child => {
        if (child.path && currentPath === child.path) {
          expandedIds.value.add(item.id)
        }
        if (child.children) {
          child.children.forEach(grandchild => {
            if (grandchild.path && currentPath === grandchild.path) {
              expandedIds.value.add(item.id)
              expandedIds.value.add(child.id)
            }
          })
        }
      })
    }
  })
}

watch(() => route.path, initExpanded, { immediate: true })

const isExpanded = (id: string) => expandedIds.value.has(id)

const toggleExpand = (id: string) => {
  if (expandedIds.value.has(id)) {
    expandedIds.value.delete(id)
  } else {
    expandedIds.value.add(id)
  }
}

const isRouteActive = (path?: string) => {
  if (!path) return false
  return route.path === path
}

const isActive = (item: MenuItem) => {
  if (item.path) return isRouteActive(item.path)
  if (item.children) {
    return item.children.some(child => {
      if (child.path) return isRouteActive(child.path)
      if (child.children) {
        return child.children.some(g => isRouteActive(g.path))
      }
      return false
    })
  }
  return false
}

// 菜单数据结构
interface MenuItem {
  id: string
  label: string
  icon?: string
  path?: string
  dotColor?: string
  tag?: string
  tagType?: string
  children?: MenuItem[]
}

const menuItems: MenuItem[] = [
  {
    id: 'overview',
    label: '概览',
    icon: '📋',
    children: [
      { id: 'home', label: '首页', icon: '🏠', path: '/' },
      { id: 'prompt-guide', label: '组件封装指南', icon: '📝', path: '/prompt-guide' },
    ],
  },
  {
    id: 'themes',
    label: '设计主题',
    icon: '🎨',
    children: [
      {
        id: 'light-themes',
        label: 'Light 风格',
        icon: '☀️',
        children: [
          { id: 'glassmorphism', label: '玻璃拟态', dotColor: '#8B7FD4', tag: 'Light', tagType: 'light', path: '/design/glassmorphism' },
          { id: 'material', label: 'Material 3', dotColor: '#6750A4', tag: 'Light', tagType: 'light', path: '/design/material' },
          { id: 'apple', label: '苹果 HIG', dotColor: '#007AFF', tag: 'Light', tagType: 'light', path: '/design/apple' },
          { id: 'fluent', label: '微软 Fluent', dotColor: '#60CDFF', tag: 'Light', tagType: 'light', path: '/design/fluent' },
        ],
      },
      {
        id: 'dark-themes',
        label: 'Dark 风格',
        icon: '🌙',
        children: [
          { id: 'cyberpunk', label: '赛博朋克', dotColor: '#FF00FF', tag: 'Dark', tagType: 'dark', path: '/design/cyberpunk' },
          { id: 'liquid-glass', label: '液态玻璃', dotColor: '#7B68EE', tag: 'Dark', tagType: 'dark', path: '/design/liquid-glass' },
          { id: 'dark', label: '深色高级', dotColor: '#6C63FF', tag: 'Dark', tagType: 'dark', path: '/design/dark' },
          { id: 'synthwave', label: '合成波复古', dotColor: '#FF00FF', tag: 'Neon', tagType: 'neon', path: '/design/synthwave' },
        ],
      },
      {
        id: 'soft-themes',
        label: '柔和风格',
        icon: '🌸',
        children: [
          { id: 'neumorphism', label: '新拟态', dotColor: '#E0E5EC', tag: 'Soft', tagType: 'soft', path: '/design/neumorphism' },
          { id: 'zen', label: '和风侘寂', dotColor: '#B8865F', tag: 'Warm', tagType: 'warm', path: '/design/zen' },
          { id: 'terra', label: '大地色系', dotColor: '#C0583A', tag: 'Warm', tagType: 'warm', path: '/design/terra' },
          { id: 'kawaii', label: '可爱风', dotColor: '#FF8FAB', tag: 'Sweet', tagType: 'sweet', path: '/design/kawaii' },
        ],
      },
      {
        id: 'bold-themes',
        label: '个性风格',
        icon: '🔥',
        children: [
          { id: 'brutalism', label: '新粗野主义', dotColor: '#FF3333', tag: 'Bold', tagType: 'bold', path: '/design/brutalism' },
        ],
      },
    ],
  },
  {
    id: 'tech',
    label: '技术专题',
    icon: '🔧',
    children: [
      { id: 'layout', label: '布局大全', icon: '📐', path: '/layout' },
      { id: 'animation', label: '动画集锦', icon: '🌀', path: '/animation' },
      { id: 'effects', label: '特效画廊', icon: '✨', path: '/effects' },
      { id: 'interaction', label: '交互示例', icon: '🖱️', path: '/interaction' },
      { id: 'svg', label: 'SVG 艺术', icon: '✏️', path: '/svg' },
      { id: 'performance', label: '性能优化', icon: '⚡', path: '/performance' },
    ],
  },
  {
    id: 'docs',
    label: '技术文档',
    icon: '📚',
    children: [
      { id: 'dev-spec', label: '开发规范', icon: '📖', path: '/docs/dev-spec' },
      { id: 'design-tokens', label: '设计令牌', icon: '🎫', path: '/docs/design-tokens' },
      { id: 'changelog', label: '版本日志', icon: '📋', path: '/docs/changelog' },
    ],
  },
]
</script>

<style scoped>
.side-nav {
  position: fixed;
  left: 0;
  top: 0;
  width: 260px;
  height: 100vh;
  background: #161b22;
  border-right: 1px solid #30363d;
  overflow-y: auto;
  padding: 20px 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
}

/* 侧边栏独立滚动条 */
.side-nav::-webkit-scrollbar {
  width: 6px;
}

.side-nav::-webkit-scrollbar-track {
  background: transparent;
}

.side-nav::-webkit-scrollbar-thumb {
  background: #21262d;
  border-radius: 3px;
}

.side-nav::-webkit-scrollbar-thumb:hover {
  background: #30363d;
}

.nav-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px 20px;
  border-bottom: 1px solid #30363d;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.logo {
  font-size: 1.8rem;
}

.logo-text {
  font-size: 1.1rem;
  font-weight: 700;
  color: #f0f6fc;
}

.nav-menu {
  flex: 1;
  padding: 0 12px;
}

/* ===== 一级菜单 ===== */
.nav-menu-item {
  margin-bottom: 4px;
}

.nav-menu-title,
.nav-menu-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  color: #c9d1d9;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
  user-select: none;
}

.nav-menu-title:hover,
.nav-menu-link:hover {
  background: rgba(88, 166, 255, 0.08);
  color: #f0f6fc;
}

.nav-menu-title.active,
.nav-menu-link.active {
  background: rgba(88, 166, 255, 0.12);
  color: #58a6ff;
}

.nav-menu-title .nav-arrow {
  margin-left: auto;
  font-size: 0.7rem;
  color: #8b949e;
  transition: transform 0.2s;
}

.nav-menu-title.expanded .nav-arrow {
  transform: rotate(90deg);
}

/* ===== 二级菜单 ===== */
.nav-submenu {
  padding-left: 8px;
  margin-top: 2px;
}

.nav-submenu-item {
  margin-bottom: 2px;
}

.nav-submenu-title,
.nav-submenu-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px 7px 14px;
  color: #8b949e;
  text-decoration: none;
  font-size: 0.85rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s;
  user-select: none;
}

.nav-submenu-title:hover,
.nav-submenu-link:hover {
  background: rgba(88, 166, 255, 0.06);
  color: #c9d1d9;
}

.nav-submenu-title.active,
.nav-submenu-link.active {
  background: rgba(88, 166, 255, 0.1);
  color: #58a6ff;
}

.nav-submenu-title .nav-arrow {
  margin-left: auto;
  font-size: 0.65rem;
  color: #6e7681;
  transition: transform 0.2s;
}

.nav-submenu-title.expanded .nav-arrow {
  transform: rotate(90deg);
}

/* ===== 三级菜单 ===== */
.nav-thirdmenu {
  padding-left: 12px;
  margin-top: 2px;
}

.nav-thirdmenu-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 18px;
  color: #6e7681;
  text-decoration: none;
  font-size: 0.82rem;
  border-radius: 6px;
  transition: all 0.15s;
}

.nav-thirdmenu-link:hover {
  background: rgba(88, 166, 255, 0.05);
  color: #c9d1d9;
}

.nav-thirdmenu-link.active {
  background: rgba(88, 166, 255, 0.08);
  color: #58a6ff;
}

/* ===== 通用元素 ===== */
.nav-icon {
  font-size: 1rem;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.nav-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.nav-dot-small {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.nav-tag,
.nav-tag-small {
  margin-left: auto;
  font-size: 0.65rem;
  padding: 1px 6px;
  border-radius: 10px;
  font-weight: 500;
  flex-shrink: 0;
}

.nav-tag-small {
  font-size: 0.6rem;
  padding: 1px 5px;
}

/* 标签颜色 */
.tag-light { background: rgba(56, 139, 253, 0.15); color: #58a6ff; }
.tag-dark { background: rgba(139, 148, 158, 0.15); color: #8b949e; }
.tag-neon { background: rgba(210, 105, 255, 0.15); color: #d269ff; }
.tag-warm { background: rgba(255, 165, 0, 0.15); color: #ffa500; }
.tag-bold { background: rgba(255, 99, 71, 0.15); color: #ff6347; }
.tag-soft { background: rgba(144, 238, 144, 0.15); color: #90ee90; }
.tag-sweet { background: rgba(255, 105, 180, 0.15); color: #ff69b4; }

/* ===== 展开动画 ===== */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 800px;
}

/* ===== 底部信息 ===== */
.nav-footer {
  padding: 16px 20px;
  border-top: 1px solid #30363d;
  margin-top: auto;
  flex-shrink: 0;
}

.nav-footer-text {
  font-size: 0.75rem;
  color: #484f58;
  text-align: center;
}

/* ===== 移动端 ===== */
@media (max-width: 768px) {
  .side-nav {
    transform: translateX(-100%);
    transition: transform 0.3s;
  }
}
</style>
