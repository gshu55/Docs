<template>
  <div class="home-page">
    <div class="hero">
      <div class="hero-icon">🎨</div>
      <h1 class="hero-title">UI 设计文档库</h1>
      <p class="hero-desc">
        汇集 13 种设计主题、布局系统、CSS 动画、视觉特效、交互示例和 SVG 艺术，
        <br />
        每个主题附带完整的组件封装提示词模板，参考 PingCode 组件库方法论。
      </p>
    </div>

    <div class="stats">
      <div class="stat-card">
        <div class="stat-num">13</div>
        <div class="stat-label">设计主题</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">6</div>
        <div class="stat-label">技术专题</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">50+</div>
        <div class="stat-label">CSS 效果</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">13</div>
        <div class="stat-label">提示词模板</div>
      </div>
    </div>

    <div class="sections">
      <router-link to="/design/glassmorphism" class="section-card">
        <div class="section-icon">🎨</div>
        <h3>设计主题</h3>
        <p>Glassmorphism、Cyberpunk、Neumorphism、Material、Apple HIG 等 13 种主流 UI 设计系统</p>
        <div class="section-tags">
          <span class="tag tag-light">Light</span>
          <span class="tag tag-dark">Dark</span>
          <span class="tag tag-neon">Neon</span>
        </div>
      </router-link>

      <router-link to="/layout" class="section-card">
        <div class="section-icon">📐</div>
        <h3>布局大全</h3>
        <p>Flexbox 和 CSS Grid 从基础到复杂的全方位布局方案，含响应式适配</p>
        <div class="section-tags">
          <span class="tag tag-light">Flex</span>
          <span class="tag tag-light">Grid</span>
        </div>
      </router-link>

      <router-link to="/animation" class="section-card">
        <div class="section-icon">🌀</div>
        <h3>动画集锦</h3>
        <p>打字机、液体融合、3D 翻转、呼吸光晕、波浪文字等精彩 CSS 动画</p>
        <div class="section-tags">
          <span class="tag tag-neon">Keyframes</span>
          <span class="tag tag-neon">Transition</span>
        </div>
      </router-link>

      <router-link to="/effects" class="section-card">
        <div class="section-icon">✨</div>
        <h3>特效画廊</h3>
        <p>渐变、阴影、滤镜、混合模式、clip-path 等 CSS 视觉特效大全</p>
        <div class="section-tags">
          <span class="tag tag-warm">Gradient</span>
          <span class="tag tag-warm">Filter</span>
        </div>
      </router-link>

      <router-link to="/interaction" class="section-card">
        <div class="section-icon">🖱️</div>
        <h3>交互示例</h3>
        <p>Hover 效果、3D 变换、视差滚动、拖拽反馈等交互动画</p>
        <div class="section-tags">
          <span class="tag tag-soft">Hover</span>
          <span class="tag tag-soft">3D</span>
        </div>
      </router-link>

      <router-link to="/svg" class="section-card">
        <div class="section-icon">✏️</div>
        <h3>SVG 艺术</h3>
        <p>SVG 描边动画、路径变形、线条艺术与滤镜效果</p>
        <div class="section-tags">
          <span class="tag tag-sweet">Stroke</span>
          <span class="tag tag-sweet">Path</span>
        </div>
      </router-link>
    </div>

    <div class="prompt-highlight">
      <h3>📝 组件封装提示词指南</h3>
      <p>参考 PingCode 组件库封装方法论，每个主题都包含完整的提示词模板：</p>
      <ul>
        <li><strong>组件定位与目标</strong> — 明确组件解决什么问题</li>
        <li><strong>核心职责与边界</strong> — 什么该做、什么不该做</li>
        <li><strong>Props / 输入设计</strong> — 完整的属性类型定义</li>
        <li><strong>视觉与交互规范</strong> — 颜色、间距、动画、状态</li>
        <li><strong>交付标准</strong> — 代码、类型、示例、文档</li>
        <li><strong>边界与异常处理</strong> — 性能、兼容、可访问性</li>
      </ul>
      <router-link to="/prompt-guide" class="prompt-link">查看完整指南 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 40px 0 32px;
}

.hero-icon {
  font-size: 4rem;
  margin-bottom: 16px;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #f0f6fc;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #58a6ff, #a371f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-desc {
  font-size: 1.05rem;
  color: #8b949e;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 32px 0 48px;
}

.stat-card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
}

.stat-num {
  font-size: 2rem;
  font-weight: 800;
  color: #58a6ff;
}

.stat-label {
  font-size: 0.85rem;
  color: #8b949e;
  margin-top: 4px;
}

.sections {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 48px;
}

.section-card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 16px;
  padding: 24px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  display: block;
}

.section-card:hover {
  border-color: #58a6ff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.section-icon {
  font-size: 2rem;
  margin-bottom: 12px;
}

.section-card h3 {
  font-size: 1.2rem;
  color: #f0f6fc;
  margin-bottom: 8px;
}

.section-card p {
  font-size: 0.9rem;
  color: #8b949e;
  line-height: 1.6;
  margin-bottom: 12px;
}

.section-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.prompt-highlight {
  background: linear-gradient(135deg, rgba(88, 166, 255, 0.08), rgba(163, 113, 247, 0.08));
  border: 1px solid rgba(88, 166, 255, 0.2);
  border-radius: 16px;
  padding: 28px;
}

.prompt-highlight h3 {
  color: #f0f6fc;
  margin-bottom: 12px;
}

.prompt-highlight p {
  color: #8b949e;
  margin-bottom: 16px;
}

.prompt-highlight ul {
  padding-left: 20px;
  margin-bottom: 16px;
}

.prompt-highlight li {
  color: #c9d1d9;
  margin-bottom: 8px;
  line-height: 1.6;
}

.prompt-link {
  color: #58a6ff;
  text-decoration: none;
  font-weight: 600;
}

.prompt-link:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .sections {
    grid-template-columns: repeat(2, 1fr);
  }
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .sections {
    grid-template-columns: 1fr;
  }
}
</style>
