<template>
  <div>
    <h1 class="doc-title">✨ 特效画廊</h1>
    <p class="doc-subtitle">渐变、阴影、滤镜、混合模式、clip-path 等 CSS 视觉特效大全</p>

    <div class="doc-section">
      <h2 class="doc-section-title">渐变特效</h2>
      <div class="doc-card">
        <div class="doc-card-title">线性渐变背景</div>
        <CodeBlock :code="linearGradientCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">锥形渐变</div>
        <CodeBlock :code="conicGradientCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">动态渐变动画</div>
        <CodeBlock :code="animatedGradientCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">阴影特效</h2>
      <div class="doc-card">
        <div class="doc-card-title">多层阴影</div>
        <CodeBlock :code="multiShadowCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">霓虹发光</div>
        <CodeBlock :code="neonGlowCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">滤镜与混合模式</h2>
      <div class="doc-card">
        <div class="doc-card-title">常用滤镜组合</div>
        <CodeBlock :code="filterCode" />
      </div>
      <div class="doc-card">
        <div class="doc-card-title">混合模式</div>
        <CodeBlock :code="blendModeCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">Clip-path 形状</h2>
      <div class="doc-card">
        <div class="doc-card-title">常见形状</div>
        <CodeBlock :code="clipPathCode" />
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🤖 特效组件封装提示词</h2>
      <PromptTemplate :prompt="effectsPrompt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'
import PromptTemplate from '../components/PromptTemplate.vue'

const linearGradientCode = `/* 线性渐变 */
.gradient-linear {
  background: linear-gradient(135deg, #667EEA 0%, #764BA2 100%);
}

/* 多色渐变 */
.gradient-multi {
  background: linear-gradient(
    90deg,
    #FF6B6B 0%,
    #FFE66D 25%,
    #4ECDC4 50%,
    #A06CD5 75%,
    #FF6B6B 100%
  );
}`

const conicGradientCode = `/* 锥形渐变 */
.gradient-conic {
  background: conic-gradient(
    from 0deg at 50% 50%,
    #FF6B6B 0deg,
    #FFE66D 72deg,
    #4ECDC4 144deg,
    #A06CD5 216deg,
    #FF9F1C 288deg,
    #FF6B6B 360deg
  );
}`

const animatedGradientCode = `/* 动态渐变 */
.animated-gradient {
  background: linear-gradient(135deg, #667EEA, #764BA2, #F093FB, #4FACFE);
  background-size: 400% 400%;
  animation: gradient-shift 8s ease infinite;
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`

const multiShadowCode = `/* 多层阴影 */
.multi-shadow {
  box-shadow:
    0 1px 2px rgba(0,0,0,0.07),
    0 2px 4px rgba(0,0,0,0.07),
    0 4px 8px rgba(0,0,0,0.07),
    0 8px 16px rgba(0,0,0,0.07),
    0 16px 32px rgba(0,0,0,0.07);
}`

const neonGlowCode = `/* 霓虹发光 */
.neon-glow {
  color: #FF00FF;
  text-shadow:
    0 0 5px #FF00FF,
    0 0 10px #FF00FF,
    0 0 20px #FF00FF,
    0 0 40px rgba(255, 0, 255, 0.5);
}

.neon-box {
  border: 2px solid #00FFFF;
  box-shadow:
    0 0 5px #00FFFF,
    0 0 10px #00FFFF,
    inset 0 0 5px rgba(0, 255, 255, 0.2);
}`

const filterCode = `/* 常用滤镜 */
.filter-blur { filter: blur(8px); }
.filter-brightness { filter: brightness(1.2); }
.filter-contrast { filter: contrast(1.3); }
.filter-grayscale { filter: grayscale(100%); }
.filter-sepia { filter: sepia(80%); }
.filter-hue-rotate { filter: hue-rotate(90deg); }
.filter-saturate { filter: saturate(2); }
.filter-invert { filter: invert(100%); }

/* 组合滤镜 */
.filter-combo {
  filter: contrast(1.1) saturate(1.2) brightness(1.05);
}`

const blendModeCode = `/* 混合模式 */
.blend-multiply { mix-blend-mode: multiply; }
.blend-screen { mix-blend-mode: screen; }
.blend-overlay { mix-blend-mode: overlay; }
.blend-difference { mix-blend-mode: difference; }
.blend-exclusion { mix-blend-mode: exclusion; }

/* 使用示例 */
.blend-container {
  position: relative;
}
.blend-container img {
  mix-blend-mode: multiply;
}
.blend-container::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #FF6B6B, #4ECDC4);
  mix-blend-mode: overlay;
}`

const clipPathCode = `/* Clip-path 形状 */
.clip-circle { clip-path: circle(50%); }
.clip-ellipse { clip-path: ellipse(50% 35% at 50% 50%); }
.clip-triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }
.clip-hexagon { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }
.clip-star { clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.clip-message { clip-path: polygon(0% 0%, 100% 0%, 100% 85%, 70% 85%, 50% 100%, 30% 85%, 0% 85%); }`

const effectsPrompt = {
  goal: '封装一套 CSS 视觉特效组件库，提供渐变、阴影、滤镜、混合模式、clip-path 等效果，支持动态参数配置和动画。',
  responsibilities: [
    '提供渐变效果（线性/径向/锥形/动态）',
    '提供阴影效果（多层/发光/霓虹）',
    '提供滤镜效果（模糊/亮度/对比度等）',
    '提供混合模式和 clip-path 形状',
    '支持动态参数和动画',
  ],
  props: [
    { name: 'effect', type: 'string', default: "'gradient'", desc: '特效类型' },
    { name: 'colors', type: 'string[]', default: '[]', desc: '渐变色数组' },
    { name: 'angle', type: 'number', default: '135', desc: '渐变角度' },
    { name: 'intensity', type: 'number', default: '1', desc: '效果强度' },
    { name: 'animate', type: 'boolean', default: 'false', desc: '是否启用动画' },
  ],
  styles: [
    '渐变使用 background + background-size 实现动态效果',
    '阴影使用多层 box-shadow 叠加',
    '滤镜使用 CSS filter 属性',
    '混合模式使用 mix-blend-mode',
    'clip-path 支持常见几何形状',
  ],
  deliverables: [
    'Vue3 特效组件集',
    'CSS 特效工具类',
    '动态参数配置方案',
    '使用示例',
  ],
  boundaries: [
    '滤镜效果会影响性能，避免大面积使用',
    '混合模式在复杂层级中可能产生意外效果',
    'clip-path 会裁剪内容，需注意文字可读性',
    '部分滤镜在 Safari 上支持有限',
  ],
}
</script>
