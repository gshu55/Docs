<template>
  <div>
    <h1 class="doc-title">🖱️ 交互示例</h1>
    <p class="doc-subtitle">Hover 效果、3D 变换、视差滚动、拖拽反馈等交互动画</p>

    <div class="doc-section">
      <h2 class="doc-section-title">Hover 效果</h2>
      <div class="doc-card">
        <div class="doc-card-title">按钮 Hover 效果</div>
        <CodeBlock :code="hoverButtonCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">卡片 Hover 效果</div>
        <CodeBlock :code="hoverCardCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">3D 变换</h2>
      <div class="doc-card">
        <div class="doc-card-title">3D 卡片悬停</div>
        <CodeBlock :code="card3dCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">鼠标跟随 3D 倾斜</div>
        <CodeBlock :code="tilt3dCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🤖 交互组件封装提示词</h2>
      <PromptTemplate :prompt="interactionPrompt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const hoverButtonCode = `/* 按钮 Hover */
.btn-hover {
  background: #007AFF;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.btn-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 122, 255, 0.4);
}

.btn-hover:active {
  transform: scale(0.96);
}`

const hoverCardCode = `/* 卡片 Hover */
.card-hover {
  background: white;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}`

const card3dCode = `/* 3D 卡片悬停 */
.card-3d {
  perspective: 1000px;
}

.card-3d-inner {
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.card-3d:hover .card-3d-inner {
  transform: rotateY(10deg) rotateX(5deg);
}`

const tilt3dCode = `/* 鼠标跟随 3D 倾斜 */
.tilt-card {
  transform-style: preserve-3d;
  transition: transform 0.1s;
}

/* JS 控制 */
// element.addEventListener('mousemove', (e) => {
//   const rect = element.getBoundingClientRect();
//   const x = e.clientX - rect.left;
//   const y = e.clientY - rect.top;
//   const centerX = rect.width / 2;
//   const centerY = rect.height / 2;
//   const rotateX = (y - centerY) / 10;
//   const rotateY = (centerX - x) / 10;
//   element.style.transform = \`rotateX(\${rotateX}deg) rotateY(\${rotateY}deg)\`;
// });`

const interactionPrompt = {
  goal: '封装一套交互效果组件库，提供 Hover、3D 变换、视差滚动、拖拽等交互，支持自定义触发条件和动画参数。',
  responsibilities: [
    '提供 Hover 效果（缩放/位移/阴影/颜色变化）',
    '提供 3D 变换效果（旋转/倾斜/翻转）',
    '提供视差滚动效果',
    '提供拖拽交互反馈',
    '支持鼠标和触摸设备',
  ],
  props: [
    { name: 'effect', type: 'string', default: "'hover'", desc: '交互类型' },
    { name: 'intensity', type: 'number', default: '1', desc: '效果强度' },
    { name: 'duration', type: 'number', default: '300', desc: '动画时长（ms）' },
    { name: 'easing', type: 'string', default: "'ease'", desc: '缓动函数' },
  ],
  styles: [
    'Hover 使用 CSS transition',
    '3D 效果使用 transform-style: preserve-3d',
    '视差使用 transform: translateY + scroll 监听',
    '拖拽使用 pointer-events + transform',
    '支持 touch-action 优化触摸体验',
  ],
  deliverables: [
    'Vue3 交互组件集',
    '3D 变换工具函数',
    '视差滚动 Hook',
    '使用示例',
  ],
  boundaries: [
    '3D 效果在低端设备上性能有限',
    '视差滚动需要节流处理',
    '拖拽交互需处理边界情况',
    '需测试各浏览器兼容性',
  ],
}
</script>
