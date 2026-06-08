<template>
  <div>
    <h1 class="doc-title">📐 布局大全</h1>
    <p class="doc-subtitle">Flexbox 和 CSS Grid 从基础到复杂的全方位布局方案</p>

    <div class="doc-section">
      <h2 class="doc-section-title">Flexbox 布局</h2>
      <div class="doc-card">
        <div class="doc-card-title">水平居中布局</div>
        <CodeBlock :code="flexCenter" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">两端对齐布局</div>
        <CodeBlock :code="flexBetween" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">等高列布局</div>
        <CodeBlock :code="flexEqual" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">CSS Grid 布局</h2>
      <div class="doc-card">
        <div class="doc-card-title">响应式网格</div>
        <CodeBlock :code="gridResponsive" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">圣杯布局</div>
        <CodeBlock :code="gridHolyGrail" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">瀑布流布局</div>
        <CodeBlock :code="gridMasonry" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🤖 布局组件封装提示词</h2>
      <PromptTemplate :prompt="layoutPrompt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const flexCenter = `/* 水平垂直居中 */
.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}`

const flexBetween = `/* 两端对齐 */
.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}`

const flexEqual = `/* 等高列 */
.flex-equal {
  display: flex;
  gap: 16px;
}
.flex-equal > * {
  flex: 1;
}`

const gridResponsive = `/* 响应式网格 */
.grid-responsive {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}`

const gridHolyGrail = `/* 圣杯布局 */
.holy-grail {
  display: grid;
  grid-template:
    "header header header" auto
    "nav    main   aside" 1fr
    "footer footer footer" auto
    / 200px 1fr 200px;
  min-height: 100vh;
  gap: 16px;
}`

const gridMasonry = `/* 瀑布流 */
.masonry {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 10px;
  gap: 16px;
}
.masonry-item:nth-child(3n+1) { grid-row: span 8; }
.masonry-item:nth-child(3n+2) { grid-row: span 10; }
.masonry-item:nth-child(3n+3) { grid-row: span 6; }`

const layoutPrompt = {
  goal: '封装一套通用布局组件，支持 Flexbox 和 CSS Grid 两种模式，适用于后台管理系统、仪表盘、内容展示等场景。',
  responsibilities: [
    '提供 Flex 布局容器（水平/垂直/居中/两端对齐）',
    '提供 Grid 布局容器（响应式/固定列/瀑布流）',
    '支持间距（gap）、对齐（align/justify）配置',
    '不处理子组件内容，仅负责空间分配',
  ],
  props: [
    { name: 'type', type: "'flex' | 'grid'", default: "'flex'", desc: '布局类型' },
    { name: 'direction', type: "'row' | 'column'", default: "'row'", desc: 'Flex 方向' },
    { name: 'justify', type: 'string', default: "'start'", desc: '主轴对齐' },
    { name: 'align', type: 'string', default: "'start'", desc: '交叉轴对齐' },
    { name: 'gap', type: 'number | string', default: '16', desc: '间距' },
    { name: 'cols', type: 'number', default: '3', desc: 'Grid 列数' },
    { name: 'responsive', type: 'boolean', default: 'true', desc: '是否响应式' },
  ],
  styles: [
    'Flex 布局使用 display: flex + gap',
    'Grid 布局使用 display: grid + grid-template-columns',
    '响应式使用 auto-fit + minmax',
    '间距统一使用 gap 属性',
    '支持嵌套使用',
  ],
  deliverables: [
    'Vue3 布局组件（Flex / Grid / Stack）',
    'TypeScript 类型定义',
    '响应式断点配置',
    '使用示例',
  ],
  boundaries: [
    '不处理子组件的样式和逻辑',
    'Grid 瀑布流需要固定行高基准',
    '过度嵌套布局会影响性能',
    '需测试各浏览器兼容性',
  ],
}
</script>
