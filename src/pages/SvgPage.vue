<template>
  <div>
    <h1 class="doc-title">✏️ SVG 艺术</h1>
    <p class="doc-subtitle">SVG 描边动画、路径变形、线条艺术与滤镜效果</p>

    <div class="doc-section">
      <h2 class="doc-section-title">描边动画</h2>
      <div class="doc-card">
        <div class="doc-card-title">线条描边动画</div>
        <CodeBlock :code="strokeAnimationCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">文字描边动画</div>
        <CodeBlock :code="textStrokeCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">路径变形</h2>
      <div class="doc-card">
        <div class="doc-card-title">SVG Morphing</div>
        <CodeBlock :code="morphCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">SVG 滤镜</h2>
      <div class="doc-card">
        <div class="doc-card-title">常用滤镜效果</div>
        <CodeBlock :code="svgFilterCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🤖 SVG 组件封装提示词</h2>
      <PromptTemplate :prompt="svgPrompt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const strokeAnimationCode = `/* SVG 描边动画 */
.svg-stroke path {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: draw 3s ease forwards;
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}

/* SVG 定义 */
<svg viewBox="0 0 100 100">
  <path class="svg-stroke"
    d="M10,50 Q30,10 50,50 T90,50"
    fill="none"
    stroke="#58a6ff"
    stroke-width="2"
    stroke-linecap="round"
  />
</svg>`

const textStrokeCode = `/* 文字描边动画 */
.text-stroke {
  font-size: 4rem;
  font-weight: 900;
  fill: none;
  stroke: #58a6ff;
  stroke-width: 2;
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: text-draw 4s ease forwards;
}

@keyframes text-draw {
  to { stroke-dashoffset: 0; }
}`

const morphCode = `/* SVG 路径变形 */
/* 使用 CSS transition 或 SMIL */
<svg viewBox="0 0 100 100">
  <path>
    <animate attributeName="d"
      dur="3s"
      repeatCount="indefinite"
      values="
        M50,10 L90,90 L10,90 Z;
        M50,10 C70,30 90,50 90,90 L10,90 C10,50 30,30 50,10 Z;
        M50,10 L90,90 L10,90 Z"
    />
  </path>
</svg>`

const svgFilterCode = `/* SVG 滤镜 */
<svg>
  <defs>
    <!-- 模糊 -->
    <filter id="blur">
      <feGaussianBlur stdDeviation="5" />
    </filter>

    <!-- 投影 -->
    <filter id="drop-shadow">
      <feDropShadow dx="2" dy="4" stdDeviation="3" flood-opacity="0.3"/>
    </filter>

    <!-- 内发光 -->
    <filter id="inner-glow">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="arithmetic"
        k1="0" k2="1" k3="1" k4="0"/>
    </filter>

    <!-- 噪点纹理 -->
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>
</svg>`

const svgPrompt = {
  goal: '封装一套 SVG 艺术组件库，提供描边动画、路径变形、线条艺术和滤镜效果，支持自定义路径和动画参数。',
  responsibilities: [
    '提供描边动画组件（线条/文字）',
    '提供路径变形动画',
    '提供 SVG 滤镜效果',
    '支持自定义 SVG 路径',
    '支持响应式缩放',
  ],
  props: [
    { name: 'path', type: 'string', default: "''", desc: 'SVG 路径数据' },
    { name: 'strokeColor', type: 'string', default: "'#58a6ff'", desc: '描边颜色' },
    { name: 'strokeWidth', type: 'number', default: '2', desc: '描边宽度' },
    { name: 'duration', type: 'number', default: '3000', desc: '动画时长（ms）' },
    { name: 'filter', type: 'string', default: "''", desc: '滤镜 ID' },
  ],
  styles: [
    '描边动画使用 stroke-dasharray + stroke-dashoffset',
    '路径变形使用 SMIL animate 或 CSS',
    '滤镜使用 SVG filter 元素',
    '支持 viewBox 自适应缩放',
    '支持渐变描边',
  ],
  deliverables: [
    'Vue3 SVG 组件集',
    '描边动画工具函数',
    '滤镜预设库',
    '使用示例',
  ],
  boundaries: [
    '复杂 SVG 动画性能开销大',
    'SMIL 动画在部分浏览器被弃用',
    'SVG 滤镜不支持所有 CSS 属性',
    '需确保 SVG 内容可访问性',
  ],
}
</script>
