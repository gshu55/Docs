<template>
  <div>
    <h1 class="doc-title">🌀 动画集锦</h1>
    <p class="doc-subtitle">打字机、液体融合、3D 翻转、呼吸光晕、波浪文字等精彩 CSS 动画</p>

    <div class="doc-section">
      <h2 class="doc-section-title">文字动画</h2>
      <div class="doc-card">
        <div class="doc-card-title">打字机效果</div>
        <CodeBlock :code="typewriterCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">波浪文字</div>
        <CodeBlock :code="wavyTextCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">视觉效果动画</h2>
      <div class="doc-card">
        <div class="doc-card-title">呼吸光晕</div>
        <CodeBlock :code="breathingGlowCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">液体融合（SVG Filter）</div>
        <CodeBlock :code="liquidFusionCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">3D 动画</h2>
      <div class="doc-card">
        <div class="doc-card-title">3D 翻转卡片</div>
        <CodeBlock :code="flipCardCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">旋转立方体</div>
        <CodeBlock :code="rotatingCubeCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🤖 动画组件封装提示词</h2>
      <PromptTemplate :prompt="animationPrompt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const typewriterCode = `/* 打字机效果 */
.typewriter {
  overflow: hidden;
  border-right: 3px solid #00FFFF;
  white-space: nowrap;
  animation: typing 3s steps(20) forwards, blink 0.7s step-end infinite;
}

@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes blink {
  50% { border-color: transparent; }
}`

const wavyTextCode = `/* 波浪文字 */
.wavy-text span {
  display: inline-block;
  animation: wave 1.2s ease-in-out infinite;
}
.wavy-text span:nth-child(1) { animation-delay: 0s; }
.wavy-text span:nth-child(2) { animation-delay: 0.15s; }
.wavy-text span:nth-child(3) { animation-delay: 0.3s; }

@keyframes wave {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}`

const breathingGlowCode = `/* 呼吸光晕 */
.breathing-glow {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #FF6B6B;
  box-shadow: 0 0 20px #FF6B6B;
  animation: breathe 2s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.3); opacity: 1; }
}`

const liquidFusionCode = `/* 液体融合 - SVG Filter */
.liquid-container {
  filter: url(#goo);
}

/* SVG 定义 */
<svg style="position: absolute; width: 0; height: 0;">
  <defs>
    <filter id="goo">
      <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
      <feColorMatrix in="blur" mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
      <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
    </filter>
  </defs>
</svg>`

const flipCardCode = `/* 3D 翻转卡片 */
.flip-card {
  width: 200px;
  height: 260px;
  perspective: 1000px;
}

.flip-inner {
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card:hover .flip-inner {
  transform: rotateY(180deg);
}

.flip-front, .flip-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 12px;
}

.flip-back {
  transform: rotateY(180deg);
}`

const rotatingCubeCode = `/* 旋转立方体 */
.cube-wrapper {
  width: 100px;
  height: 100px;
  perspective: 400px;
}

.cube {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: spin 6s linear infinite;
}

.cube-face {
  position: absolute;
  width: 100px;
  height: 100px;
  border: 2px solid rgba(255,255,255,0.3);
}

.face-front  { transform: translateZ(50px); }
.face-back   { transform: rotateY(180deg) translateZ(50px); }
.face-right  { transform: rotateY(90deg) translateZ(50px); }
.face-left   { transform: rotateY(-90deg) translateZ(50px); }
.face-top    { transform: rotateX(90deg) translateZ(50px); }
.face-bottom { transform: rotateX(-90deg) translateZ(50px); }

@keyframes spin {
  from { transform: rotateX(-15deg) rotateY(0deg); }
  to { transform: rotateX(-15deg) rotateY(360deg); }
}`

const animationPrompt = {
  goal: '封装一套 CSS 动画组件库，提供文字动画、视觉效果、3D 变换等常用动画，支持自定义时长、缓动函数和触发方式。',
  responsibilities: [
    '提供文字动画（打字机、波浪、渐变）组件',
    '提供视觉效果动画（光晕、脉冲、闪烁）',
    '提供 3D 变换动画（翻转、旋转、缩放）',
    '支持 CSS 和 JS 两种触发方式',
  ],
  props: [
    { name: 'type', type: 'string', default: "'fade'", desc: '动画类型' },
    { name: 'duration', type: 'number', default: '1000', desc: '动画时长（ms）' },
    { name: 'easing', type: 'string', default: "'ease'", desc: '缓动函数' },
    { name: 'delay', type: 'number', default: '0', desc: '延迟（ms）' },
    { name: 'trigger', type: "'auto' | 'hover' | 'scroll' | 'click'", default: "'auto'", desc: '触发方式' },
    { name: 'infinite', type: 'boolean', default: 'false', desc: '是否无限循环' },
  ],
  styles: [
    '优先使用 CSS @keyframes 实现',
    '复杂动画使用 Web Animations API',
    '支持 prefers-reduced-motion 媒体查询',
    '动画元素使用 will-change 优化',
    '支持交错动画（stagger）',
  ],
  deliverables: [
    'Vue3 动画组件集',
    'CSS 关键帧库',
    '动画工具函数（stagger、sequence）',
    '使用示例',
  ],
  boundaries: [
    '避免同时运行过多动画',
    '复杂 3D 动画在移动端性能有限',
    '需尊重用户的减少动画偏好设置',
    '动画不应阻塞主线程',
  ],
}
</script>
